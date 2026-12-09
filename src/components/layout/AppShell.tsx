import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import type { SectionId } from '../../types/domain';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

interface AppShellProps {
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
  children: React.ReactNode;
}

export function AppShell({
  activeSection,
  onNavigate,
  children,
}: AppShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { authError, clearAuthError } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8F6] text-[#111C17]">
      <TopBar
        activeSection={activeSection}
        onNavigate={onNavigate}
        onOpenMobileMenu={() => setMobileOpen(true)}
      />

      <div className="flex-1 flex">
        <Sidebar
          activeSection={activeSection}
          onNavigate={onNavigate}
          mobileOpen={mobileOpen}
          onCloseMobile={() => setMobileOpen(false)}
        />

        <div className="flex-1 flex flex-col min-w-0">
          {authError && (
            <div
              role="alert"
              className="mx-4 lg:mx-8 mt-4 bg-white border border-[#F3C6C6] rounded-xl px-4 py-3 flex items-center justify-between gap-4 text-sm text-[#B91C1C]"
            >
              <span>{authError}</span>
              <button
                type="button"
                onClick={clearAuthError}
                className="text-xs font-medium text-[#111C17] underline shrink-0"
              >
                Dismiss
              </button>
            </div>
          )}

          <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </main>

          <footer className="border-t border-[#DCE3DF] bg-white px-4 sm:px-6 lg:px-8 py-5">
            <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#4B5D54]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-[#0E3B2C]">GREENPULSE</span>
                <span aria-hidden="true">·</span>
                <span>Community Renewable Energy Awareness and Management Portal</span>
              </div>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('awareness')}
                  className="hover:text-[#0E3B2C] transition-colors whitespace-nowrap"
                >
                  Assumptions & Learning
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('initiatives')}
                  className="hover:text-[#0E3B2C] transition-colors whitespace-nowrap"
                >
                  Community Drives
                </button>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
