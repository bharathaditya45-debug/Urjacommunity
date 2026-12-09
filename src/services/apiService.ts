import type { ReferenceAssumptionsResponse } from '../types/domain';

export async function fetchReferenceAssumptions(): Promise<ReferenceAssumptionsResponse> {
  const response = await fetch('/api/reference/assumptions');
  if (!response.ok) {
    throw new Error(`Reference API returned ${response.status}`);
  }
  return (await response.json()) as ReferenceAssumptionsResponse;
}

export async function checkBackendHealth(): Promise<{ status: string; service: string }> {
  const response = await fetch('/api/health');
  if (!response.ok) {
    throw new Error(`Health check returned ${response.status}`);
  }
  return (await response.json()) as { status: string; service: string };
}
