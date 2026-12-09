import { ArrowRight, BarChart3, BookOpen, Calculator, Leaf, Users } from 'lucide-react';
import { AssumptionBanner } from '../components/common/AssumptionBanner';
import { ResilientImage } from '../components/common/ResilientImage';
import { CORE_ASSUMPTIONS, FOUNDATION_DISCLAIMERS } from '../config/assumptions';
import { useAuth } from '../context/AuthContext';
import type { SectionId } from '../types/domain';

interface HomePageProps {
  onNavigate: (section: SectionId) => void;
}

const PORTAL_HIGHLIGHTS: {
  id: SectionId;
  title: string;
  summary: string;
  action: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: 'awareness',
    title: '01. Renewable Energy Awareness Hub',
    summary:
      'Structured learning modules explaining rooftop solar PV, Indian net-metering rules, and household load efficiency.',
    action: 'Browse Modules',
    icon: BookOpen,
  },
  {
    id: 'calculator',
    title: '02. Solar Energy Calculator',
    summary:
      'Preliminary kW sizing and annual generation estimator built around regional Indian solar irradiance presets.',
    action: 'Open Calculator',
    icon: Calculator,
  },
  {
    id: 'monitoring',
    title: '03. Energy Monitoring Dashboard',
    summary:
      'Interactive Chart.js visualizations of clearly labelled sample household electricity consumption and daytime solar offset.',
    action: 'View Sample Charts',
    icon: BarChart3,
  },
  {
    id: 'impact',
    title: '04. Environmental Impact Estimator',
    summary:
      'Estimate annual CO2 emissions avoided using disclosed Indian grid emission factors and conservative ecological proxies.',
    action: 'Estimate Impact',
    icon: Leaf,
  },
  {
    id: 'initiatives',
    title: '05. Community Initiatives',
    summary:
      'Discover campus energy audits, neighbourhood solar literacy clinics, and local sustainability drives.',
    action: 'Explore Drives',
    icon: Users,
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const { user, signInWithGoogle, isSigningIn } = useAuth();

  return (
    <div className="space-y-10">
      {/* Hero Split */}
      <section className="bg-white border border-[#DCE3DF] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <p className="text-xs font-medium text-[#059669]">
              Community Renewable Energy Awareness and Management Portal
            </p>
            <h1
              className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#0E3B2C] leading-[1.15]"
              style={{ textWrap: 'balance' }}
            >
              Practical solar clarity for Indian neighbourhoods and campuses
            </h1>
            <p className="text-base text-[#4B5D54] leading-relaxed max-w-2xl">
              GREENPULSE is an engineering college community portal designed to help local households,
              resident associations, and students understand rooftop solar potential, review electricity
              usage patterns, and join practical sustainability drives.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('calculator')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0E3B2C] hover:bg-[#14503C] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>Estimate Solar Potential</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('awareness')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#0E3B2C] bg-[#EEF3EF] hover:bg-[#E1EAE4] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Read Awareness Guides
            </button>
            {!user && (
              <button
                type="button"
                disabled={isSigningIn}
                onClick={() => void signInWithGoogle()}
                className="inline-flex items-center px-4 py-2.5 text-sm font-medium text-[#4B5D54] hover:text-[#0E3B2C] underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                {isSigningIn ? 'Signing In...' : 'Sign In to Save Estimates'}
              </button>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full">
          <ResilientImage
            src="/src/assets/images/hero_indian_solar_community_1796103108898.jpg"
            alt="Indian engineering college campus and sustainable community housing equipped with rooftop solar panels"
            fallbackTitle="GREENPULSE Community Solar"
            className="w-full h-full lg:h-full object-cover"
          />
        </div>
      </section>

      {/* Full-Width 4-Column Reference Baselines Strip */}
      <section aria-label="Portal reference baselines">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-[#DCE3DF] rounded-xl p-5 space-y-1">
            <p className="text-xs text-[#4B5D54]">Portal Modules</p>
            <p className="font-mono text-2xl font-semibold text-[#0E3B2C] tabular-nums">
              8 Sections
            </p>
            <p className="text-xs text-[#4B5D54]">Public tools, member & admin views</p>
          </div>
          <div className="bg-white border border-[#DCE3DF] rounded-xl p-5 space-y-1">
            <p className="text-xs text-[#4B5D54]">Roof Footprint Reference</p>
            <p className="font-mono text-2xl font-semibold text-[#0E3B2C] tabular-nums">
              {CORE_ASSUMPTIONS.roofAreaPerKwSqFt} sq.ft / kW
            </p>
            <p className="text-xs text-[#4B5D54]">Assumed shade-free rooftop area</p>
          </div>
          <div className="bg-white border border-[#DCE3DF] rounded-xl p-5 space-y-1">
            <p className="text-xs text-[#4B5D54]">Grid Emission Baseline</p>
            <p className="font-mono text-2xl font-semibold text-[#0E3B2C] tabular-nums">
              {CORE_ASSUMPTIONS.gridEmissionFactorKgCo2PerKwh} kg CO₂
            </p>
            <p className="text-xs text-[#4B5D54]">Per kWh displaced (illustrative CEA)</p>
          </div>
          <div className="bg-white border border-[#DCE3DF] rounded-xl p-5 space-y-1">
            <p className="text-xs text-[#4B5D54]">Telemetry Scope</p>
            <p className="font-mono text-2xl font-semibold text-[#0E3B2C] tabular-nums">
              Sample Only
            </p>
            <p className="text-xs text-[#4B5D54]">No live smart-meter connections</p>
          </div>
        </div>
      </section>

      {/* Portal Architecture Directory */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#111C17]">
              Explore Portal Capabilities
            </h2>
            <p className="text-sm text-[#4B5D54]">
              Navigate to any foundational section below or via the sidebar.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="text-sm font-medium text-[#0E3B2C] hover:underline underline-offset-4 self-start sm:self-auto whitespace-nowrap"
          >
            Go to User Dashboard
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PORTAL_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.id}
                className="bg-white border border-[#DCE3DF] rounded-xl p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="w-9 h-9 rounded-lg bg-[#EEF3EF] text-[#0E3B2C] flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#111C17]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#4B5D54] leading-relaxed">
                    {item.summary}
                  </p>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E3B2C] hover:text-[#059669] transition-colors whitespace-nowrap"
                  >
                    <span>{item.action}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <AssumptionBanner
        title="Stage 1 Foundation Disclosures"
        items={FOUNDATION_DISCLAIMERS}
      />
    </div>
  );
}
