import {
  BarChart3,
  BookOpen,
  Calculator,
  Home,
  LayoutDashboard,
  Leaf,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { PORTAL_SECTIONS } from '../../config/navigation';
import { useAuth } from '../../context/AuthContext';
import type { SectionId } from '../../types/domain';
import { BrandMark } from '../common/BrandMark';

interface SidebarProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const SECTION_ICONS: Record<SectionId, React.ComponentType<{ className?: string }>> = {
  home: Home,
  awareness: BookOpen,
  calculator: Calculator,
  monitoring: BarChart3,
  impact: Leaf,
  initiatives: Users,
  dashboard: LayoutDashboard,
  admin: ShieldCheck,
};

const GROUPS: { key: 'explore' | 'tools' | 'account'; title: string }[] = [
  { key: 'explore', title: 'Community & Learning' },
  { key: 'tools', title: 'Analysis Tools' },
  { key: 'account', title: 'Portal Accounts' },
];

export function Sidebar({
  activeSection,
  onNavigate,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const { isAdmin } = useAuth();

  const renderNavContent = (onItemClick?: () => void) => (
    <div className="flex flex-col h-full justify-between py-6 px-4">
      <div className="space-y-6">
        {GROUPS.map((group) => {
          const items = PORTAL_SECTIONS.filter((item) => item.group === group.key);
          return (
            <div key={group.key} className="space-y-1.5">
              <p className="px-3 text-xs font-semibold text-[#4B5D54] tracking-wide">
                {group.title}
              </p>
              <div className="space-y-1">
                {items.map((item) => {
                  const Icon = SECTION_ICONS[item.id];
                  const isActive = activeSection === item.id;
                  const showAdminHint = item.id === 'admin' && !isAdmin;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onNavigate(item.id);
                        onItemClick?.();
                      }}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-[#0E3B2C] text-white'
                          : 'text-[#111C17] hover:bg-[#EEF3EF]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            isActive ? 'text-[#34D399]' : 'text-[#4B5D54]'
                          }`}
                        />
                        <span className="truncate">{item.label}</span>
                      </span>
                      {showAdminHint && (
                        <span
                          className={`text-[11px] font-mono ${
                            isActive ? 'text-[#A7F3D0]' : 'text-[#4B5D54]'
                          }`}
                        >
                          Role
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="pt-6 border-t border-[#DCE3DF] px-3 space-y-1.5">
        <p className="text-xs font-semibold text-[#0E3B2C]">
          Engineering Outreach
        </p>
        <p className="text-xs text-[#4B5D54] leading-relaxed">
          Transparent solar education for Indian homes and campuses.
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside
        aria-label="Portal section navigation"
        className="hidden lg:block w-64 shrink-0 bg-white border-r border-[#DCE3DF] min-h-[calc(100vh-4rem)]"
      >
        {renderNavContent()}
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#09261C]/50 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside
            aria-label="Mobile navigation drawer"
            className="relative z-10 w-72 max-w-[85vw] bg-white h-full border-r border-[#DCE3DF] flex flex-col overflow-y-auto"
          >
            <div className="h-16 px-4 border-b border-[#DCE3DF] flex items-center justify-between shrink-0">
              <BrandMark />
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close navigation menu"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#4B5D54] hover:bg-[#EEF3EF]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1">{renderNavContent(onCloseMobile)}</div>
          </aside>
        </div>
      )}
    </>
  );
}
