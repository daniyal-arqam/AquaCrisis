export interface StatisticCardData {
  id: string;
  stat: string;
  source: string;
  title: string;
  description: string;
  accentColor: string;
  details: {
    keyFact: string;
    affectedProvinces: string[];
    primaryCauses: string[];
    referenceLink: string;
  };
}

export interface StoryChapter {
  id: string;
  number: string;
  title: string;
  time: string;
  distance: string;
  content: string;
  quote?: string;
  image: string;
  stats: { label: string; value: string }[];
}

export interface WaterHub {
  id: string;
  name: string;
  district: string;
  province: 'Sindh' | 'Punjab' | 'Balochistan' | 'Khyber Pakhtunkhwa' | 'Gilgit-Baltistan';
  status: 'Active' | 'Under Construction' | 'Proposed Site';
  dailyYieldLiters: number;
  beneficiariesCount: number;
  tdsBefore: number;
  tdsAfter: number;
  primaryContaminant: string;
  coordinates: { x: number; y: number }; // Percentage relative positioning on map
  installedYear: number;
}

export interface CommitmentData {
  id?: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  supportType: 'Monthly Donor' | 'One-Time Pledge' | 'Volunteer' | 'Community Advocate' | 'Corporate Partner';
  amount?: number;
  message?: string;
  createdAt?: string;
}

export interface AiChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}
