import {
  ASSUMPTION_VERSION,
  CORE_ASSUMPTIONS,
  STATE_SOLAR_PRESETS,
} from '../config/assumptions';
import type {
  ImpactEstimateResult,
  SolarEstimateInput,
  SolarEstimateResult,
} from '../types/domain';

export function calculatePreliminarySolarSizing(
  input: SolarEstimateInput
): SolarEstimateResult {
  const preset =
    STATE_SOLAR_PRESETS.find((s) => s.code === input.stateCode) ??
    STATE_SOLAR_PRESETS[0];

  const estimatedMonthlyKwhDemand = input.monthlyBillInr / input.tariffInrPerKwh;
  const annualKwhDemand = estimatedMonthlyKwhDemand * 12;

  const demandBasedKw = annualKwhDemand / preset.estAnnualKwhPerKw;
  const maxRoofCapacityKw =
    input.roofAreaSqFt / CORE_ASSUMPTIONS.roofAreaPerKwSqFt;

  // Preliminary recommended capacity bounded by both consumption and available roof area
  const rawRecommendedKw = Math.min(demandBasedKw, maxRoofCapacityKw);
  const recommendedSystemKw = Math.max(0.5, Math.round(rawRecommendedKw * 2) / 2);

  const estimatedAnnualKwh = Math.round(
    recommendedSystemKw * preset.estAnnualKwhPerKw
  );
  const estimatedMonthlyOffsetInr = Math.round(
    (estimatedAnnualKwh / 12) * input.tariffInrPerKwh
  );

  return {
    recommendedSystemKw,
    maxRoofCapacityKw: Number(maxRoofCapacityKw.toFixed(1)),
    estimatedAnnualKwh,
    estimatedMonthlyOffsetInr,
    assumptionVersion: ASSUMPTION_VERSION,
    assumptionsUsed: [
      `Roof footprint rule-of-thumb: ${CORE_ASSUMPTIONS.roofAreaPerKwSqFt} sq. ft. shade-free area per 1 kW.`,
      `Regional yield preset (${preset.name}): ~${preset.estAnnualKwhPerKw} kWh/kW/year (${preset.avgPeakSunHours} avg peak sun hours).`,
      `Illustrative tariff input: ₹${input.tariffInrPerKwh.toFixed(2)}/kWh (excludes fixed meter charges and slab tiers).`,
      'Government subsidies are intentionally excluded because scheme rules vary by state DISCOM and MNRE updates.',
    ],
  };
}

export function calculateEnvironmentalImpact(
  annualSolarKwh: number
): ImpactEstimateResult {
  const safeAnnualKwh = Math.max(0, annualSolarKwh);
  const annualCo2OffsetKg = Math.round(
    safeAnnualKwh * CORE_ASSUMPTIONS.gridEmissionFactorKgCo2PerKwh
  );
  const equivalentTreesPlanted = Math.max(
    0,
    Math.round(annualCo2OffsetKg / CORE_ASSUMPTIONS.annualTreeAbsorptionKgCo2)
  );
  const coalAvoidedKg = Math.round(
    safeAnnualKwh * CORE_ASSUMPTIONS.coalEquivalentKgPerKwh
  );

  return {
    annualCo2OffsetKg,
    equivalentTreesPlanted,
    coalAvoidedKg,
    assumptionsUsed: [
      `Grid emission baseline: ${CORE_ASSUMPTIONS.gridEmissionFactorKgCo2PerKwh} kg CO2 per kWh (illustrative CEA India average).`,
      `Mature tree carbon absorption proxy: ${CORE_ASSUMPTIONS.annualTreeAbsorptionKgCo2} kg CO2 per tree per year.`,
      `Thermal coal proxy: ${CORE_ASSUMPTIONS.coalEquivalentKgPerKwh} kg coal equivalent per kWh displaced.`,
    ],
  };
}
