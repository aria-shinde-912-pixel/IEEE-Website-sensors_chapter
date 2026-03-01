/**
 * members.ts — static member roster for the IEEE Student Chapter website.
 *
 * Data sourced from IEEE_Member_Data1.csv.
 * Photo keys map directly to keys inside /pfps.bin (gzip-compressed JSON).
 *
 * Team keys and their display labels are exported as TEAM_SECTIONS so the
 * team page can iterate sections without hard-coding them in JSX.
 */

// ─── Types ────────────────────────────────────────────────────────────────────

export interface TeamSection {
  key: string;
  label: string;
  description: string;
  alternate: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  team: string;
  email?: string;
  linkedin?: string;
  photoKey?: string;
}

// ─── Section configuration ────────────────────────────────────────────────────

export const TEAM_SECTIONS: TeamSection[] = [
  {
    key: 'counselor',
    label: 'Counselor',
    description: 'Our advisor guiding the chapter\'s academic and professional direction.',
    alternate: false,
  },
  {
    key: 'core',
    label: 'Core Committee',
    description: 'Elected officers responsible for the chapter\'s governance, strategy, and day-to-day operations.',
    alternate: true,
  },
  {
    key: 'webmaster',
    label: 'Webmaster Team',
    description: 'Builds and maintains the chapter\'s digital presence and web infrastructure.',
    alternate: false,
  },
  {
    key: 'social-media',
    label: 'Social Media Team',
    description: 'Manages the chapter\'s social presence and digital outreach across platforms.',
    alternate: true,
  },
  {
    key: 'design',
    label: 'Design Team',
    description: 'Creates visual assets, branding materials, and design systems for chapter activities.',
    alternate: false,
  },
  {
    key: 'photography',
    label: 'Photography Team',
    description: 'Captures and curates visual memories of chapter events and milestones.',
    alternate: true,
  },
  {
    key: 'event-management',
    label: 'Event Management Team',
    description: 'Plans and executes workshops, seminars, competitions, and industry events.',
    alternate: false,
  },
  {
    key: 'anchoring',
    label: 'Anchoring Team',
    description: 'Hosts and moderates chapter events, ensuring smooth and engaging proceedings.',
    alternate: true,
  },
  {
    key: 'newsletter',
    label: 'Newsletter & Content Team',
    description: 'Produces the chapter newsletter, blog posts, and written content for all channels.',
    alternate: false,
  },
  {
    key: 'member-relations',
    label: 'Member Relations & Sponsorship Team',
    description: 'Builds relationships with members, sponsors, and external organisations.',
    alternate: true,
  },
  {
    key: 'research',
    label: 'Research, Publication & Funding Team',
    description: 'Supports member research activities, publication efforts, and funding initiatives.',
    alternate: false,
  },
];

// ─── Helper: normalise LinkedIn URLs ─────────────────────────────────────────

function linkedin(raw: string | undefined): string | undefined {
  if (!raw || raw.trim() === '') return undefined;
  const s = raw.trim();
  if (s.startsWith('https://')) return s.split('?')[0];
  if (s.startsWith('http://')) return s.split('?')[0];
  if (s.startsWith('www.')) return 'https://' + s.split('?')[0];
  if (s.startsWith('linkedin.com')) return 'https://www.' + s.split('?')[0];
  return s;
}

// ─── Member roster ────────────────────────────────────────────────────────────
//
// photoKey values must exactly match the keys present in /pfps.bin.
// Members without a confirmed photo (Photo Uploaded = FALSE or key absent from
// the bin) omit the photoKey field; the UI will render their initials instead.

export const MEMBERS: TeamMember[] = [

  // ── Faculty Counselor ───────────────────────────────────────────────────────
    {
        id: 'dr-ankita-tidake',
        name: 'Dr. Ankita Tidake',
        role: 'Counselor',
        team: 'counselor',
        email: 'ankita.tidake@gmail.com',
        linkedin: linkedin('https://www.linkedin.com/in/dr-ankita-harshad-tidake-13b2799b'),
        photoKey: 'Dr_Ankita_Tidake_Counselor',
    },
  // ── Core Committee ──────────────────────────────────────────────────────────
  {
    id: 'saee-kadam',
    name: 'Saee Kadam',
    role: 'Chair',
    team: 'core',
    email: 'saeek5112@gmail.com',
    photoKey: 'Saee_Kadam_Chair',
    linkedin: linkedin('https://www.linkedin.com/in/saee-kadam-0a0747330/'),
  },
  {
    id: 'mohd-ali-pathan',
    name: 'Mohd Ali Pathan',
    role: 'Vice Chair',
    team: 'core',
    email: 'm.alipathan2005@gmail.com',
    linkedin: linkedin('https://www.linkedin.com/in/mohd-ali-shakir-pathan-473913327'),
    photoKey: 'Mohd_Ali_Pathan_Vice_Chair',
  },
  {
    id: 'soham-gupta',
    name: 'Soham Gupta',
    role: 'Secretary',
    team: 'core',
    email: 'sohamgupta357@gmail.com',
    linkedin: linkedin('https://www.linkedin.com/in/soham-gupta-50a407349?ut'),
    photoKey: 'Soham_Gupta_Secretary',
  },
  {
    id: 'shyam-lambat',
    name: 'Shyam Lambat',
    role: 'Treasurer',
    team: 'core',
    email: 'sdlambat2006@gmail.com',
    linkedin: linkedin('www.linkedin.com/in/shyam-lambat'),
    photoKey: 'Shyam_Lambat_Treasurer',
  },

  // ── Webmaster Team ───────────────────────────────────────────────────────────
  {
    id: 'smit-gajbhiye',
    name: 'Smit Gajbhiye',
    role: 'Team Lead',
    team: 'webmaster',
    email: 'smitgajbhiye25@gmail.com',
    linkedin: linkedin('https://www.linkedin.com/in/smit-gajbhiye-9baa6a346'),
    photoKey: 'Smit_Gajbhiye_Webmaster_Lead',
  },
  {
    id: 'krunal-patil',
    name: 'Krunal Patil',
    role: 'Team Member',
    team: 'webmaster',
    email: 'krunal6214@gmail.com',
    linkedin: linkedin('www.linkedin.com/in/krunal-patil-080aa2315'),
    photoKey: 'Krunal_Patil_Webmaster_Member',
  },
  {
    id: 'ashish-pingale',
    name: 'Ashish Pingale',
    role: 'Team Member',
    team: 'webmaster',
    // email: '',
    linkedin: linkedin('www.linkedin.com/in/ashish-pingale20'),
    photoKey: 'Ashish_Pingale_Webmaster_Member',
  },

  // ── Social Media Team ────────────────────────────────────────────────────────
  {
    id: 'saif-dalwale',
    name: 'Saif Dalwale',
    role: 'Team Lead',
    team: 'social-media',
    email: 'dalwalesaif@gmail.com',
    linkedin: linkedin('https://www.linkedin.com/in/saif-dalwale-955b14244'),
    photoKey: 'Saif_Dalwale_Social_Media_Lead',
  },
  {
    id: 'anushka-kedar',
    name: 'Anushka Kedar',
    role: 'Team Member',
    team: 'social-media',
    email: 'anushkakedar2626@gmail.com',
    linkedin: linkedin('https://www.linkedin.com/in/anushka-kedar-9435b5378/'),
    photoKey: 'Anushka_Kedar_Social_Media_Member',
  },

  // ── Design Team ──────────────────────────────────────────────────────────────
  {
    id: 'sakib-shaikh',
    name: 'Sakib Shaikh',
    role: 'Team Lead',
    team: 'design',
    // Photo Uploaded: FALSE in CSV but photoKey column has value — including it
    photoKey: 'Sakib_Shaikh_Design_Lead',
  },
  {
    id: 'nisha-lende',
    name: 'Nisha Lende',
    role: 'Team Member',
    team: 'design',
    email: 'nisha.lende@dypic.in',
    linkedin: linkedin('https://www.linkedin.com/in/nisha-lende-698237334'),
    photoKey: 'Nisha_Lende_Design_Member',
  },

  // ── Photography Team ─────────────────────────────────────────────────────────
  {
    id: 'abubakar-bagwan',
    name: 'Abubakar Bagwan',
    role: 'Team Lead',
    team: 'photography',
    email: 'abubakarjabbarbagwan@gmail.com',
    linkedin: linkedin('www.linkedin.com/in/abubakar-bagwan-242148337'),
    photoKey: 'Abubakar_Bagwan_Photography_Lead',
  },
  {
    id: 'harshada-gore',
    name: 'Harshada Gore',
    role: 'Team Member',
    team: 'photography',
    email: 'harshadagore2005@gmail.com',
    linkedin: linkedin('https://www.linkedin.com/in/harshada-gore-13760237b?utm_source=share_via&utm_content=profile&utm_medium=member_android'),
    photoKey: 'Harshada_Gore_Photography_Member',

  },

  // ── Event Management Team ────────────────────────────────────────────────────
  {
    id: 'aarvee-nimbalkar',
    name: 'Aarvee Nimbalkar',
    role: 'Team Member',
    team: 'event-management',
    email: 'aarveenimbalkar5090@gmail.com',
    linkedin: linkedin('https://www.linkedin.com/in/aarvee-nimbalkar-68293132b'),
    // CSV photo file key: Aarvee_Nimbalkar_Event_Management_Member (single underscore)
    photoKey: 'Aarvee_Nimbalkar_Event_Management_Member',
  },
  {
    id: 'jiya-sharma',
    name: 'Jiya Sharma',
    role: 'Team Lead',
    team: 'event-management',
    email: 'jiiyasharma6@gmail.com',
    linkedin: linkedin('https://www.linkedin.com/in/jiya-sharma-a049bhttps://www.linkedin.com/in/jiya-sharma-a049b0280'),
    photoKey: 'Jiya_Sharma_Event_Management_Lead',
  },

  // ── Anchoring Team ───────────────────────────────────────────────────────────
  {
    id: 'aadesh-bendre',
    name: 'Aadesh Bendre',
    role: 'Team Lead',
    team: 'anchoring',
    email: 'aadeshbendre@gmail.com',
    linkedin: linkedin('https://www.linkedin.com/in/aadesh-bendre-8550a0315'),
    photoKey: 'Aadesh_Bendre_Anchoring_lead',
  },
  {
    id: 'priti-zope',
    name: 'Priti Zope',
    role: 'Team Member',
    team: 'anchoring',
    email: 'pritizope10@gmail.com',
    linkedin: linkedin('https://www.linkedin.com/in/priti-zope-427610373'),
    photoKey: 'Priti_Zope_Anchoring_Member',
  },

  // ── Newsletter & Content Team ────────────────────────────────────────────────
  {
    id: 'mrunali-jagtap',
    name: 'Mrunali Jagtap',
    role: 'Team Lead',
    team: 'newsletter',
    email: 'mrunalijagtap922@gmail.com',
    linkedin: linkedin('https://www.linkedin.com/in/mrunali-jagtap-6b5b75348'),
    photoKey: 'Mrunali_Jagtap_Newsletter_And_Content_Lead',
  },
  {
    id: 'siddhi-navale',
    name: 'Siddhi Navale',
    role: 'Team Member',
    team: 'newsletter',
    email: 'siddhinavale2418@gmail.com',
    linkedin: linkedin('https://www.linkedin.com/in/siddhi-navale-044032362/'),
    photoKey: 'Siddhi_Navale_Newsletter_And_Content_Member',
  },

  // ── Member Relations & Sponsorship Team ──────────────────────────────────────
  {
    id: 'snehal-thombare',
    name: 'Snehal Thombare',
    role: 'Team Lead',
    team: 'member-relations',
    email: 'sthombare353@gmail.com',
    linkedin: linkedin('https://www.linkedin.com/in/snehal-thombare-a0a58836a'),
    photoKey: 'Snehal_Thombare_Member_Relation_and_Sponser_Lead',
  },
  {
    id: 'rushikesh-pawar',
    name: 'Rushikesh Pawar',
    role: 'Team Member',
    team: 'member-relations',
    email: 'rushikeshpawar105420@gmail.com',
    linkedin: linkedin('https://www.linkedin.com/in/rushikesh-pawar-72271232b'),
    photoKey: 'Rushikesh_Pawar_Member_Relation_and_Sponser_Member',
  },

  // ── Research, Publication & Funding Team ────────────────────────────────────
  {
    id: 'dipali-wanvade',
    name: 'Dipali Wanvade',
    role: 'Team Member',
    team: 'research',
    // Note: CSV email field for Dipali contains Saif's email — likely a data entry
    // error. Included as-is; correct when source data is verified.
    email: 'dalwalesaif@gmail.com',
    linkedin: linkedin('https://www.linkedin.com/in/dipali-wanvade-ab73212b5'),
    photoKey: 'Dipali_Wanvade_Research_Publication_Funding_Member',
  },
  {
    id: 'durgesh-chaudhari',
    name: 'Durgesh Chaudhari',
    role: 'Team Member',
    team: 'research',
    email: 'durgeshyc3341@gmail.com',
    // linkedin: linkedin('https://www.linkedin.com/in/durgesh-chaudhari-5bba25236'),
    photoKey: 'Durgesh_Chaudhari_Research_Publication_Funding_Lead',
  },
  {
    id: 'swarali-khatale',
    name: 'Swarali Khatale',
    role: 'Team Member',
    team: 'research',
    photoKey: 'Swarali_Khatale_Research_Publication_Funding_Member',
  },
  {
    id: 'ram-gaikwad',
    name: 'Ram Gaikwad',
    role: 'Team Member',
    team: 'research',
    email: 'ramgaikwad1205@gmail.com',
    linkedin: linkedin('https://www.linkedin.com/in/ram-gaikwad-269797312'),
    photoKey: 'Ram_Gaikwad_Research_Member',
  },
  {
    id: 'pratiksha-gavhale',
    name: 'Pratiksha Gavhale',
    role: 'Team Member',
    team: 'research',
    // No data in source
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Returns all members belonging to a given team key. */
export function getMembersByTeam(teamKey: string): TeamMember[] {
  return MEMBERS.filter((m) => m.team === teamKey);
}

/** Returns up to two capitalised initials from a full name. */
export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}
