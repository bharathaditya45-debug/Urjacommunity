// Synchronized with firebase-blueprint.json entity constraints
export const BLUEPRINT_LIMITS = {
  idPattern: /^[a-zA-Z0-9_-]+$/,
  billingMonthPattern: /^\d{4}-(0[1-9]|1[0-2])$/,
  displayNameMax: 80,
  communityNameMax: 120,
  solarLabelMin: 2,
  solarLabelMax: 100,
  notesMax: 240,
  roofAreaMax: 500000,
  monthlyBillMax: 10000000,
  initiativeTitleMax: 120,
  initiativeDescriptionMax: 1000,
};

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export function validateSolarEstimateInput(input: {
  label: string;
  roofAreaSqFt: number;
  monthlyBillInr: number;
  tariffInrPerKwh: number;
}): ValidationResult {
  const errors: Record<string, string> = {};
  const trimmedLabel = input.label.trim();

  if (trimmedLabel.length < BLUEPRINT_LIMITS.solarLabelMin) {
    errors.label = `Label must be at least ${BLUEPRINT_LIMITS.solarLabelMin} characters.`;
  } else if (trimmedLabel.length > BLUEPRINT_LIMITS.solarLabelMax) {
    errors.label = `Label must be ${BLUEPRINT_LIMITS.solarLabelMax} characters or fewer.`;
  }

  if (!Number.isFinite(input.roofAreaSqFt) || input.roofAreaSqFt <= 0) {
    errors.roofAreaSqFt = 'Enter a positive shade-free roof area in sq. ft.';
  } else if (input.roofAreaSqFt > BLUEPRINT_LIMITS.roofAreaMax) {
    errors.roofAreaSqFt = 'Roof area exceeds maximum supported portal limit.';
  }

  if (!Number.isFinite(input.monthlyBillInr) || input.monthlyBillInr <= 0) {
    errors.monthlyBillInr = 'Enter a positive average monthly electricity bill in INR.';
  } else if (input.monthlyBillInr > BLUEPRINT_LIMITS.monthlyBillMax) {
    errors.monthlyBillInr = 'Monthly bill exceeds maximum supported portal limit.';
  }

  if (!Number.isFinite(input.tariffInrPerKwh) || input.tariffInrPerKwh < 1 || input.tariffInrPerKwh > 30) {
    errors.tariffInrPerKwh = 'Enter an illustrative tariff between ₹1 and ₹30 per kWh.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateEnergyLogInput(input: {
  billingMonth: string;
  unitsKwh: number;
  billInr: number;
  notes?: string;
}): ValidationResult {
  const errors: Record<string, string> = {};

  if (!BLUEPRINT_LIMITS.billingMonthPattern.test(input.billingMonth)) {
    errors.billingMonth = 'Use YYYY-MM format (for example, 2026-11).';
  }

  if (!Number.isFinite(input.unitsKwh) || input.unitsKwh < 0 || input.unitsKwh > 1000000) {
    errors.unitsKwh = 'Units (kWh) must be between 0 and 1,000,000.';
  }

  if (!Number.isFinite(input.billInr) || input.billInr < 0 || input.billInr > BLUEPRINT_LIMITS.monthlyBillMax) {
    errors.billInr = 'Bill amount must be zero or positive.';
  }

  if (input.notes && input.notes.trim().length > BLUEPRINT_LIMITS.notesMax) {
    errors.notes = `Notes must be ${BLUEPRINT_LIMITS.notesMax} characters or fewer.`;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function sanitizeText(value: string, maxLength: number): string {
  return value.trim().slice(0, maxLength);
}
