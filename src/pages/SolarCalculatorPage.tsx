import { BookmarkCheck, Calculator, RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';
import { AssumptionBanner } from '../components/common/AssumptionBanner';
import { CORE_ASSUMPTIONS, STATE_SOLAR_PRESETS } from '../config/assumptions';
import { useAuth } from '../context/AuthContext';
import { validateSolarEstimateInput } from '../lib/validators';
import { calculatePreliminarySolarSizing } from '../services/energyCalculations';
import { solarEstimateService } from '../services/firestoreService';

export function SolarCalculatorPage() {
  const { user, signInWithGoogle, isSigningIn } = useAuth();

  const [label, setLabel] = useState('Sample 2BHK Residence');
  const [stateCode, setStateCode] = useState(STATE_SOLAR_PRESETS[0].code);
  const [roofAreaInput, setRoofAreaInput] = useState('350');
  const [monthlyBillInput, setMonthlyBillInput] = useState('2400');
  const [tariffInput, setTariffInput] = useState(
    String(CORE_ASSUMPTIONS.defaultTariffInrPerKwh)
  );

  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  const parsedInput = useMemo(
    () => ({
      label,
      stateCode,
      roofAreaSqFt: Number(roofAreaInput),
      monthlyBillInr: Number(monthlyBillInput),
      tariffInrPerKwh: Number(tariffInput),
    }),
    [label, stateCode, roofAreaInput, monthlyBillInput, tariffInput]
  );

  const validation = useMemo(
    () => validateSolarEstimateInput(parsedInput),
    [parsedInput]
  );

  const result = useMemo(() => {
    if (!validation.valid) return null;
    return calculatePreliminarySolarSizing(parsedInput);
  }, [parsedInput, validation.valid]);

  const handleReset = () => {
    setLabel('Sample 2BHK Residence');
    setStateCode(STATE_SOLAR_PRESETS[0].code);
    setRoofAreaInput('350');
    setMonthlyBillInput('2400');
    setTariffInput(String(CORE_ASSUMPTIONS.defaultTariffInrPerKwh));
    setSaveStatus('idle');
    setSaveMessage(null);
  };

  const handleSaveEstimate = async () => {
    if (!user || !result || !validation.valid) return;
    setSaveStatus('saving');
    setSaveMessage(null);
    try {
      await solarEstimateService.create(user.uid, {
        label: parsedInput.label,
        stateCode: parsedInput.stateCode,
        roofAreaSqFt: parsedInput.roofAreaSqFt,
        monthlyBillInr: parsedInput.monthlyBillInr,
        estimatedSystemKw: result.recommendedSystemKw,
        estimatedAnnualKwh: result.estimatedAnnualKwh,
        assumptionVersion: result.assumptionVersion,
      });
      setSaveStatus('saved');
      setSaveMessage('Preliminary estimate saved to your User Dashboard.');
    } catch (err) {
      setSaveStatus('error');
      setSaveMessage(
        err instanceof Error ? err.message : 'Could not save solar estimate.'
      );
    }
  };

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="text-xs font-medium text-[#059669]">
          Section 03 · Solar Energy Calculator
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0E3B2C]">
          Preliminary Rooftop Solar Estimator
        </h1>
        <p className="text-sm sm:text-base text-[#4B5D54] max-w-3xl">
          Enter roof area and electricity bill inputs below to preview preliminary kW sizing
          based on transparent Indian solar assumptions. Detailed shading, inverter sizing, and
          payback sensitivity curves will expand in Stage 2.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Validated Input Form */}
        <section className="lg:col-span-7 bg-white border border-[#DCE3DF] rounded-xl p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-[#DCE3DF] pb-4">
            <h2 className="font-display text-lg font-semibold text-[#111C17]">
              Site & Consumption Inputs
            </h2>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4B5D54] hover:text-[#0E3B2C] whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Sample
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2 space-y-1.5">
              <label htmlFor="solar-label" className="block text-xs font-semibold text-[#111C17]">
                Scenario Label
              </label>
              <input
                id="solar-label"
                type="text"
                maxLength={100}
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#F6F8F6] border border-[#DCE3DF] rounded-lg focus:bg-white"
              />
              {validation.errors.label && (
                <p className="text-xs text-[#B91C1C]">{validation.errors.label}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="solar-state" className="block text-xs font-semibold text-[#111C17]">
                State Irradiance Preset
              </label>
              <select
                id="solar-state"
                value={stateCode}
                onChange={(e) => setStateCode(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#F6F8F6] border border-[#DCE3DF] rounded-lg focus:bg-white"
              >
                {STATE_SOLAR_PRESETS.map((preset) => (
                  <option key={preset.code} value={preset.code}>
                    {preset.name} ({preset.estAnnualKwhPerKw} kWh/kW/yr)
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="solar-roof" className="block text-xs font-semibold text-[#111C17]">
                Shade-Free Roof Area (sq. ft.)
              </label>
              <input
                id="solar-roof"
                type="number"
                min={1}
                max={500000}
                value={roofAreaInput}
                onChange={(e) => setRoofAreaInput(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-[#F6F8F6] border border-[#DCE3DF] rounded-lg focus:bg-white"
              />
              {validation.errors.roofAreaSqFt && (
                <p className="text-xs text-[#B91C1C]">{validation.errors.roofAreaSqFt}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="solar-bill" className="block text-xs font-semibold text-[#111C17]">
                Average Monthly Bill (INR ₹)
              </label>
              <input
                id="solar-bill"
                type="number"
                min={1}
                max={10000000}
                value={monthlyBillInput}
                onChange={(e) => setMonthlyBillInput(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-[#F6F8F6] border border-[#DCE3DF] rounded-lg focus:bg-white"
              />
              {validation.errors.monthlyBillInr && (
                <p className="text-xs text-[#B91C1C]">{validation.errors.monthlyBillInr}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="solar-tariff" className="block text-xs font-semibold text-[#111C17]">
                Illustrative Tariff (₹ / kWh)
              </label>
              <input
                id="solar-tariff"
                type="number"
                step="0.1"
                min={1}
                max={30}
                value={tariffInput}
                onChange={(e) => setTariffInput(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-[#F6F8F6] border border-[#DCE3DF] rounded-lg focus:bg-white"
              />
              {validation.errors.tariffInrPerKwh && (
                <p className="text-xs text-[#B91C1C]">{validation.errors.tariffInrPerKwh}</p>
              )}
            </div>
          </div>
        </section>

        {/* Preliminary Results Card */}
        <section className="lg:col-span-5 bg-white border border-[#DCE3DF] rounded-xl p-6 space-y-5">
          <div className="flex items-center gap-2 border-b border-[#DCE3DF] pb-4">
            <Calculator className="w-4 h-4 text-[#0E3B2C]" />
            <h2 className="font-display text-lg font-semibold text-[#111C17]">
              Preliminary Sizing Output
            </h2>
          </div>

          {!result ? (
            <p className="text-sm text-[#B91C1C]">
              Correct the highlighted input fields to compute a preliminary estimate.
            </p>
          ) : (
            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#EEF3EF] rounded-lg p-4 space-y-1">
                  <p className="text-xs text-[#4B5D54]">Suggested Capacity</p>
                  <p className="font-mono text-2xl font-semibold text-[#0E3B2C] tabular-nums">
                    {result.recommendedSystemKw} kW
                  </p>
                </div>
                <div className="bg-[#EEF3EF] rounded-lg p-4 space-y-1">
                  <p className="text-xs text-[#4B5D54]">Max Roof Capacity</p>
                  <p className="font-mono text-2xl font-semibold text-[#111C17] tabular-nums">
                    {result.maxRoofCapacityKw} kW
                  </p>
                </div>
                <div className="bg-[#F6F8F6] border border-[#DCE3DF] rounded-lg p-4 space-y-1">
                  <p className="text-xs text-[#4B5D54]">Est. Annual Output</p>
                  <p className="font-mono text-lg font-semibold text-[#111C17] tabular-nums">
                    {result.estimatedAnnualKwh.toLocaleString('en-IN')} kWh
                  </p>
                </div>
                <div className="bg-[#F6F8F6] border border-[#DCE3DF] rounded-lg p-4 space-y-1">
                  <p className="text-xs text-[#4B5D54]">Est. Monthly Offset</p>
                  <p className="font-mono text-lg font-semibold text-[#059669] tabular-nums">
                    ₹{result.estimatedMonthlyOffsetInr.toLocaleString('en-IN')}
                  </p>
                </div>
              </div>

              <div className="pt-2 space-y-3">
                {user ? (
                  <button
                    type="button"
                    disabled={saveStatus === 'saving'}
                    onClick={() => void handleSaveEstimate()}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0E3B2C] hover:bg-[#14503C] disabled:opacity-60 rounded-lg transition-colors"
                  >
                    <BookmarkCheck className="w-4 h-4" />
                    <span>
                      {saveStatus === 'saving' ? 'Saving to Firestore...' : 'Save Estimate to My Dashboard'}
                    </span>
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={isSigningIn}
                    onClick={() => void signInWithGoogle()}
                    className="w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-[#0E3B2C] bg-[#EEF3EF] hover:bg-[#E1EAE4] rounded-lg transition-colors"
                  >
                    {isSigningIn ? 'Signing In...' : 'Sign In with Google to Save Estimate'}
                  </button>
                )}

                {saveMessage && (
                  <p
                    className={`text-xs ${
                      saveStatus === 'error' ? 'text-[#B91C1C]' : 'text-[#059669]'
                    }`}
                  >
                    {saveMessage}
                  </p>
                )}
              </div>
            </div>
          )}
        </section>
      </div>

      <AssumptionBanner
        title="Disclosed Engineering Assumptions & Subsidy Disclaimer"
        items={
          result
            ? result.assumptionsUsed
            : [
                'Estimates require valid positive roof area, electricity bill, and illustrative tariff inputs.',
                'Government subsidies are intentionally excluded because scheme terms depend on state DISCOM and MNRE rules.',
              ]
        }
      />
    </div>
  );
}
