import type { NavItem, SectionId } from '../types/domain';

export const PORTAL_SECTIONS: NavItem[] = [
  {
    id: 'home',
    label: 'Public Home',
    shortLabel: 'Home',
    description: 'Portal overview, community mission, and quick tool access.',
    accessTier: 'public',
    group: 'explore',
  },
  {
    id: 'awareness',
    label: 'Awareness Hub',
    shortLabel: 'Awareness',
    description: 'Guides on rooftop solar, Indian net metering, and efficiency.',
    accessTier: 'public',
    group: 'explore',
  },
  {
    id: 'calculator',
    label: 'Solar Calculator',
    shortLabel: 'Calculator',
    description: 'Preliminary rooftop sizing with disclosed engineering assumptions.',
    accessTier: 'public',
    group: 'tools',
  },
  {
    id: 'monitoring',
    label: 'Energy Monitoring',
    shortLabel: 'Monitoring',
    description: 'Illustrative household and campus electricity consumption analytics.',
    accessTier: 'public',
    group: 'tools',
  },
  {
    id: 'impact',
    label: 'Impact Estimator',
    shortLabel: 'Impact',
    description: 'Estimated grid CO2 emission reductions using transparent baselines.',
    accessTier: 'public',
    group: 'tools',
  },
  {
    id: 'initiatives',
    label: 'Community Initiatives',
    shortLabel: 'Initiatives',
    description: 'Campus workshops, neighbourhood solar clinics, and green drives.',
    accessTier: 'public',
    group: 'explore',
  },
  {
    id: 'dashboard',
    label: 'User Dashboard',
    shortLabel: 'My Portal',
    description: 'Saved solar estimates, personal energy logs, and joined drives.',
    accessTier: 'member',
    group: 'account',
  },
  {
    id: 'admin',
    label: 'Admin Console',
    shortLabel: 'Admin',
    description: 'Role-gated content governance, initiative moderation, and settings.',
    accessTier: 'admin',
    group: 'account',
  },
];

export const VALID_SECTION_IDS: SectionId[] = PORTAL_SECTIONS.map((s) => s.id);

export function getSectionMeta(id: SectionId): NavItem {
  return PORTAL_SECTIONS.find((item) => item.id === id) ?? PORTAL_SECTIONS[0];
}
