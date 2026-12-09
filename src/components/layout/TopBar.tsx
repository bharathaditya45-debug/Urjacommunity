import { LogIn, LogOut, Menu, User as UserIcon } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import type { SectionId } from '../../types/domain';
import { BrandMark } from '../common/BrandMark';

interface TopBarProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
  onOpenMobileMenu: () => void;
}

const TOP_NAV_LINKS: { id: SectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'awareness', label: 'Awareness' },
  { id: 'calculator', label: 'Solar Calculator' },
  { id: 'monitoring', label: 'Monitoring' },
  { id: 'initiatives', label: 'Initiatives' },
];

export function TopBar({
  activeSection,
  onNavigate,
  onOpenMobileMenu,
}: TopBarProps) {
  const { user, isSigningIn, signInWithGoogle, signOutUser } = useAuth();

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-sm border-b border-[#DCE3DF] px-4 lg:px-8 flex items-center justify-between gap-8">
      {/* Zone 1: Menu trigger (mobile) + Single-element BrandMark */}
      <div className="flex items-center gap-3 shrink-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#DCE3DF] text-[#111C17] hover:bg-[#EEF3EF] transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="text-left focus-visible:outline-none rounded-md"
        >
          <BrandMark />
        </button>
      </div>

      {/* Zone 2: Concise single-line navigation links */}
      <nav
        aria-label="Primary quick navigation"
        className="hidden md:flex items-center gap-6 text-sm font-medium text-[#4B5D54]"
      >
        {TOP_NAV_LINKS.map((link) => {
          const isActive = activeSection === link.id;
          return (
            <button
              key={link.id}
              type="button"
              onClick={() => onNavigate(link.id)}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                isActive
                  ? 'text-[#0E3B2C] border-[#059669] font-semibold'
                  : 'border-transparent hover:text-[#0E3B2C] hover:border-[#DCE3DF]'
              }`}
            >
              {link.label}
            </button>
          );
        })}
      </nav>

      {/* Zone 3: Single primary action */}
      <div className="flex items-center gap-3 shrink-0">
        {user ? (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="hidden sm:inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-[#111C17] bg-[#EEF3EF] hover:bg-[#E1EAE4] rounded-lg transition-colors whitespace-nowrap shrink-0 max-w-[160px]"
            >
              <UserIcon className="w-3.5 h-3.5 text-[#0E3B2C] shrink-0" />
              <span className="truncate">
                {user.displayName || user.email?.split('@')[0] || 'My Portal'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => void signOutUser()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#0E3B2C] border border-[#DCE3DF] hover:bg-[#EEF3EF] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        ) : (
          <button
            type="button"
            disabled={isSigningIn}
            onClick={() => void signInWithGoogle()}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0E3B2C] hover:bg-[#14503C] disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>{isSigningIn ? 'Signing In...' : 'Sign In'}</span>
          </button>
        )}
      </div>
    </header>
  );
}
