export type Level = 'Foundational' | 'Intermediate' | 'Advanced';

export interface Certification {
  id: string;
  title: string;
  provider: string;
  level: Level;
  duration: string;
  durationHours: number; // Numeric value for filtering
  language: string[];
  link: string;
  accreditation: string; // e.g., "Credly", "Google Cloud", "Microsoft"
  description: string;
  category: string;
  tags: string[];
  isFree: boolean;
  price?: string;
  logo?: string;
}

export interface FilterState {
  search: string;
  level: Level | 'All';
  provider: string | 'All';
  category: string | 'All';
  ethics: string | 'All';
  durationCategory: 'All' | 'Short' | 'Medium' | 'Long';
}
