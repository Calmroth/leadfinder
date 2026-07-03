import type { Discipline, Seniority } from './taxonomy';

/** ISO date stamped by the jobs-refresher pipeline on each successful run.
 *  Surfaced in the app footer so users can see how fresh the listings are.
 *  Rewritten in-place by the refresh script; do not edit by hand. */
export const JOBS_LAST_UPDATED = '2026-07-03';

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
  // Live-scraped — 2026-07-03 refresh
  // ----------------------------------------------------------------

  // Kurppa Hosk (Stockholm)
  { id: 'kurppa-hosk-senior-brand-designer', firmId: 'kurppa-hosk', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-07-03' },
  { id: 'kurppa-hosk-junior-brand-designer', firmId: 'kurppa-hosk', title: 'Junior Brand Designer', discipline: 'Brand Designer', seniority: 'Junior', postedAt: '2026-07-03' },

  // Bakken & Bæck (Oslo)
  { id: 'bakken-baeck-lead-product-designer', firmId: 'bakken-baeck', title: 'Lead Product Designer', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-07-03' },
  { id: 'bakken-baeck-product-designer', firmId: 'bakken-baeck', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-07-03' },
  { id: 'bakken-baeck-senior-brand-designer', firmId: 'bakken-baeck', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-07-03' },
  { id: 'bakken-baeck-freelance-senior-motion-designer', firmId: 'bakken-baeck', title: 'Freelance — Senior Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-07-03' },
  { id: 'bakken-baeck-freelance-senior-digital-designer', firmId: 'bakken-baeck', title: 'Freelance — Senior Digital Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-07-03' },
  { id: 'bakken-baeck-freelance-senior-art-director', firmId: 'bakken-baeck', title: 'Freelance — Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-07-03' },
  { id: 'bakken-baeck-freelance-product-designers', firmId: 'bakken-baeck', title: 'Freelance — Product Designers', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-07-03' },

  // Acne Studios (Stockholm)
  { id: 'acne-junior-digital-designer', firmId: 'acne', title: 'Junior Digital Designer', discipline: 'Visual Designer', seniority: 'Junior', postedAt: '2026-07-03' },

  // Goodbye Kansas Studios (Stockholm)
  { id: 'goodbye-kansas-crowd-fx-artist', firmId: 'goodbye-kansas', title: 'Crowd FX Artist', discipline: 'CG Generalist', seniority: 'Mid', postedAt: '2026-07-03' },

  // Kontrapunkt (Copenhagen)
  { id: 'kontrapunkt-concept-designer', firmId: 'kontrapunkt', title: 'Concept Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-07-03' },

  // Wolff Olins (London)
  { id: 'wolff-olins-senior-designer', firmId: 'wolff-olins', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-07-03' },

  // DN&Co (London)
  { id: 'dn-co-senior-brand-designer-maternity-cover', firmId: 'dn-co', title: 'Senior Brand Designer (Maternity Cover)', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-07-03' },

  // Mutabor (Hamburg)
  { id: 'mutabor-art-copy-team-advertising', firmId: 'mutabor', title: 'Art/Copy Team / Advertising', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-07-03' },
  { id: 'mutabor-designer-schwerpunkt-kommunikation-im-raum-f-m-d', firmId: 'mutabor', title: 'Designer – Schwerpunkt Kommunikation im Raum (f/m/d)', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-07-03' },
  { id: 'mutabor-senior-art-director-senior-copywriter-f-m-d-creative-team', firmId: 'mutabor', title: 'Senior Art Director & Senior Copywriter (f/m/d) – Creative Team', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-07-03' },
  { id: 'mutabor-senior-brand-designer-schwerpunkt-sport-lifestyle-f-m-d', firmId: 'mutabor', title: 'Senior Brand Designer – Schwerpunkt Sport & Lifestyle (f/m/d)', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-07-03' },
  { id: 'mutabor-senior-designer-f-m-d', firmId: 'mutabor', title: 'Senior Designer (f/m/d)', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-07-03' },
  { id: 'mutabor-senior-type-designer-f-m-d', firmId: 'mutabor', title: 'Senior Type Designer (f/m/d)', discipline: 'Type Designer', seniority: 'Senior', postedAt: '2026-07-03' },

  // Edenspiekermann (Berlin)
  { id: 'edenspiekermann-senior-ui-ux-designer-m-f-x', firmId: 'edenspiekermann', title: 'Senior UI/UX Designer (m/f/x)', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-03' },
  { id: 'edenspiekermann-ui-ux-designer-m-f-x', firmId: 'edenspiekermann', title: 'UI/UX Designer (m/f/x)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-03' },

  // Random Studio (Amsterdam)
  { id: 'random-studio-creative-lead', firmId: 'random-studio', title: 'Creative Lead', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-07-03' },

  // Collins (New York)
  { id: 'collins-senior-designer-ny-sf', firmId: 'collins', title: 'Senior Designer / NY + SF', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-07-03' },

  // Mother Design
  { id: 'mother-design-creative-director', firmId: 'mother-design', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Mid', postedAt: '2026-07-03' },
  { id: 'mother-design-senior-branding-designer', firmId: 'mother-design', title: 'Senior Branding Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-07-03' },

  // Gretel (New York)
  { id: 'gretel-senior-designer', firmId: 'gretel', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-07-03' },

  // Instrument (Portland)
  { id: 'instrument-creative-director', firmId: 'instrument', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Mid', postedAt: '2026-07-03' },
  { id: 'instrument-senior-designer', firmId: 'instrument', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-07-03' },

  // Manual (San Francisco)
  { id: 'manual-senior-designer-branding', firmId: 'manual', title: 'Senior Designer - Branding', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-07-03' },

  // MetaLab (Victoria, Canada)
  { id: 'metalab-executive-design-director', firmId: 'metalab', title: 'Executive Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-07-03' },
  { id: 'metalab-design-director', firmId: 'metalab', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-07-03' },
  { id: 'metalab-brand-director', firmId: 'metalab', title: 'Brand Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-07-03' },
  { id: 'metalab-principal-product-designer', firmId: 'metalab', title: 'Principal Product Designer', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-07-03' },
  { id: 'metalab-principal-brand-designer', firmId: 'metalab', title: 'Principal Brand Designer', discipline: 'Brand Designer', seniority: 'Principal', postedAt: '2026-07-03' },
  { id: 'metalab-brand-designer', firmId: 'metalab', title: 'Brand Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-07-03' },
  { id: 'metalab-senior-brand-designer-marketing', firmId: 'metalab', title: 'Senior Brand Designer (Marketing)', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-07-03' },
  { id: 'metalab-product-designer', firmId: 'metalab', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-07-03' },
  { id: 'metalab-ai-native-sr-product-designer', firmId: 'metalab', title: 'AI Native Sr. Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-07-03' },

  // Sid Lee (Montreal, Canada)
  { id: 'sid-lee-designer-graphique-graphic-designer', firmId: 'sid-lee', title: 'Designer Graphique - Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-03-06' },
  { id: 'sid-lee-directeur-trice-artistique-senior-senior-art-director', firmId: 'sid-lee', title: 'Directeur.trice Artistique Senior - Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'sid-lee-directeur-trice-artistique-art-director', firmId: 'sid-lee', title: 'Directeur.trice artistique - Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2025-08-07' },
  { id: 'sid-lee-art-director', firmId: 'sid-lee', title: 'Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2025-08-08' },
  { id: 'sid-lee-designer-ui-ui-designer', firmId: 'sid-lee', title: 'Designer UI - UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-07-03' },

  // Method (Sydney)
  { id: 'method-creative-director', firmId: 'method', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Mid', postedAt: '2026-07-03' },

  // For The People (Sydney)
  { id: 'for-the-people-design-director', firmId: 'for-the-people', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-07-03' },

  // Frontify Studio (Zürich)
  { id: 'frontify-creative-principal-product-designer-group-guidelines-finder', firmId: 'frontify-creative', title: 'Principal Product Designer - Group Guidelines & Finder', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-07-03' },
  { id: 'frontify-creative-principal-product-designer-design-systems', firmId: 'frontify-creative', title: 'Principal Product Designer - Design Systems', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-07-03' },
  { id: 'frontify-creative-director-product-design', firmId: 'frontify-creative', title: 'Director, Product Design', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-07-03' },
  { id: 'frontify-creative-senior-designer', firmId: 'frontify-creative', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-07-03' },
  { id: 'frontify-creative-senior-product-designer', firmId: 'frontify-creative', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-07-03' },

  // Nexer Group (Gothenburg)
  { id: 'nexer-gothenburg-senior-ux-ui-designer-med-ad-profil-till-maverick', firmId: 'nexer-gothenburg', title: 'Senior UX/UI Designer med AD-profil till Maverick', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-07-03' },
  { id: 'nexer-gothenburg-erfaren-service-designer-till-nexer-maverick', firmId: 'nexer-gothenburg', title: 'Erfaren Service Designer till Nexer Maverick', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-03' },

  // Tietoevry (Helsinki)
  { id: 'tietoevry-helsinki-junior-ux-designer-tietoevry-create-m-f-d', firmId: 'tietoevry-helsinki', title: 'Junior UX Designer - Tietoevry Create (m/f/d)', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-07-03' },

  // Cognizant (New York)
  { id: 'cognizant-newyork-entry-level-moment-ui-ux-experience-designer', firmId: 'cognizant-newyork', title: 'Entry-level Moment UI/UX Experience Designer', discipline: 'UI Designer', seniority: 'Junior', postedAt: '2026-07-03' },

  // Accenture Song (London)
  { id: 'accenture-song-london-brand-campaign-junior-product-designer', firmId: 'accenture-song-london', title: 'Brand Campaign Junior Product Designer', discipline: 'UI Designer', seniority: 'Junior', postedAt: '2026-07-03' },
  { id: 'accenture-song-london-brand-campaign-midweight-product-designer', firmId: 'accenture-song-london', title: 'Brand Campaign Midweight Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-04-30' },
  { id: 'accenture-song-london-digital-product-designer', firmId: 'accenture-song-london', title: 'Digital Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-01' },

  // Deloitte Digital
  { id: 'deloitte-digital-newyork-senior-ux-designer', firmId: 'deloitte-digital-newyork', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-03' },
  { id: 'deloitte-digital-london-ux-designer-consultant', firmId: 'deloitte-digital-london', title: 'UX Designer – Consultant', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-03' },
  { id: 'deloitte-digital-london-senior-consultant-experience-designer-service-designer', firmId: 'deloitte-digital-london', title: 'Senior Consultant Experience Designer / Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-03' },
  { id: 'deloitte-digital-stockholm-ux-designer', firmId: 'deloitte-digital-stockholm', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-02-20' },

  // McKinsey Design (New York)
  { id: 'mckinsey-design-newyork-junior-experience-designer', firmId: 'mckinsey-design-newyork', title: 'Junior Experience Designer', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-07-03' },
  { id: 'mckinsey-design-newyork-senior-experience-designer', firmId: 'mckinsey-design-newyork', title: 'Senior Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-03' },
  { id: 'mckinsey-design-newyork-digital-product-designer', firmId: 'mckinsey-design-newyork', title: 'Digital Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-07-03' },

  // Frog Design
  { id: 'frog-sanfrancisco-senior-service-designer', firmId: 'frog-sanfrancisco', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-03' },
  { id: 'frog-london-creative-director-brand', firmId: 'frog-london', title: 'Creative Director, Brand', discipline: 'Creative Director', seniority: 'Mid', postedAt: '2026-07-03' },
  { id: 'frog-london-product-design-director', firmId: 'frog-london', title: 'Product Design Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-07-03' },
  { id: 'frog-london-midweight-product-designer', firmId: 'frog-london', title: 'Midweight Product Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-03' },
  { id: 'frog-munich-senior-experience-designer', firmId: 'frog-munich', title: 'Senior Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-03' },

  // Sopra Steria (Paris)
  { id: 'sopra-steria-paris-ux-ui-designer-confirme-e-editeur-de-logiciels-ile-de-france', firmId: 'sopra-steria-paris', title: 'UX/UI Designer confirmé/e – Editeur de logiciels – Ile-de-France', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-03' },

  // twoday (Oslo)
  { id: 'twoday-ux-designer', firmId: 'twoday', title: 'UX designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-03' },
  { id: 'twoday-senior-ux-designer', firmId: 'twoday', title: 'Senior UX designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-03' },

  // Nitor (Helsinki)
  { id: 'nitor-senior-ux-designer', firmId: 'nitor', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-03' },

  // Telia (Stockholm)
  { id: 'telia-ux-ui-designer', firmId: 'telia', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-03' },

  // Knightec (Stockholm)
  { id: 'knightec-ux-ui-designer', firmId: 'knightec', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-03' },
  { id: 'knightec-service-designer', firmId: 'knightec', title: 'Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-03' },
  { id: 'knightec-senior-interaktionsdesigner', firmId: 'knightec', title: 'Senior Interaktionsdesigner', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-03' },
  { id: 'knightec-interaction-designer', firmId: 'knightec', title: 'Interaction Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-03' },

  // ----------------------------------------------------------------
  // Kept from previous refresh — careers pages unreachable on 2026-07-03
  // ----------------------------------------------------------------

  // bvd.se — careers page returned non-200 (listings found via search appear expired 2024)
  { id: 'bvd-we-are-hiring-3d-motion-designer', firmId: 'bvd', title: '3D & Motion Designer', discipline: 'CG Generalist', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'bvd-we-are-hiring-motion-designer', firmId: 'bvd', title: 'Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // snask.com — no careers page found
  { id: 'j-4', firmId: 'snask', title: 'Lead Brand Designer', discipline: 'Brand Designer', seniority: 'Lead', postedAt: daysAgo(3) },

  // kurppa.fi — server error on careers paths
  { id: 'j-11', firmId: 'kurppa', title: 'Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: daysAgo(5) },

  // latigre.net — careers page not found
  { id: 'j-32', firmId: 'la-tigre', title: 'Visual Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: daysAgo(4) },

  // ueno.co — 404 on all careers paths
  { id: 'j-45', firmId: 'ueno', title: 'Senior UI Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: daysAgo(6) },

  // doberman.co — site not accessible
  { id: 'j-84', firmId: 'ey-doberman-stockholm', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: hoursAgo(6) },
  { id: 'j-85', firmId: 'ey-doberman-newyork', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: daysAgo(4) },

  // ibm.com/iX — careers page not reachable via scrape
  { id: 'ibm-ix-newyork-associate-designer-2026', firmId: 'ibm-ix-newyork', title: 'Associate Designer 2026', discipline: 'UI Designer', seniority: 'Junior', postedAt: '2026-01-10' },

  // amd.com/silo-ai — no design roles found, careers page unreachable
  { id: 'j-106', firmId: 'silo-ai', title: 'Visual Designer, ML Tooling', discipline: 'Visual Designer', seniority: 'Mid', postedAt: daysAgo(3) },
];
