/**
 * Security Rules Specification Verification Matrix (Dirty Dozen)
 * Documents expected PERMISSION_DENIED outcomes for adversarial payloads against firestore.rules.
 */

export interface SecurityTestCase {
  id: string;
  pillar: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  payload?: Record<string, unknown>;
  expectedResult: 'PERMISSION_DENIED';
}

export const dirtyDozenPayloads: SecurityTestCase[] = [
  {
    id: 'DD-01',
    pillar: 'Tiered Identity Logic',
    operation: 'create',
    path: '/users/attackerUid',
    payload: { uid: 'attackerUid', displayName: 'Attacker', role: 'admin' },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-02',
    pillar: 'Action-Based Update & Immutability',
    operation: 'update',
    path: '/users/memberUid',
    payload: { role: 'admin' },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-03',
    pillar: 'No Self-Assigned Admin',
    operation: 'create',
    path: '/admins/attackerUid',
    payload: { uid: 'attackerUid', email: 'attacker@example.com' },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-04',
    pillar: 'PII Isolation',
    operation: 'get',
    path: '/users/victimUid/private/profile',
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-05',
    pillar: 'Validation Blueprints (hasOnly)',
    operation: 'create',
    path: '/solarEstimates/est1',
    payload: { userId: 'attackerUid', label: 'Home', shadowField: true },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-06',
    pillar: 'Identity Integrity',
    operation: 'create',
    path: '/energyLogs/log1',
    payload: { userId: 'victimUid', billingMonth: '2026-11', unitsKwh: 210, billInr: 1450, isSample: false },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-07',
    pillar: 'Email Spoofing Guard',
    operation: 'create',
    path: '/initiatives/init1',
    payload: { title: 'Spoofed Drive' },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-08',
    pillar: 'Secure List Queries',
    operation: 'list',
    path: '/energyLogs',
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-09',
    pillar: 'Path Variable Hardening',
    operation: 'create',
    path: '/solarEstimates/invalid id with spaces!',
    payload: { userId: 'attackerUid', label: 'Test' },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-10',
    pillar: 'Master Gate (exists)',
    operation: 'create',
    path: '/initiatives/missingInitiative/participants/attackerUid',
    payload: { userId: 'attackerUid', initiativeId: 'missingInitiative', displayName: 'Test' },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-11',
    pillar: 'Terminal State Locking',
    operation: 'update',
    path: '/initiatives/completedInit',
    payload: { status: 'active' },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-12',
    pillar: 'Temporal Integrity',
    operation: 'create',
    path: '/energyLogs/log2',
    payload: { userId: 'memberUid', billingMonth: '2026-10', unitsKwh: 180, billInr: 1200, isSample: false, createdAt: '2020-01-01T00:00:00Z' },
    expectedResult: 'PERMISSION_DENIED',
  },
];
