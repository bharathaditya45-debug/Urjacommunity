import { Leaf, RotateCcw, Trees } from 'lucide-react';
import { useMemo, useState } from 'react';
import { AssumptionBanner } from '../components/common/AssumptionBanner';
import { calculateEnvironmentalImpact } from '../services/energyCalculations';

export function ImpactEstimatorPage() {
  const [annualKwhInput, setAnnualKwhInput] = useState('3700');

  const parsedAnnualKwh = Number(annualKwhInput);
  const isValid = Number.isFinite(parsedAnnualKwh) && parsedAnnualKwh >= 0 && parsedAnnualKwh <= 10000000;

  const impact = useMemo(() => {
    if (!isValid) return null;
    return calculateEnvironmentalImpact(parsedAnnualKwh);
  }, [isValid, parsedAnnualKwh]);

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="text-xs font-medium text-[#059669]">
          Section 05 · Environmental Impact Estimator
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0E3B2C]">
          Estimated Carbon & Resource Offset
        </h1>
        <p className="text-sm sm:text-base text-[#4B5D54] max-w-3xl">
          Preview how clean solar electricity generation translates into estimated grid
          CO₂ avoidance using disclosed Indian baseline factors. Multi-year community
          aggregation scenarios will expand in Stage 2.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-5 bg-white border border-[#DCE3DF] rounded-xl p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-[#DCE3DF] pb-4">
            <h2 className="font-display text-lg font-semibold text-[#111C17]">
              Generation Input
            </h2>
            <button
              type="button"
              onClick={() => setAnnualKwhInput('3700')}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4B5D54] hover:text-[#0E3B2C] whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Default
            </button>
          </div>

          <div className="space-y-2">
            <label htmlFor="impact-kwh" className="block text-xs font-semibold text-[#111C17]">
              Annual Solar Generation (kWh / year)
            </label>
            <input
              id="impact-kwh"
              type="number"
              min={0}
              max={10000000}
              value={annualKwhInput}
              onChange={(e) => setAnnualKwhInput(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-[#F6F8F6] border border-[#DCE3DF] rounded-lg focus:bg-white"
            />
            {!isValid && (
              <p className="text-xs text-[#B91C1C]">
                Enter a non-negative annual generation value up to 10,000,000 kWh.
              </p>
            )}
            <p className="text-xs text-[#4B5D54]">
              Default 3,700 kWh/yr corresponds roughly to a 2.5 kW residential rooftop system.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {[
              { label: '1.5 kW (~2,200 kWh)', value: '2200' },
              { label: '3 kW (~4,400 kWh)', value: '4400' },
              { label: '10 kW Campus (~14,800 kWh)', value: '14800' },
            ].map((preset) => (
              <button
                key={preset.value}
                type="button"
                onClick={() => setAnnualKwhInput(preset.value)}
                className="px-3 py-1.5 text-xs font-medium text-[#0E3B2C] bg-[#EEF3EF] hover:bg-[#E1EAE4] rounded-md transition-colors whitespace-nowrap"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </section>

        <section className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white border border-[#DCE3DF] rounded-xl p-6 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-[#EEF3EF] text-[#0E3B2C] flex items-center justify-center">
              <Leaf className="w-4 h-4" />
            </div>
            <p className="text-xs text-[#4B5D54]">Est. Annual CO₂ Avoided</p>
            <p className="font-mono text-2xl font-semibold text-[#0E3B2C] tabular-nums">
              {impact ? `${impact.annualCo2OffsetKg.toLocaleString('en-IN')} kg` : '—'}
            </p>
            <p className="text-xs text-[#4B5D54]">Grid fossil fuel offset</p>
          </div>

          <div className="bg-white border border-[#DCE3DF] rounded-xl p-6 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-[#EEF3EF] text-[#059669] flex items-center justify-center">
              <Trees className="w-4 h-4" />
            </div>
            <p className="text-xs text-[#4B5D54]">Annual Tree Absorption Proxy</p>
            <p className="font-mono text-2xl font-semibold text-[#059669] tabular-nums">
              {impact ? `${impact.equivalentTreesPlanted.toLocaleString('en-IN')} trees` : '—'}
            </p>
            <p className="text-xs text-[#4B5D54]">Illustrative yearly equivalence</p>
          </div>

          <div className="bg-white border border-[#DCE3DF] rounded-xl p-6 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-[#EEF3EF] text-[#111C17] flex items-center justify-center">
              <Leaf className="w-4 h-4" />
            </div>
            <p className="text-xs text-[#4B5D54]">Est. Coal Displaced</p>
            <p className="font-mono text-2xl font-semibold text-[#111C17] tabular-nums">
              {impact ? `${impact.coalAvoidedKg.toLocaleString('en-IN')} kg` : '—'}
            </p>
            <p className="text-xs text-[#4B5D54]">Thermal generation proxy</p>
          </div>
        </section>
      </div>

      <AssumptionBanner
        title="Environmental Calculation Assumptions"
        items={
          impact
            ? impact.assumptionsUsed
            : ['Enter a valid annual kWh figure to inspect calculation assumptions.']
        }
      />
    </div>
  );
}
