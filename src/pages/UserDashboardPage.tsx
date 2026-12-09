import { LogIn, Trash2, UserCheck } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { EmptyState, ErrorState, LoadingState } from '../components/common/ViewStates';
import { useAuth } from '../context/AuthContext';
import { energyLogService, solarEstimateService } from '../services/firestoreService';
import type { EnergyLogRecord, SectionId, SolarEstimateRecord } from '../types/domain';

interface UserDashboardPageProps {
  onNavigate: (section: SectionId) => void;
}

export function UserDashboardPage({ onNavigate }: UserDashboardPageProps) {
  const { user, profile, isAuthReady, isSigningIn, signInWithGoogle } = useAuth();
  const [estimates, setEstimates] = useState<SolarEstimateRecord[]>([]);
  const [logs, setLogs] = useState<EnergyLogRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadMemberData = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    setError(null);
    try {
      const [savedEstimates, savedLogs] = await Promise.all([
        solarEstimateService.listForUser(user.uid),
        energyLogService.listForUser(user.uid),
      ]);
      setEstimates(savedEstimates);
      setLogs(savedLogs);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to load your saved Firestore records.'
      );
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (isAuthReady && user) {
      void loadMemberData();
    }
  }, [isAuthReady, user, loadMemberData]);

  const handleDeleteEstimate = async (id: string) => {
    try {
      await solarEstimateService.remove(id);
      setEstimates((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to delete estimate.'
      );
    }
  };

  if (!isAuthReady) {
    return <LoadingState title="Verifying Firebase Authentication session" rows={3} />;
  }

  if (!user) {
    return (
      <div className="space-y-6">
        <header className="space-y-2">
          <p className="text-xs font-medium text-[#059669]">
            Section 07 · User Dashboard
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0E3B2C]">
            Personal Solar & Energy Portal
          </h1>
          <p className="text-sm sm:text-base text-[#4B5D54] max-w-2xl">
            Sign in with Google to save preliminary solar estimates, track manual household
            electricity logs, and manage your community initiative registrations securely.
          </p>
        </header>

        <div className="bg-white border border-[#DCE3DF] rounded-xl p-8 max-w-xl space-y-4">
          <div className="w-10 h-10 rounded-lg bg-[#EEF3EF] text-[#0E3B2C] flex items-center justify-center">
            <UserCheck className="w-5 h-5" />
          </div>
          <h2 className="font-display text-lg font-semibold text-[#111C17]">
            Sign in to access your workspace
          </h2>
          <p className="text-sm text-[#4B5D54] leading-relaxed">
            Your personal profile email and records are protected by Firebase Authentication
            and user-scoped Firestore security rules.
          </p>
          <button
            type="button"
            disabled={isSigningIn}
            onClick={() => void signInWithGoogle()}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0E3B2C] hover:bg-[#14503C] disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap"
          >
            <LogIn className="w-4 h-4" />
            <span>{isSigningIn ? 'Signing In...' : 'Sign In with Google'}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-[#059669]">
            Section 07 · User Dashboard
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0E3B2C]">
            Welcome, {profile?.displayName || user.displayName || 'Member'}
          </h1>
          <p className="text-xs text-[#4B5D54]">
            Account role: {profile?.role || 'member'} · Protected by user-scoped Firestore rules
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('calculator')}
          className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#0E3B2C] hover:bg-[#14503C] rounded-lg transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          New Solar Estimate
        </button>
      </header>

      {loading ? (
        <LoadingState title="Loading your saved Firestore records" rows={4} />
      ) : error ? (
        <ErrorState message={error} onRetry={() => void loadMemberData()} />
      ) : (
        <div className="space-y-8">
          <section className="space-y-4">
            <h2 className="font-display text-lg font-semibold text-[#111C17]">
              Saved Solar Estimates ({estimates.length})
            </h2>
            {estimates.length === 0 ? (
              <EmptyState
                title="No saved solar estimates yet"
                description="Use the Solar Energy Calculator to generate a preliminary rooftop sizing estimate and save it here."
                actionLabel="Open Solar Calculator"
                onAction={() => onNavigate('calculator')}
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {estimates.map((est) => (
                  <article
                    key={est.id}
                    className="bg-white border border-[#DCE3DF] rounded-xl p-5 flex items-start justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <p className="text-xs text-[#4B5D54]">
                        {est.stateCode} · Assumptions {est.assumptionVersion}
                      </p>
                      <h3 className="font-display text-base font-semibold text-[#111C17]">
                        {est.label}
                      </h3>
                      <p className="font-mono text-sm text-[#0E3B2C] tabular-nums">
                        {est.estimatedSystemKw} kW · {est.estimatedAnnualKwh.toLocaleString('en-IN')} kWh/yr
                      </p>
                    </div>
                    {est.id && (
                      <button
                        type="button"
                        aria-label={`Delete ${est.label}`}
                        onClick={() => void handleDeleteEstimate(est.id!)}
                        className="p-2 text-[#4B5D54] hover:text-[#B91C1C] rounded-lg hover:bg-[#F6F8F6] transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </article>
                ))}
              </div>
            )}
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-lg font-semibold text-[#111C17]">
              Personal Electricity Logs ({logs.length})
            </h2>
            {logs.length === 0 ? (
              <EmptyState
                title="No personal bill logs added yet"
                description="Manual monthly utility bill entry will be unlocked in Stage 2. Explore the sample visualization in Energy Monitoring meanwhile."
                actionLabel="View Monitoring Preview"
                onAction={() => onNavigate('monitoring')}
              />
            ) : (
              <div className="bg-white border border-[#DCE3DF] rounded-xl p-6 text-sm text-[#4B5D54]">
                {logs.length} electricity records stored.
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
