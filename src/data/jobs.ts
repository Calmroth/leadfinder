import type { Discipline, Seniority } from './taxonomy';

/** ISO date stamped by the jobs-refresher pipeline on each successful run.
 *  Surfaced in the app footer so users can see how fresh the listings are.
 *  Rewritten in-place by the refresh script; do not edit by hand. */
export const JOBS_LAST_UPDATED = '2026-07-04';

export type Job = {
  id: string;
  firmId: string;
  title: string;
  discipline: Discipline;
  seniority: Seniority;
  postedAt: string; // ISO date
  agentFound?: boolean; // surfaced by a background agent this session
};

const today = new Date();
const daysAgo = (n: number) => {
  const d = new Date(today);
  d.setDate(d.getDate() - n);
  return d.toISOString();
};
const hoursAgo = (n: number) => {
  const d = new Date(today);
  d.setHours(d.getHours() - n);
  return d.toISOString();
};

export const JOBS: Job[] = [
  // ----------------------------------------------------------------
  // Live-scraped — 2026-07-04 refresh
  // ----------------------------------------------------------------

  // Kurppa Hosk (Stockholm)
  { id: 'kurppa-hosk-senior-brand-designer', firmId: 'kurppa-hosk', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-09' },

  // Bakken & Baeck (Oslo)
  { id: 'bakken-baeck-lead-product-designer', firmId: 'bakken-baeck', title: 'Lead Product Designer', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-06-09' },
  { id: 'bakken-baeck-product-designer', firmId: 'bakken-baeck', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'bakken-baeck-senior-brand-designer', firmId: 'bakken-baeck', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-04' },

  // Mutabor (Hamburg) — roles changed since 2026-06-09
  { id: 'mutabor-senior-art-director-senior-copywriter-f-m-d-creative-team', firmId: 'mutabor', title: 'Senior Art Director & Senior Copywriter (f/m/d) – Creative Team', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-07-04' },
  { id: 'mutabor-senior-brand-designer-schwerpunkt-sport-lifestyle-f-m-d', firmId: 'mutabor', title: 'Senior Brand Designer – Schwerpunkt Sport & Lifestyle (f/m/d)', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-07-04' },
  { id: 'mutabor-senior-designer-f-m-d', firmId: 'mutabor', title: 'Senior Designer (f/m/d)', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-07-04' },
  { id: 'mutabor-senior-type-designer-f-m-d', firmId: 'mutabor', title: 'Senior Type Designer (f/m/d)', discipline: 'Type Designer', seniority: 'Senior', postedAt: '2026-07-04' },

  // Edenspiekermann (Berlin) — pared from 8 to 2 active roles
  { id: 'edenspiekermann-senior-ui-ux-designer-m-f-x', firmId: 'edenspiekermann', title: 'Senior UI/UX Designer (m/f/x)', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'edenspiekermann-ui-ux-designer-m-f-x', firmId: 'edenspiekermann', title: 'UI/UX Designer (m/f/x)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-04' },

  // Random Studio (Amsterdam)
  { id: 'random-studio-medior-graphic-designer', firmId: 'random-studio', title: 'Medior Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Pentagram (London/NY) — new listing
  { id: 'pentagram-design-intern', firmId: 'pentagram', title: 'Design Intern', discipline: 'Brand Designer', seniority: 'Junior', postedAt: '2026-07-04' },

  // DN&Co (London) — new listing
  { id: 'dn-co-senior-brand-designer-maternity-cover', firmId: 'dn-co', title: 'Senior Brand Designer (Maternity Cover)', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-07-04' },

  // Collins (New York) — 3 new listings replacing previous entry
  { id: 'collins-senior-brand-designer', firmId: 'collins', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-04' },
  { id: 'collins-senior-motion-designer', firmId: 'collins', title: 'Senior Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-06-04' },
  { id: 'collins-design-director', firmId: 'collins', title: 'Design Director', discipline: 'Art Director', seniority: 'Head of', postedAt: '2026-06-04' },

  // Gretel (New York)
  { id: 'gretel-senior-designer-231110', firmId: 'gretel', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-09' },

  // Instrument (Portland) — consolidated to one active role
  { id: 'instrument-design-director-product-design', firmId: 'instrument', title: 'Design Director, Product Design', discipline: 'Art Director', seniority: 'Head of', postedAt: '2026-07-04' },

  // MetaLab (Victoria, Canada) — updated listings
  { id: 'metalab-executive-design-director-brand-product', firmId: 'metalab', title: 'Executive Design Director (Brand & Product)', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-09' },
  { id: 'metalab-brand-director', firmId: 'metalab', title: 'Brand Director', discipline: 'Brand Designer', seniority: 'Head of', postedAt: '2026-06-09' },
  { id: 'metalab-design-director', firmId: 'metalab', title: 'Design Director', discipline: 'Art Director', seniority: 'Head of', postedAt: '2026-06-09' },
  { id: 'metalab-design-lead', firmId: 'metalab', title: 'Design Lead', discipline: 'Art Director', seniority: 'Lead', postedAt: '2026-06-09' },
  { id: 'metalab-ai-native-sr-product-designer', firmId: 'metalab', title: 'AI Native Sr. Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-07-04' },

  // Sid Lee (Montreal, Canada) — 4 active roles (down from 10)
  { id: 'sid-lee-graphic-designer', firmId: 'sid-lee', title: 'Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-03' },
  { id: 'sid-lee-senior-art-director', firmId: 'sid-lee', title: 'Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-04-27' },
  { id: 'sid-lee-art-director', firmId: 'sid-lee', title: 'Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-07-04' },
  { id: 'sid-lee-creative-director-ny', firmId: 'sid-lee', title: 'Creative Director, NY', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-09' },

  // For The People (Sydney)
  { id: 'for-the-people-design-director', firmId: 'for-the-people', title: 'Design Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-09' },

  // ACNE Studios (Stockholm) — new listing
  { id: 'acne-art-director-parental-leave-cover', firmId: 'acne', title: 'Art Director (Parental Leave Cover)', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-27' },

  // Goodbye Kansas Studios (Stockholm/London) — new listings
  { id: 'goodbye-kansas-realtime-artist-general-application', firmId: 'goodbye-kansas', title: 'Realtime Artist - General Application', discipline: '3D Artist', seniority: 'Mid', postedAt: '2026-07-04' },
  { id: 'goodbye-kansas-crowd-fx-artist', firmId: 'goodbye-kansas', title: 'Crowd FX Artist', discipline: 'CG Generalist', seniority: 'Mid', postedAt: '2026-07-04' },

  // Kurppa Studio (Helsinki) — new listing
  { id: 'kurppa-senior-brand-designer', firmId: 'kurppa', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-07-04' },

  // Frontify Studio (Zurich) — new listing
  { id: 'frontify-creative-principal-product-designer-group-guidelines-finder', firmId: 'frontify-creative', title: 'Principal Product Designer – Group Guidelines & Finder', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-07-04' },

  // AFRY (Sweden) — Stockholm: 0 roles; Gothenburg unchanged
  { id: 'afry-gothenburg-experienced-visualization-and-graphical-designer-lead', firmId: 'afry-gothenburg', title: 'Experienced Visualization and Graphical Designer Lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-05-22' },

  // Nexer Group (Gothenburg) — new listing
  { id: 'nexer-gothenburg-senior-ux-ui-designer-med-ad-profil', firmId: 'nexer-gothenburg', title: 'Senior UX/UI Designer med AD-profil', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-26' },

  // Tietoevry (Stockholm)
  { id: 'tietoevry-stockholm-ux-ui-designer-tieto-banktech-m-f-d', firmId: 'tietoevry-stockholm', title: 'UX/UI Designer - Tieto Banktech (m/f/d)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-03-06' },

  // Cognizant (New York) — new listing; London: 0 roles
  { id: 'cognizant-newyork-digital-product-designer', firmId: 'cognizant-newyork', title: 'Digital Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-08' },

  // Accenture Song (London) — 2 new listings
  { id: 'accenture-song-london-brand-campaign-junior-product-designer', firmId: 'accenture-song-london', title: 'Brand Campaign Junior Product Designer', discipline: 'UI Designer', seniority: 'Junior', postedAt: '2026-05-19' },
  { id: 'accenture-song-london-brand-campaign-midweight-product-designer', firmId: 'accenture-song-london', title: 'Brand Campaign Midweight Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-04-30' },

  // Accenture Song (Dublin)
  { id: 'accenture-song-dublin-design-system-specialist-ux-ui', firmId: 'accenture-song-dublin', title: 'Design System Specialist – UX/UI', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Deloitte Digital (New York)
  { id: 'deloitte-digital-newyork-senior-ux-designer-nyc', firmId: 'deloitte-digital-newyork', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },

  // Deloitte Digital (London) — updated listings
  { id: 'deloitte-digital-london-deloitte-digital-ux-designer-consultant', firmId: 'deloitte-digital-london', title: 'Deloitte Digital UX Designer – Consultant', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'deloitte-digital-london-consultant-consulting-ux-designer', firmId: 'deloitte-digital-london', title: 'Consultant Consulting UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-04' },
  { id: 'deloitte-digital-london-senior-consultant-experience-designer-service-designer-defence-security', firmId: 'deloitte-digital-london', title: 'Senior Consultant Experience Designer/Service Designer – Defence and Security', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-04' },

  // Deloitte Digital (Stockholm)
  { id: 'deloitte-digital-stockholm-ux-designer-to-deloitte-digital', firmId: 'deloitte-digital-stockholm', title: 'UX Designer to Deloitte Digital', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-02-20' },

  // McKinsey Design (New York) — 2 listings (1 new)
  { id: 'mckinsey-design-newyork-senior-experience-designer-mckinsey-digital', firmId: 'mckinsey-design-newyork', title: 'Senior Experience Designer – McKinsey Digital', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-04' },
  { id: 'mckinsey-design-newyork-designer-mckinsey-design', firmId: 'mckinsey-design-newyork', title: 'Designer – McKinsey Design', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-04' },

  // Designit (London) — 2 new listings; Copenhagen and Munich: 0 roles
  { id: 'designit-london-senior-business-designer', firmId: 'designit-london', title: 'Senior Business Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-13' },
  { id: 'designit-london-senior-service-designer', firmId: 'designit-london', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-13' },

  // Frog (San Francisco)
  { id: 'frog-sanfrancisco-senior-service-designer', firmId: 'frog-sanfrancisco', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'frog-sanfrancisco-sr-design-technologist', firmId: 'frog-sanfrancisco', title: 'Sr. Design Technologist', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },

  // Frog (London)
  { id: 'frog-london-creative-director-brand', firmId: 'frog-london', title: 'Creative Director, Brand', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'frog-london-product-design-director', firmId: 'frog-london', title: 'Product Design Director', discipline: 'Art Director', seniority: 'Head of', postedAt: '2026-06-09' },
  { id: 'frog-london-midweight-product-designer', firmId: 'frog-london', title: 'Midweight Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Frog (Munich)
  { id: 'frog-munich-senior-experience-designer', firmId: 'frog-munich', title: 'Senior Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },

  // Sopra Steria (Paris) — updated listing
  { id: 'sopra-steria-paris-ux-ui-designer-experimente-e', firmId: 'sopra-steria-paris', title: 'UX/UI Designer expérimenté(e)', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-04' },

  // Consid (Jonkoping) — new listing
  { id: 'consid-senior-ux-writer-content-designer', firmId: 'consid', title: 'Senior UX Writer / Content Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-04' },

  // Vincit (Tampere) — new listing
  { id: 'vincit-senior-ui-ux-designer', firmId: 'vincit', title: 'Senior UI/UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-04' },

  // Nitor (Helsinki) — new listings
  { id: 'nitor-senior-ux-designer', firmId: 'nitor', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-04' },
  { id: 'nitor-senior-digital-designer', firmId: 'nitor', title: 'Senior Digital Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-07-04' },

  // Telia (Stockholm) — new listings
  { id: 'telia-ux-ui-designer', firmId: 'telia', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-04' },
  { id: 'telia-ux-designer', firmId: 'telia', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-04' },
  { id: 'telia-senior-ux-designer', firmId: 'telia', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-04' },
  { id: 'telia-ux-ui-designer-vilnius', firmId: 'telia', title: 'UX/UI Designer (Vilnius)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-04' },

  // Knightec (Stockholm) — new listings
  { id: 'knightec-service-designer', firmId: 'knightec', title: 'Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-04' },
  { id: 'knightec-senior-interaction-designer', firmId: 'knightec', title: 'Senior Interaction Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-04' },
  { id: 'knightec-ux-ui-designer', firmId: 'knightec', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-04' },

  // Fujitsu (Tokyo) — new listings
  { id: 'fujitsu-tokyo-visual-designer', firmId: 'fujitsu-tokyo', title: 'Visual Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-07-04' },
  { id: 'fujitsu-tokyo-product-designer', firmId: 'fujitsu-tokyo', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-07-04' },

  // tretton37 (Lund) — new listing
  { id: 'tretton37-ux-designer', firmId: 'tretton37', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-04' },

  // ----------------------------------------------------------------
  // Kept from previous refresh — careers pages unreachable on 2026-07-04
  // ----------------------------------------------------------------

  // charactersf.com — HTTP 500 on all attempts (acquired by Dentsu)
  { id: 'j-40', firmId: 'character-sf', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: daysAgo(4) },

  // twoday.com — careers page 403 blocked
  { id: 'j-93', firmId: 'twoday', title: 'Lead Visual Designer', discipline: 'Visual Designer', seniority: 'Lead', postedAt: daysAgo(1) },

  // amd.com/silo-ai — 403 on all attempts
  { id: 'j-106', firmId: 'silo-ai', title: 'Visual Designer, ML Tooling', discipline: 'Visual Designer', seniority: 'Mid', postedAt: daysAgo(3) },

  // itm8.com — careers page 403 blocked
  { id: 'j-107', firmId: 'itm8', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: daysAgo(6) },
];
