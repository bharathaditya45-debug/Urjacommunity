import { Lock, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AssumptionBanner } from '../components/common/AssumptionBanner';
import { ErrorState, LoadingState } from '../components/common/ViewStates';
import { useAuth } from '../context/AuthContext';
import { fetchReferenceAssumptions } from '../services/apiService';
import type { ReferenceAssumptionsResponse, SectionId } from '../types/domain';

interface AdminDashboardPageProps {
  onNavigate: (section: SectionId) => void;
}

export function AdminDashboardPage({ onNavigate }: AdminDashboardPageProps) {
  const { user, isAdmin, isAuthReady, isSigningIn, signInWithGoogle } = useAuth();
  const [assumptions, setAssumptions] = useState<ReferenceAssumptionsResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isAdmin) return;
    let active = true;
    setLoading(true);
    fetchReferenceAssumptions()
      .then((data) => {
        if (active) setAssumptions(data);
      })
      .catch((err) => {
        if (active) {
          setError(
            err instanceof Error ? err.message : 'Unable to fetch backend reference assumptions.'
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [isAdmin]);

  if (!isAuthReady) {
    return <LoadingState title="Checking role permissions" rows={3} />;
  }

  if (!user || !isAdmin) {
    return (
      <div className="space-y-6">
        <header className="space-y-2">
          <p className="text-xs font-medium text-[#059669]">
            Section 08 · Administrator Dashboard
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0E3B2C]">
            Role-Gated Governance Console
          </h1>
          <p className="text-sm sm:text-base text-[#4B5D54] max-w-2xl">
            Administrative actions—such as publishing awareness articles, managing community
            initiatives, and reviewing calculation parameters—require verified administrator
            privileges enforced by Firestore security rules.
          </p>
        </header>

        <div className="bg-white border border-[#DCE3DF] rounded-xl p-8 max-w-xl space-y-4">
          <div className="w-10 h-10 rounded-lg bg-[#EEF3EF] text-[#0E3B2C] flex items-center justify-center">
            <Lock className="w-5 h-5" />
          </div>
          <h2 className="font-display text-lg font-semibold text-[#111C17]">
            Administrator Access Required
          </h2>
          <p className="text-sm text-[#4B5D54] leading-relaxed">
            {user
              ? 'Your currently signed-in account has standard member permissions. Administrative write operations are blocked at the database rule layer.'
              : 'Sign in with an authorized administrator Google account to access governance tools. No hardcoded passwords are used.'}
          </p>
          <div className="flex flex-wrap gap-3">
            {!user && (
              <button
                type="button"
                disabled={isSigningIn}
                onClick={() => void signInWithGoogle()}
                className="px-4 py-2 text-sm font-semibold text-white bg-[#0E3B2C] hover:bg-[#14503C] rounded-lg transition-colors whitespace-nowrap"
              >
                {isSigningIn ? 'Signing In...' : 'Sign In with Google'}
              </button>
            )}
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="px-4 py-2 text-sm font-medium text-[#0E3B2C] bg-[#EEF3EF] hover:bg-[#E1EAE4] rounded-lg transition-colors whitespace-nowrap"
            >
              Return to Public Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="text-xs font-medium text-[#059669]">
          Section 08 · Administrator Dashboard
        </p>
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="w-6 h-6 text-[#0E3B2C]" />
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0E3B2C]">
            Portal Administration Console
          </h1>
        </div>
        <p className="text-sm sm:text-base text-[#4B5D54] max-w-3xl">
          Foundation layout for managing published Awareness Hub articles, Community Initiatives,
          and backend reference assumptions. Full CRUD workflows will be implemented in upcoming stages.
        </p>
      </header>

      {loading ? (
        <LoadingState title="Loading backend reference assumptions" rows={3} />
      ) : error ? (
        <ErrorState message={error} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <section className="bg-white border border-[#DCE3DF] rounded-xl p-6 space-y-2">
            <p className="text-xs text-[#4B5D54]">Backend Assumption Version</p>
            <p className="font-mono text-xl font-semibold text-[#0E3B2C]">
              {assumptions?.version || '2026.1-foundation'}
            </p>
            <p className="text-xs text-[#4B5D54]">
              Served from Express `/api/reference/assumptions`
            </p>
          </section>

          <section className="bg-white border border-[#DCE3DF] rounded-xl p-6 space-y-2">
            <p className="text-xs text-[#4B5D54]">Awareness Content Governance</p>
            <p className="font-display text-lg font-semibold text-[#111C17]">
              Stage 2 Publishing Queue
            </p>
            <p className="text-xs text-[#4B5D54]">
              Firestore `/awarenessArticles` rule-protected for admin writes.
            </p>
          </section>

          <section className="bg-white border border-[#DCE3DF] rounded-xl p-6 space-y-2">
            <p className="text-xs text-[#4B5D54]">Community Initiative Moderation</p>
            <p className="font-display text-lg font-semibold text-[#111C17]">
              Stage 2 Drive Manager
            </p>
            <p className="text-xs text-[#4B5D54]">
              Firestore `/initiatives` & participant subcollections secured.
            </p>
          </section>
        </div>
      )}

      <AssumptionBanner
        title="Security & Access Architecture"
        items={[
          'Role-based access is enforced server-side in Firestore rules using verified email claims and /admins/{uid} lookup documents.',
          'Review and test firestore.rules in the Firebase Console Rules Playground before broad public release.',
        ]}
      />
    </div>
  );
}
