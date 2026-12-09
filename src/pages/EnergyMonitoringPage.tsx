import { useState } from 'react';
import { SampleConsumptionChart } from '../components/charts/SampleConsumptionChart';
import { AssumptionBanner } from '../components/common/AssumptionBanner';
import { EmptyState, ErrorState, LoadingState } from '../components/common/ViewStates';
import { SAMPLE_MONTHLY_ENERGY } from '../config/assumptions';

type PreviewState = 'populated' | 'loading' | 'empty' | 'error';

export function EnergyMonitoringPage() {
  const [previewState, setPreviewState] = useState<PreviewState>('populated');

  const totalSampleKwh = SAMPLE_MONTHLY_ENERGY.reduce(
    (sum, item) => sum + item.consumptionKwh,
    0
  );
  const totalSampleSolarKwh = SAMPLE_MONTHLY_ENERGY.reduce(
    (sum, item) => sum + item.illustrativeSolarKwh,
    0
  );

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-medium text-[#059669]">
            Section 04 · Energy Monitoring Dashboard
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0E3B2C]">
            Electricity Consumption & Solar Offset Preview
          </h1>
          <p className="text-sm sm:text-base text-[#4B5D54] max-w-2xl">
            Visualizing clearly labelled 6-month sample household electricity data using
            Chart.js. Manual bill entry and personal history tracking will be expanded in Stage 2.
          </p>
        </div>

        {/* View State Preview Controls */}
        <div
          role="group"
          aria-label="Preview UI data states"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EEF3EF] border border-[#DCE3DF] rounded-lg self-start"
        >
          {(
            [
              { id: 'populated', label: 'Sample Data' },
              { id: 'loading', label: 'Loading' },
              { id: 'empty', label: 'Empty' },
              { id: 'error', label: 'Error' },
            ] as { id: PreviewState; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setPreviewState(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                previewState === tab.id
                  ? 'bg-white text-[#0E3B2C] shadow-xs'
                  : 'text-[#4B5D54] hover:text-[#111C17]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {previewState === 'loading' && (
        <LoadingState title="Loading sample electricity consumption dataset" rows={4} />
      )}

      {previewState === 'empty' && (
        <EmptyState
          title="No monthly electricity logs recorded yet"
          description="Once manual utility bill entry is enabled in the next stage, your household or campus kWh history will appear here."
          actionLabel="View Sample Dataset"
          onAction={() => setPreviewState('populated')}
        />
      )}

      {previewState === 'error' && (
        <ErrorState
          title="Sample error state preview"
          message="This demonstrates how network or Firestore permission failures are surfaced cleanly without breaking the layout."
          onRetry={() => setPreviewState('populated')}
        />
      )}

      {previewState === 'populated' && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white border border-[#DCE3DF] rounded-xl p-5 space-y-1">
              <p className="text-xs text-[#4B5D54]">6-Month Sample Usage</p>
              <p className="font-mono text-2xl font-semibold text-[#0E3B2C] tabular-nums">
                {totalSampleKwh.toLocaleString('en-IN')} kWh
              </p>
              <p className="text-xs text-[#4B5D54]">Labelled illustrative household dataset</p>
            </div>
            <div className="bg-white border border-[#DCE3DF] rounded-xl p-5 space-y-1">
              <p className="text-xs text-[#4B5D54]">Illustrative 2.5 kW Solar Output</p>
              <p className="font-mono text-2xl font-semibold text-[#059669] tabular-nums">
                {totalSampleSolarKwh.toLocaleString('en-IN')} kWh
              </p>
              <p className="text-xs text-[#4B5D54]">Simulated seasonal generation curve</p>
            </div>
            <div className="bg-white border border-[#DCE3DF] rounded-xl p-5 space-y-1">
              <p className="text-xs text-[#4B5D54]">Meter Connection Status</p>
              <p className="font-mono text-2xl font-semibold text-[#111C17] tabular-nums">
                Manual / Sample
              </p>
              <p className="text-xs text-[#4B5D54]">No live smart-meter integration</p>
            </div>
          </div>

          <section className="bg-white border border-[#DCE3DF] rounded-xl p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h2 className="font-display text-lg font-semibold text-[#111C17]">
                Sample Monthly Consumption vs. Illustrative Solar Generation
              </h2>
              <span className="text-xs font-mono text-[#4B5D54]">
                Dataset: Sample_2026_H2
              </span>
            </div>
            <SampleConsumptionChart data={SAMPLE_MONTHLY_ENERGY} />
          </section>

          <section className="bg-white border border-[#DCE3DF] rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-[#DCE3DF]">
              <h2 className="font-display text-base font-semibold text-[#111C17]">
                Sample Monthly Ledger (Illustrative Data)
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#DCE3DF] bg-[#F6F8F6] text-xs font-semibold text-[#4B5D54]">
                    <th className="py-3 px-6">Month</th>
                    <th className="py-3 px-6 text-right">Sample Consumption (kWh)</th>
                    <th className="py-3 px-6 text-right">Illustrative Solar (kWh)</th>
                    <th className="py-3 px-6 text-right">Sample Bill (INR)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE3DF]">
                  {SAMPLE_MONTHLY_ENERGY.map((row) => (
                    <tr key={row.month} className="hover:bg-[#F6F8F6] transition-colors">
                      <td className="py-3 px-6 font-medium text-[#111C17]">{row.month} 2026</td>
                      <td className="py-3 px-6 text-right font-mono tabular-nums text-[#111C17]">
                        {row.consumptionKwh}
                      </td>
                      <td className="py-3 px-6 text-right font-mono tabular-nums text-[#059669]">
                        {row.illustrativeSolarKwh}
                      </td>
                      <td className="py-3 px-6 text-right font-mono tabular-nums text-[#111C17]">
                        ₹{row.billInr.toLocaleString('en-IN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}

      <AssumptionBanner
        title="Monitoring Data Boundaries"
        items={[
          'All readings displayed above belong to a clearly labelled sample dataset created for demonstration.',
          'GREENPULSE does not connect to real smart meters, IoT sensors, or live utility feeds.',
        ]}
      />
    </div>
  );
}
