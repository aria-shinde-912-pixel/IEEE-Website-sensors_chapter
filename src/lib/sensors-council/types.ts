import type { LucideIcon } from 'lucide-react';

export type SensorType =
  | 'temperature'
  | 'pressure'
  | 'light'
  | 'motion'
  | 'biomedical'
  | 'environmental';

export interface TechnologyDomain {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ActivityCategory {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ScEvent {
  id: string;
  slug: string;
  title: string;
  category: string;
  date: string;
  time?: string;
  location: string;
  excerpt: string;
  description: string;
  agenda?: { time: string; item: string }[];
  featured?: boolean;
  past?: boolean;
  /** Always true — every event on this page is illustrative demo content. */
  placeholder: true;
}

export interface ScProject {
  id: string;
  slug: string;
  title: string;
  domain: string;
  description: string;
  technologies: string[];
  status: 'Proposed' | 'In Progress' | 'Completed';
  placeholder: true;
}

export interface ScTeamMember {
  id: string;
  role: string;
  name: string;
  placeholder: true;
}

export interface ScTeamSection {
  id: string;
  title: string;
  members: ScTeamMember[];
}

export interface ScGalleryItem {
  id: string;
  category: string;
  caption: string;
  gradientFrom: string;
  gradientTo: string;
  icon: LucideIcon;
  placeholder: true;
}
