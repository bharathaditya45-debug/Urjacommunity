import { ArrowRight, BookOpen } from 'lucide-react';
import { useState } from 'react';
import { AssumptionBanner } from '../components/common/AssumptionBanner';
import { ResilientImage } from '../components/common/ResilientImage';
import { EmptyState } from '../components/common/ViewStates';
import { SAMPLE_AWARENESS_MODULES } from '../config/assumptions';
import type { AwarenessCategory, SectionId } from '../types/domain';

interface AwarenessHubPageProps {
  onNavigate: (section: SectionId) => void;
}

const CATEGORIES: ('All' | AwarenessCategory)[] = [
  'All',
  'Solar PV',
  'Net Metering',
  'Microgrids',
  'Efficiency',
];

export function AwarenessHubPage({ onNavigate }: AwarenessHubPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | AwarenessCategory>('All');
  const [expandedId, setExpandedId] = useState<string | null>(SAMPLE_AWARENESS_MODULES[0].id);

  const filteredModules =
    selectedCategory === 'All'
      ? SAMPLE_AWARENESS_MODULES
      : SAMPLE_AWARENESS_MODULES.filter((item) => item.category === selectedCategory);

  return (
    <div className="space-y-8">
      {/* Page Header & Featured Visual */}
      <section className="bg-white border border-[#DCE3DF] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <p className="text-xs font-medium text-[#059669]">
              Section 02 · Renewable Energy Awareness Hub
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0E3B2C] leading-tight">
              Clear solar and grid fundamentals for Indian communities
            </h1>
            <p className="text-sm sm:text-base text-[#4B5D54] leading-relaxed">
              This foundational learning hub introduces how rooftop solar works, how net
              metering operates under Indian state utilities, and why baseline efficiency
              matters before sizing any installation.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('calculator')}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#0E3B2C] hover:bg-[#14503C] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>Try Solar Calculator</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="lg:col-span-5 min-h-[220px]">
          <ResilientImage
            src="/src/assets/images/awareness_solar_microgrid_1796103109906.jpg"
            alt="Solar photovoltaic canopy walkway on an Indian college campus"
            fallbackTitle="Solar Awareness Hub"
            className="w-full h-full lg:h-full object-cover"
          />
        </div>
      </section>

      {/* Filter Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter awareness modules by topic"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EEF3EF] border border-[#DCE3DF] rounded-lg"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-[#0E3B2C] shadow-xs'
                    : 'text-[#4B5D54] hover:text-[#111C17]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
        <p className="text-xs font-mono text-[#4B5D54] tabular-nums">
          {filteredModules.length} foundational guides
        </p>
      </div>

      {/* Modules Grid */}
      {filteredModules.length === 0 ? (
        <EmptyState
          title="No modules in this topic yet"
          description="Select another category to view available foundational learning modules."
          actionLabel="Show All Topics"
          onAction={() => setSelectedCategory('All')}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredModules.map((article) => {
            const isExpanded = expandedId === article.id;
            return (
              <article
                key={article.id}
                className="bg-white border border-[#DCE3DF] rounded-xl p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs text-[#4B5D54]">
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{article.readMinutes} min read</span>
                    <span aria-hidden="true">·</span>
                    <span>Starter Guide</span>
                  </div>
                  <h2 className="font-display text-lg font-semibold text-[#111C17]">
                    {article.title}
                  </h2>
                  <p className="text-sm text-[#4B5D54] leading-relaxed">
                    {article.summary}
                  </p>
                  {isExpanded && (
                    <div className="pt-2 border-t border-[#DCE3DF] text-xs text-[#0E3B2C] leading-relaxed">
                      <span className="font-semibold">Key Engineering Note: </span>
                      {article.keyTakeaway}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : article.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E3B2C] hover:text-[#059669] transition-colors whitespace-nowrap"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{isExpanded ? 'Hide Key Note' : 'View Key Note'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('calculator')}
                    className="text-xs font-medium text-[#4B5D54] hover:text-[#0E3B2C] whitespace-nowrap"
                  >
                    Apply in Calculator
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <AssumptionBanner
        title="Educational Scope Note"
        items={[
          'Full interactive lesson chapters, local-language glossaries, and administrator-published articles will be wired in upcoming development stages.',
          'Net metering thresholds and tariff slabs vary by state electricity regulatory commission (SERC) and local DISCOM.',
        ]}
      />
    </div>
  );
}
