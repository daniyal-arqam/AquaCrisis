import { StatisticCardData, StoryChapter, WaterHub } from '../types';

export const CRISIS_STATISTICS: StatisticCardData[] = [
  {
    id: 'stat-pcrwr',
    stat: '80%',
    source: 'PCRWR Report',
    title: 'Water Sources Contaminated',
    description: 'Over 80% of major water sources across Pakistan are unsafe for human consumption due to arsenic, heavy metals, industrial effluent, and sewage overflow.',
    accentColor: 'from-cyan-500 to-blue-600',
    details: {
      keyFact: 'Pakistan Council of Research in Water Resources tested 2,500+ sources across 24 major cities; 82% failed basic potability standards.',
      affectedProvinces: ['Sindh', 'Punjab', 'Balochistan', 'KPK'],
      primaryCauses: ['Arsenic contamination', 'Unregulated industrial dumping', 'Lack of wastewater treatment plants'],
      referenceLink: 'https://pcrwr.gov.pk'
    }
  },
  {
    id: 'stat-unicef',
    stat: '53,000+',
    source: 'UNICEF Data',
    title: 'Children Lost Annually',
    description: 'More than 53,000 children under five die every year in Pakistan from preventable waterborne illnesses like typhoid, cholera, and dysentery.',
    accentColor: 'from-blue-500 to-indigo-600',
    details: {
      keyFact: 'Diarrheal disease is the second leading cause of child mortality in Pakistan, directly tied to contaminated drinking water.',
      affectedProvinces: ['Rural Sindh', 'Southern Punjab', 'Rural Balochistan'],
      primaryCauses: ['Microbial contamination', 'Lack of household water treatment', 'Inadequate sanitation infrastructure'],
      referenceLink: 'https://www.unicef.org/pakistan/water-sanitation-and-hygiene-wash'
    }
  },
  {
    id: 'stat-who',
    stat: '40%',
    source: 'WHO Estimate',
    title: 'Hospital Admissions',
    description: 'Waterborne diseases account for 40% of all hospital admissions nationwide, placing an overwhelming strain on rural healthcare systems.',
    accentColor: 'from-teal-400 to-emerald-600',
    details: {
      keyFact: 'World Health Organization estimates 1.3 billion work and school days are lost every year in Pakistan due to waterborne sickness.',
      affectedProvinces: ['All 4 Provinces & Territories'],
      primaryCauses: ['Contaminated municipal supply pipes', 'Stagnant surface ponds', 'Cross-contamination of ground aquifers'],
      referenceLink: 'https://www.who.int/pakistan'
    }
  }
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'chap-1',
    number: '01',
    title: 'The 4-Kilometer Walk',
    time: '4:30 AM',
    distance: '4.2 km return',
    content: 'Before the desert sun rises over Tharparkar, 34-year-old Parveen begins her daily journey. She carries two heavy metal canisters (matkas) balancing 20 kilograms of water on her head across rocky, unpaved tracks to a brackish, open surface well shared with livestock.',
    quote: 'If I wake up late, the water in the well becomes thick with mud from animals. We drink what is available, even when it tastes like salt and rust.',
    image: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?auto=format&fit=crop&w=1200&q=80',
    stats: [
      { label: 'Daily Time Lost', value: '4.5 Hours' },
      { label: 'Weight Carried', value: '22 Kg' },
      { label: 'Water Quality', value: 'Extremely Unsafe' }
    ]
  },
  {
    id: 'chap-2',
    number: '02',
    title: 'The Unseen Cost',
    time: '11:00 AM',
    distance: 'Household Toll',
    content: 'The physical toll is devastating. Parveen suffers from chronic spinal pain and joint deterioration. But the heavier price is paid by her 11-year-old daughter, Ayesha, who was forced to drop out of primary school to assist with daily water fetching.',
    quote: 'My daughter wanted to become a teacher. Instead, her hands are calloused from carrying heavy buckets before she has even learned to read fluently.',
    image: 'https://images.unsplash.com/photo-1594708767771-a75fe3b09388?auto=format&fit=crop&w=1200&q=80',
    stats: [
      { label: 'Girls Out of School', value: '3.2 Million' },
      { label: 'Chronic Spinal Pain', value: '68% Women' },
      { label: 'Family Medical Cost', value: '25% Income' }
    ]
  },
  {
    id: 'chap-3',
    number: '03',
    title: 'The Hope: Solar Filtration',
    time: '3:00 PM',
    distance: '150 meters',
    content: 'In late 2024, the first Solar-Powered Reverse Osmosis Filtration Kiosk was commissioned in Parveen’s village. Powered by 12 solar panels, the kiosk extracts groundwater, strips arsenic and high salinity, and produces 10,000 liters of pure, crystal-clear drinking water every day.',
    quote: 'For the first time in my life, my children drink water that doesn’t make them sick. Ayesha is back in class this month.',
    image: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
    stats: [
      { label: 'Distance Reduced', value: '96% Less Walk' },
      { label: 'Child Sickness Drop', value: '88% Decrease' },
      { label: 'Cost Per Liter', value: 'Free for Villagers' }
    ]
  }
];

export const WATER_HUBS: WaterHub[] = [
  {
    id: 'hub-1',
    name: 'Tharparkar Solar RO Kiosk #01',
    district: 'Mithi',
    province: 'Sindh',
    status: 'Active',
    dailyYieldLiters: 12000,
    beneficiariesCount: 3400,
    tdsBefore: 2800,
    tdsAfter: 140,
    primaryContaminant: 'High Salinity & Fluoride',
    coordinates: { x: 38, y: 78 },
    installedYear: 2024
  },
  {
    id: 'hub-2',
    name: 'Badin Community Ultrafiltration Plant',
    district: 'Badin',
    province: 'Sindh',
    status: 'Active',
    dailyYieldLiters: 15000,
    beneficiariesCount: 4200,
    tdsBefore: 1850,
    tdsAfter: 120,
    primaryContaminant: 'Arsenic & E. Coli Bacteria',
    coordinates: { x: 35, y: 82 },
    installedYear: 2023
  },
  {
    id: 'hub-3',
    name: 'Chaghai Desert Water Kiosk',
    district: 'Chaghai',
    province: 'Balochistan',
    status: 'Active',
    dailyYieldLiters: 8000,
    beneficiariesCount: 1800,
    tdsBefore: 3400,
    tdsAfter: 180,
    primaryContaminant: 'Extreme Salinity & Heavy Metals',
    coordinates: { x: 18, y: 64 },
    installedYear: 2024
  },
  {
    id: 'hub-4',
    name: 'Rahim Yar Khan Pure Water Hub',
    district: 'Rahim Yar Khan',
    province: 'Punjab',
    status: 'Active',
    dailyYieldLiters: 20000,
    beneficiariesCount: 6100,
    tdsBefore: 1200,
    tdsAfter: 95,
    primaryContaminant: 'Arsenic & Pesticide Runoff',
    coordinates: { x: 44, y: 58 },
    installedYear: 2023
  },
  {
    id: 'hub-5',
    name: 'Dera Ismail Khan Solar Filtration',
    district: 'D.I. Khan',
    province: 'Khyber Pakhtunkhwa',
    status: 'Active',
    dailyYieldLiters: 14000,
    beneficiariesCount: 3900,
    tdsBefore: 1600,
    tdsAfter: 110,
    primaryContaminant: 'Microbial Silt & Turbidity',
    coordinates: { x: 40, y: 38 },
    installedYear: 2024
  },
  {
    id: 'hub-6',
    name: 'Hunza Mountain Stream Purification',
    district: 'Karimabad',
    province: 'Gilgit-Baltistan',
    status: 'Active',
    dailyYieldLiters: 10000,
    beneficiariesCount: 2500,
    tdsBefore: 650,
    tdsAfter: 45,
    primaryContaminant: 'Glacial Silt & Bacteria',
    coordinates: { x: 62, y: 15 },
    installedYear: 2024
  },
  {
    id: 'hub-7',
    name: 'Thatta Solar Kiosk #04',
    district: 'Thatta',
    province: 'Sindh',
    status: 'Under Construction',
    dailyYieldLiters: 16000,
    beneficiariesCount: 4500,
    tdsBefore: 2100,
    tdsAfter: 130,
    primaryContaminant: 'Industrial Sewage & Arsenic',
    coordinates: { x: 32, y: 84 },
    installedYear: 2025
  },
  {
    id: 'hub-8',
    name: 'Gwadar Coastal RO Station',
    district: 'Gwadar',
    province: 'Balochistan',
    status: 'Proposed Site',
    dailyYieldLiters: 25000,
    beneficiariesCount: 8000,
    tdsBefore: 4500,
    tdsAfter: 150,
    primaryContaminant: 'Seawater Intrusion & Bacterial',
    coordinates: { x: 12, y: 82 },
    installedYear: 2025
  }
];
