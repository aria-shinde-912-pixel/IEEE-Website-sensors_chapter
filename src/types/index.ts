// ─── Shared Type Definitions ───────────────────────────────────────────────

export interface Event {
  id: number | string;
  slug: string;
  title: string;
  category: string;
  date: string;          // "DD MONTH YYYY" format per IEEE guidelines
  time?: string;         // "2:00 p.m. ET/18:00 UTC-05" format
  location: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  registrationUrl?: string;
  past?: boolean;
}

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content?: string;
  author: string;
  date: string;
  image?: string;
  imageAlt?: string;
  tags?: string[];
  category?: string;
  featured?: boolean;
}

export interface TeamMember {
  id: number | string;
  name: string;
  role: string;
  bio?: string;
  avatar?: string;       // kept for legacy; use photoKey + pfps.bin for real photos
  photoKey?: string;     // key in pfps.manifest.json → pfps.bin lookup
  email?: string;
  linkedin?: string;
  github?: string;
  program?: string;      // e.g., "Electrical Engineering, Class of 2026"
  team: string;          // section grouping key
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  inquiryType: string;
  message: string;
}