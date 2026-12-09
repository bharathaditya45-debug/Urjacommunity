export const REFERENCE_ASSUMPTIONS = {
  version: '2026.1-foundation',
  lastReviewed: '2026-11',
  disclaimers: [
    'All figures shown in Stage 1 are clearly labelled illustrative reference baselines for community education.',
    'No live smart meter or utility DISCOM API connections are active.',
    'No community survey findings or government subsidy amounts are fabricated; actual subsidies vary by MNRE guidelines and state DISCOM tariffs.',
  ],
  solarParameters: {
    roofAreaPerKwSqFt: 100,
    defaultPerformanceRatio: 0.78,
    averageTariffInrPerKwh: 7.5,
    systemDegradationNote:
      'Preliminary sizing only; final engineering design requires site shading and structural assessment.',
  },
  environmentalParameters: {
    gridEmissionFactorKgCo2PerKwh: 0.82,
    emissionFactorSource:
      'Illustrative Indian grid baseline (CEA weighted average reference)',
    annualTreeAbsorptionKgCo2: 21,
  },
  stateIrradiancePresets: [
    { code: 'KA', name: 'Karnataka', avgPeakSunHours: 5.2, estAnnualKwhPerKw: 1480 },
    { code: 'TN', name: 'Tamil Nadu', avgPeakSunHours: 5.3, estAnnualKwhPerKw: 1510 },
    { code: 'MH', name: 'Maharashtra', avgPeakSunHours: 5.1, estAnnualKwhPerKw: 1450 },
    { code: 'GJ', name: 'Gujarat', avgPeakSunHours: 5.6, estAnnualKwhPerKw: 1590 },
    { code: 'RJ', name: 'Rajasthan', avgPeakSunHours: 5.8, estAnnualKwhPerKw: 1650 },
    { code: 'DL', name: 'Delhi NCR', avgPeakSunHours: 4.9, estAnnualKwhPerKw: 1395 },
  ],
};
