import { Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AssumptionBanner } from '../components/common/AssumptionBanner';
import { ResilientImage } from '../components/common/ResilientImage';
import { EmptyState, ErrorState, LoadingState } from '../components/common/ViewStates';
import { SAMPLE_COMMUNITY_INITIATIVES } from '../config/assumptions';
import { useAuth } from '../context/AuthContext';
import { initiativeService } from '../services/firestoreService';
import type { CommunityInitiative, InitiativeCategory } from '../types/domain';

const FILTER_OPTIONS: ('All' | InitiativeCategory)[] = [
  'All',
  'Solar Drive',
  'Campus Workshop',
  'Energy Audit',
  'Green Pledge',
];

export function CommunityInitiativesPage() {
  const { user, signInWithGoogle, isSigningIn } = useAuth();
  const [initiatives, setInitiatives] = useState<CommunityInitiative[]>(SAMPLE_COMMUNITY_INITIATIVES);
  const [selectedCategory, setSelectedCategory] = useState<'All' | InitiativeCategory>('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [joinedIds, setJoinedIds] = useState<Record<string, boolean>>({});
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  const loadInitiatives = async () => {
    setLoading(true);
    setError(null);
    try {
      const records = await initiativeService.listPublic();
      setInitiatives(records.length > 0 ? records : SAMPLE_COMMUNITY_INITIATIVES);
    } catch {
      // Fall back cleanly to clearly labelled sample outreach initiatives
      setInitiatives(SAMPLE_COMMUNITY_INITIATIVES);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadInitiatives();
  }, []);

  const filtered =
    selectedCategory === 'All'
      ? initiatives
      : initiatives.filter((item) => item.category === selectedCategory);

  const handleJoin = async (initiative: CommunityInitiative) => {
    if (!user) {
      await signInWithGoogle();
      return;
    }

    if (initiative.isSampleSeed) {
      setJoinedIds((prev) => ({ ...prev, [initiative.id]: true }));
      setFeedbackMessage(
        `Registered local preview interest for "${initiative.title}". Live Firestore RSVPs apply once initiatives are published by an administrator.`
      );
      return;
    }

    try {
      await initiativeService.joinInitiative(
        initiative.id,
        user.uid,
        user.displayName || 'Community Member'
      );
      setJoinedIds((prev) => ({ ...prev, [initiative.id]: true }));
      setFeedbackMessage(`Successfully joined "${initiative.title}".`);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to register interest for this initiative.'
      );
    }
  };

  return (
    <div className="space-y-8">
      <section className="bg-white border border-[#DCE3DF] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <p className="text-xs font-medium text-[#059669]">
              Section 06 · Community Initiatives
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0E3B2C]">
              Campus & Neighbourhood Sustainability Drives
            </h1>
            <p className="text-sm sm:text-base text-[#4B5D54] leading-relaxed">
              Connect engineering student volunteers with nearby resident welfare
              associations through rooftop feasibility clinics, energy audits, and
              practical clean-energy workshops.
            </p>
          </div>
          <p className="text-xs text-[#4B5D54]">
            Listings below start with clearly labelled sample campus outreach drives until
            published from the Administrator Console.
          </p>
        </div>
        <div className="lg:col-span-5 min-h-[220px]">
          <ResilientImage
            src="/src/assets/images/initiatives_community_workshop_1796103108979.jpg"
            alt="Engineering college students and community members reviewing solar schematics outdoors"
            fallbackTitle="Community Solar Workshop"
            className="w-full h-full lg:h-full object-cover"
          />
        </div>
      </section>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter community initiatives"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EEF3EF] border border-[#DCE3DF] rounded-lg"
        >
          {FILTER_OPTIONS.map((option) => (
            <button
              key={option}
              role="tab"
              aria-selected={selectedCategory === option}
              type="button"
              onClick={() => setSelectedCategory(option)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === option
                  ? 'bg-white text-[#0E3B2C] shadow-xs'
                  : 'text-[#4B5D54] hover:text-[#111C17]'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
        <span className="text-xs font-mono text-[#4B5D54] tabular-nums">
          {filtered.length} initiatives
        </span>
      </div>

      {feedbackMessage && (
        <div className="bg-[#EEF3EF] border border-[#DCE3DF] rounded-xl px-4 py-3 text-xs text-[#0E3B2C] flex items-center justify-between gap-4">
          <span>{feedbackMessage}</span>
          <button
            type="button"
            onClick={() => setFeedbackMessage(null)}
            className="underline font-medium shrink-0"
          >
            Dismiss
          </button>
        </div>
      )}

      {loading ? (
        <LoadingState title="Loading community initiatives" rows={3} />
      ) : error ? (
        <ErrorState message={error} onRetry={() => void loadInitiatives()} />
      ) : filtered.length === 0 ? (
        <EmptyState
          title="No initiatives found in this category"
          description="Try another filter tab or check back after the next campus outreach schedule update."
          actionLabel="View All Initiatives"
          onAction={() => setSelectedCategory('All')}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => {
            const joined = Boolean(joinedIds[item.id]);
            return (
              <article
                key={item.id}
                className="bg-white border border-[#DCE3DF] rounded-xl p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#4B5D54]">
                    <span className="font-semibold text-[#059669] capitalize">
                      {item.status}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.category}</span>
                    {item.isSampleSeed && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Sample Listing</span>
                      </>
                    )}
                  </div>
                  <h2 className="font-display text-lg font-semibold text-[#111C17]">
                    {item.title}
                  </h2>
                  <p className="text-sm text-[#4B5D54] leading-relaxed">
                    {item.description}
                  </p>
                  <div className="space-y-1.5 pt-1 text-xs text-[#4B5D54]">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-[#0E3B2C] shrink-0" />
                      <span className="font-mono tabular-nums">{item.eventDate}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#0E3B2C] shrink-0" />
                      <span>{item.location}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#DCE3DF] flex items-center justify-between gap-2">
                  <span className="text-xs font-mono text-[#4B5D54] tabular-nums">
                    {item.participantCount + (joined ? 1 : 0)} interested
                  </span>
                  <button
                    type="button"
                    disabled={joined || isSigningIn}
                    onClick={() => void handleJoin(item)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                      joined
                        ? 'bg-[#EEF3EF] text-[#059669]'
                        : 'bg-[#0E3B2C] hover:bg-[#14503C] text-white'
                    }`}
                  >
                    {joined ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Interest Noted</span>
                      </>
                    ) : user ? (
                      <span>Join Initiative</span>
                    ) : (
                      <span>Sign In to Join</span>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <AssumptionBanner
        title="Outreach Data Notice"
        items={[
          'Sample initiative listings represent illustrative engineering college community outreach formats and do not report fabricated survey outcomes.',
        ]}
      />
    </div>
  );
}
