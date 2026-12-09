import type {
  AwarenessArticle,
  CommunityInitiative,
  SampleMonthlyEnergyPoint,
  StateSolarPreset,
} from '../types/domain';

export const ASSUMPTION_VERSION = '2026.1-foundation';

export const CORE_ASSUMPTIONS = {
  roofAreaPerKwSqFt: 100,
  defaultTariffInrPerKwh: 7.5,
  gridEmissionFactorKgCo2PerKwh: 0.82,
  annualTreeAbsorptionKgCo2: 21,
  coalEquivalentKgPerKwh: 0.45,
};

export const FOUNDATION_DISCLAIMERS = [
  'All charts and default values below use clearly labelled sample data for Stage 1 layout verification.',
  'GREENPULSE does not connect to live utility smart meters or DISCOM billing APIs.',
  'No community survey findings or government subsidy amounts are fabricated; check your state DISCOM & MNRE portal for current eligibility.',
];

export const STATE_SOLAR_PRESETS: StateSolarPreset[] = [
  { code: 'KA', name: 'Karnataka', avgPeakSunHours: 5.2, estAnnualKwhPerKw: 1480 },
  { code: 'TN', name: 'Tamil Nadu', avgPeakSunHours: 5.3, estAnnualKwhPerKw: 1510 },
  { code: 'MH', name: 'Maharashtra', avgPeakSunHours: 5.1, estAnnualKwhPerKw: 1450 },
  { code: 'GJ', name: 'Gujarat', avgPeakSunHours: 5.6, estAnnualKwhPerKw: 1590 },
  { code: 'RJ', name: 'Rajasthan', avgPeakSunHours: 5.8, estAnnualKwhPerKw: 1650 },
  { code: 'DL', name: 'Delhi NCR', avgPeakSunHours: 4.9, estAnnualKwhPerKw: 1395 },
];

export const SAMPLE_MONTHLY_ENERGY: SampleMonthlyEnergyPoint[] = [
  { month: 'Jun', consumptionKwh: 340, illustrativeSolarKwh: 290, billInr: 2550 },
  { month: 'Jul', consumptionKwh: 310, illustrativeSolarKwh: 245, billInr: 2325 },
  { month: 'Aug', consumptionKwh: 295, illustrativeSolarKwh: 250, billInr: 2210 },
  { month: 'Sep', consumptionKwh: 280, illustrativeSolarKwh: 275, billInr: 2100 },
  { month: 'Oct', consumptionKwh: 265, illustrativeSolarKwh: 300, billInr: 1985 },
  { month: 'Nov', consumptionKwh: 240, illustrativeSolarKwh: 285, billInr: 1800 },
];

export const SAMPLE_AWARENESS_MODULES: AwarenessArticle[] = [
  {
    id: 'guide-rooftop-pv',
    title: 'How Grid-Tied Rooftop Solar Works in Indian Homes',
    category: 'Solar PV',
    readMinutes: 5,
    summary:
      'Understand photovoltaic panels, inverter conversion from DC to AC, daytime self-consumption, and bidirectional grid export without complex jargon.',
    keyTakeaway: 'Typically requires ~100 sq. ft. of shade-free roof area per 1 kW capacity.',
    published: true,
  },
  {
    id: 'guide-net-metering',
    title: 'Understanding Net Metering vs Gross Metering Policies',
    category: 'Net Metering',
    readMinutes: 6,
    summary:
      'Learn how surplus daytime solar electricity is credited on your monthly electricity bill under state electricity regulatory commission frameworks.',
    keyTakeaway: 'Policy rules and export credit rates vary by state DISCOM.',
    published: true,
  },
  {
    id: 'guide-campus-microgrids',
    title: 'Campus & Neighbourhood Solar Microgrids Explained',
    category: 'Microgrids',
    readMinutes: 7,
    summary:
      'Explore how engineering college campuses and apartment welfare associations pool rooftop generation for shared daytime loads.',
    keyTakeaway: 'Shared daytime loads like water pumps and labs match solar peak generation well.',
    published: true,
  },
  {
    id: 'guide-home-efficiency',
    title: 'Five Practical Ways to Audit Household Electricity Load',
    category: 'Efficiency',
    readMinutes: 4,
    summary:
      'Before sizing a rooftop system, review cooling appliances, standby loads, and BEE star ratings to lower baseline demand.',
    keyTakeaway: 'Reducing baseline wastage lowers required solar system capacity.',
    published: true,
  },
];

export const SAMPLE_COMMUNITY_INITIATIVES: CommunityInitiative[] = [
  {
    id: 'init-campus-clinic',
    title: 'Weekend Rooftop Feasibility Clinic for Nearby Wards',
    category: 'Campus Workshop',
    location: 'Electrical Engineering Seminar Hall · Campus Block B',
    eventDate: '2026-12-12',
    status: 'upcoming',
    description:
      'Student volunteers assist local homeowners in reading electricity bills, checking roof shading basics, and understanding official DISCOM application steps.',
    organizerUid: 'sample-college-cell',
    participantCount: 28,
    isSampleSeed: true,
  },
  {
    id: 'init-hostel-audit',
    title: 'Student Hostel & Library Daytime Load Mapping',
    category: 'Energy Audit',
    location: 'North Campus Academic & Hostel Complex',
    eventDate: '2026-12-05',
    status: 'active',
    description:
      'Collaborative walkthrough documenting lighting schedules, ceiling fan efficiency, and peak afternoon cooling loads across campus blocks.',
    organizerUid: 'sample-college-cell',
    participantCount: 19,
    isSampleSeed: true,
  },
  {
    id: 'init-neighbourhood-pledge',
    title: 'Apartment Association Clean Energy Literacy Drive',
    category: 'Solar Drive',
    location: 'Greenway Resident Welfare Hall',
    eventDate: '2026-12-20',
    status: 'upcoming',
    description:
      'Open Q&A session covering common myths around monsoon solar output, panel cleaning frequency, and shared corridor solar lighting.',
    organizerUid: 'sample-college-cell',
    participantCount: 34,
    isSampleSeed: true,
  },
];
