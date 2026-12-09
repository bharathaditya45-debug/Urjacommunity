/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { AppShell } from './components/layout/AppShell';
import { VALID_SECTION_IDS } from './config/navigation';
import { AuthProvider } from './context/AuthContext';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AwarenessHubPage } from './pages/AwarenessHubPage';
import { CommunityInitiativesPage } from './pages/CommunityInitiativesPage';
import { EnergyMonitoringPage } from './pages/EnergyMonitoringPage';
import { HomePage } from './pages/HomePage';
import { ImpactEstimatorPage } from './pages/ImpactEstimatorPage';
import { SolarCalculatorPage } from './pages/SolarCalculatorPage';
import { UserDashboardPage } from './pages/UserDashboardPage';
import type { SectionId } from './types/domain';

function parseHashSection(): SectionId {
  const raw = window.location.hash.replace(/^#/, '') as SectionId;
  return VALID_SECTION_IDS.includes(raw) ? raw : 'home';
}

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>(parseHashSection);

  useEffect(() => {
    const onHashChange = () => {
      setActiveSection(parseHashSection());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (section: SectionId) => {
    setActiveSection(section);
    window.location.hash = section;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'awareness':
        return <AwarenessHubPage onNavigate={handleNavigate} />;
      case 'calculator':
        return <SolarCalculatorPage />;
      case 'monitoring':
        return <EnergyMonitoringPage />;
      case 'impact':
        return <ImpactEstimatorPage />;
      case 'initiatives':
        return <CommunityInitiativesPage />;
      case 'dashboard':
        return <UserDashboardPage onNavigate={handleNavigate} />;
      case 'admin':
        return <AdminDashboardPage onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <ErrorBoundary>
      <AuthProvider>
        <AppShell activeSection={activeSection} onNavigate={handleNavigate}>
          {renderSection()}
        </AppShell>
      </AuthProvider>
    </ErrorBoundary>
  );
}
