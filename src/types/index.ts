// ─── Shared Type Definitions ───────────────────────────────────────────────

export interface Event {
  id: number | string;
  slug: string;
  title: string;
  category: string;
  date: string;          // "DD MONTH YYYY" format per IEEE guidelines
  time?: string;         // "2:00 p.m. ET/18:00 UTC-05" format
  location: string;
  description: string;
  image: string;
  imageAlt: string;
  registrationUrl?: string;
  past?: boolean;
}

export interface BlogPost {
  id: number | string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content?: string;      // Full article body for detail page
  date: string;          // "DD MONTH YYYY"
  author: string;
  authorAvatar?: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  tags?: string[];
}

export interface TeamMember {
  id: number | string;
  name: string;
  role: string;
  bio: string;
  avatar: string;
  email?: string;
  linkedin?: string;
  github?: string;
  program?: string;      // e.g., "Electrical Engineering, Class of 2026"
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  inquiryType: string;
  message: string;
}
