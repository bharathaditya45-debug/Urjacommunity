export type SectionId =
  | 'home'
  | 'awareness'
  | 'calculator'
  | 'monitoring'
  | 'impact'
  | 'initiatives'
  | 'dashboard'
  | 'admin';

export type AccessTier = 'public' | 'member' | 'admin';

export type AsyncStatus = 'idle' | 'loading' | 'success' | 'empty' | 'error';

export type UserRole = 'member' | 'admin';

export interface NavItem {
  id: SectionId;
  label: string;
  shortLabel: string;
  description: string;
  accessTier: AccessTier;
  group: 'explore' | 'tools' | 'account';
}

export interface UserProfile {
  uid: string;
  displayName: string;
  photoURL?: string;
  communityName?: string;
  role: UserRole;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface UserPrivateInfo {
  uid: string;
  email: string;
  city?: string;
  state?: string;
  householdSize?: number;
  updatedAt?: unknown;
}

export interface StateSolarPreset {
  code: string;
  name: string;
  avgPeakSunHours: number;
  estAnnualKwhPerKw: number;
}

export interface SolarEstimateInput {
  label: string;
  stateCode: string;
  roofAreaSqFt: number;
  monthlyBillInr: number;
  tariffInrPerKwh: number;
}

export interface SolarEstimateResult {
  recommendedSystemKw: number;
  maxRoofCapacityKw: number;
  estimatedAnnualKwh: number;
  estimatedMonthlyOffsetInr: number;
  assumptionVersion: string;
  assumptionsUsed: string[];
}

export interface SolarEstimateRecord {
  id?: string;
  userId: string;
  label: string;
  stateCode: string;
  roofAreaSqFt: number;
  monthlyBillInr: number;
  estimatedSystemKw: number;
  estimatedAnnualKwh: number;
  assumptionVersion: string;
  createdAt?: unknown;
}

export interface SampleMonthlyEnergyPoint {
  month: string;
  consumptionKwh: number;
  illustrativeSolarKwh: number;
  billInr: number;
}

export interface EnergyLogRecord {
  id?: string;
  userId: string;
  billingMonth: string;
  unitsKwh: number;
  billInr: number;
  isSample: boolean;
  notes?: string;
  createdAt?: unknown;
}

export type InitiativeCategory = 'Solar Drive' | 'Campus Workshop' | 'Energy Audit' | 'Green Pledge';
export type InitiativeStatus = 'upcoming' | 'active' | 'completed';

export interface CommunityInitiative {
  id: string;
  title: string;
  category: InitiativeCategory;
  location: string;
  eventDate: string;
  status: InitiativeStatus;
  description: string;
  organizerUid: string;
  participantCount: number;
  isSampleSeed?: boolean;
}

export type AwarenessCategory = 'Solar PV' | 'Net Metering' | 'Microgrids' | 'Efficiency';

export interface AwarenessArticle {
  id: string;
  title: string;
  category: AwarenessCategory;
  readMinutes: number;
  summary: string;
  keyTakeaway: string;
  published: boolean;
}

export interface ImpactEstimateResult {
  annualCo2OffsetKg: number;
  equivalentTreesPlanted: number;
  coalAvoidedKg: number;
  assumptionsUsed: string[];
}

export interface ReferenceAssumptionsResponse {
  version: string;
  lastReviewed: string;
  disclaimers: string[];
  solarParameters: {
    roofAreaPerKwSqFt: number;
    defaultPerformanceRatio: number;
    averageTariffInrPerKwh: number;
    systemDegradationNote: string;
  };
  environmentalParameters: {
    gridEmissionFactorKgCo2PerKwh: number;
    emissionFactorSource: string;
    annualTreeAbsorptionKgCo2: number;
  };
  stateIrradiancePresets: StateSolarPreset[];
}
