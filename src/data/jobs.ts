import type { Discipline, Seniority } from './taxonomy';

/** ISO date stamped by the jobs-refresher pipeline on each successful run.
 *  Surfaced in the app footer so users can see how fresh the listings are.
 *  Rewritten in-place by the refresh script; do not edit by hand. */
export const JOBS_LAST_UPDATED = '2026-06-22';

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

void daysAgo;
void hoursAgo;

export const JOBS: Job[] = [
  // ----------------------------------------------------------------
  // Live-scraped — 2026-06-22 refresh
  // ----------------------------------------------------------------

  // BVD (Stockholm)
  { id: 'bvd-we-are-hiring-motion-designer', firmId: 'bvd', title: 'Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-22' },

  // Goodbye Kansas Studios (Stockholm)
  { id: 'goodbye-kansas-senior-character-creature-artist', firmId: 'goodbye-kansas', title: 'Senior Character & Creature Artist', discipline: 'CG Generalist', seniority: 'Senior', postedAt: '2026-06-22' },
  { id: 'goodbye-kansas-senior-build-artist', firmId: 'goodbye-kansas', title: 'Senior Build Artist', discipline: 'CG Generalist', seniority: 'Senior', postedAt: '2026-06-22' },

  // Bakken & Bæck (Oslo)
  { id: 'bakken-baeck-lead-product-designer', firmId: 'bakken-baeck', title: 'Lead Product Designer', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-06-22' },
  { id: 'bakken-baeck-product-designer', firmId: 'bakken-baeck', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-22' },
  { id: 'bakken-baeck-senior-brand-designer', firmId: 'bakken-baeck', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-22' },
  { id: 'bakken-baeck-freelance-senior-motion-designer', firmId: 'bakken-baeck', title: 'Freelance Senior Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-06-22' },
  { id: 'bakken-baeck-freelance-senior-art-director', firmId: 'bakken-baeck', title: 'Freelance Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-22' },
  { id: 'bakken-baeck-freelance-senior-digital-designer', firmId: 'bakken-baeck', title: 'Freelance Senior Digital Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-22' },

  // Wolff Olins (London)
  { id: 'wolff-olins-associate-creative-director', firmId: 'wolff-olins', title: 'Associate Creative Director', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-22' },
  { id: 'wolff-olins-ny-design-director', firmId: 'wolff-olins', title: '(NY) Design Director', discipline: 'Art Director', seniority: 'Lead', postedAt: '2026-06-22' },
  { id: 'wolff-olins-ny-creative-director', firmId: 'wolff-olins', title: '(NY) Creative Director', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-06-22' },
  { id: 'wolff-olins-senior-designer', firmId: 'wolff-olins', title: 'Senior Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-22' },
  { id: 'wolff-olins-senior-motion-designer', firmId: 'wolff-olins', title: 'Senior Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-06-22' },

  // DN&Co (London)
  { id: 'dn-co-senior-brand-and-motion-designer', firmId: 'dn-co', title: 'Senior Brand and Motion Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-22' },
  { id: 'dn-co-design-director', firmId: 'dn-co', title: 'Design Director', discipline: 'Art Director', seniority: 'Lead', postedAt: '2026-06-22' },

  // Moving Brands (London)
  { id: 'moving-brands-designer', firmId: 'moving-brands', title: 'Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-06-22' },
  { id: 'moving-brands-designer-for-labs', firmId: 'moving-brands', title: 'Designer for Labs', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-22' },
  { id: 'moving-brands-ux-designer', firmId: 'moving-brands', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-22' },
  { id: 'moving-brands-freelance-motion-designer', firmId: 'moving-brands', title: 'Freelance Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-06-22' },

  // The Mill (London)
  { id: 'the-mill-designer-animator', firmId: 'the-mill', title: 'Designer/Animator', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-22' },
  { id: 'the-mill-art-director', firmId: 'the-mill', title: 'Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-22' },
  { id: 'the-mill-motion-designer', firmId: 'the-mill', title: 'Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-22' },
  { id: 'the-mill-junior-cg-artist', firmId: 'the-mill', title: 'Junior CG Artist', discipline: 'CG Generalist', seniority: 'Junior', postedAt: '2026-06-22' },

  // MPC (London)
  { id: 'mpc-lead-vfx-concept-artist', firmId: 'mpc', title: 'Lead VFX Concept Artist', discipline: 'Concept Artist', seniority: 'Lead', postedAt: '2026-06-22' },

  // Mutabor (Hamburg)
  { id: 'mutabor-art-director-interior-design-retail-design-f-m-d', firmId: 'mutabor', title: 'Art Director Interior Design / Retail Design (f/m/d)', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-22' },
  { id: 'mutabor-art-director-corporate-identity-f-m-d', firmId: 'mutabor', title: 'Art Director - Corporate Identity (f/m/d)', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-22' },
  { id: 'mutabor-art-director-design-f-m-d', firmId: 'mutabor', title: 'Art Director Design (f/m/d)', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-22' },
  { id: 'mutabor-junior-art-director-digital-f-m-d', firmId: 'mutabor', title: 'Junior Art Director Digital (f/m/d)', discipline: 'Art Director', seniority: 'Junior', postedAt: '2026-06-22' },
  { id: 'mutabor-creative-director-brand-experience', firmId: 'mutabor', title: 'Creative Director Brand Experience (f/m/d)', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-06-22' },

  // Edenspiekermann (Berlin)
  { id: 'edenspiekermann-design-director-all-genders', firmId: 'edenspiekermann', title: 'Design Director (all genders)', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-22' },
  { id: 'edenspiekermann-senior-ui-ux-designer-m-f-x', firmId: 'edenspiekermann', title: 'Senior UI/UX Designer (m/f/x)', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-22' },
  { id: 'edenspiekermann-senior-interaction-designer', firmId: 'edenspiekermann', title: 'Senior Interaction Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-22' },
  { id: 'edenspiekermann-senior-designer-m-f-d', firmId: 'edenspiekermann', title: 'Senior Designer (m/f/d)', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-22' },
  { id: 'edenspiekermann-ui-ux-designer-m-f-x-berlin', firmId: 'edenspiekermann', title: 'UI/UX Designer (m/f/x) - Berlin', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-22' },
  { id: 'edenspiekermann-ui-ux-designer-m-f-x-leipzig', firmId: 'edenspiekermann', title: 'UI/UX Designer (m/f/x) - Leipzig', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-22' },

  // Random Studio (Amsterdam)
  { id: 'random-studio-medior-graphic-designer', firmId: 'random-studio', title: 'Medior Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-22' },
  { id: 'random-studio-senior-spatial-designer', firmId: 'random-studio', title: 'Senior Spatial Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-22' },
  { id: 'random-studio-medior-interior-architect-designer', firmId: 'random-studio', title: 'Medior Interior Architect Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-22' },

  // Collins (New York)
  { id: 'collins-senior-designer-ny-sf', firmId: 'collins', title: 'Senior Designer / NY + SF', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-22' },

  // Mother Design
  { id: 'mother-design-creative-director', firmId: 'mother-design', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-22' },
  { id: 'mother-design-senior-branding-designer-london', firmId: 'mother-design', title: 'Senior Branding Designer - London', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-22' },
  { id: 'mother-design-mw-designer', firmId: 'mother-design', title: 'MW Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-06-22' },

  // Gretel (New York)
  { id: 'gretel-senior-designer-231110', firmId: 'gretel', title: 'Senior Designer (231110)', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-22' },
  { id: 'gretel-mid-level-designer-230830', firmId: 'gretel', title: 'Mid Level Designer (230830)', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-22' },

  // Instrument (Portland)
  { id: 'instrument-creative-director', firmId: 'instrument', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-22' },
  { id: 'instrument-associate-creative-director', firmId: 'instrument', title: 'Associate Creative Director', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-06-22' },
  { id: 'instrument-associate-design-director-contract', firmId: 'instrument', title: 'Associate Design Director (Contract)', discipline: 'Art Director', seniority: 'Lead', postedAt: '2026-06-22' },
  { id: 'instrument-design-director-freelance', firmId: 'instrument', title: 'Design Director (Freelance)', discipline: 'Art Director', seniority: 'Lead', postedAt: '2026-06-22' },
  { id: 'instrument-brand-visual-designer-join-our-freelance-roster', firmId: 'instrument', title: 'Brand/Visual Designer (Join Our Freelance Roster)', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-22' },

  // MetaLab (Victoria, Canada)
  { id: 'metalab-executive-design-director-brand-product', firmId: 'metalab', title: 'Executive Design Director (Brand & Product)', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-22' },
  { id: 'metalab-design-lead', firmId: 'metalab', title: 'Design Lead', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-06-22' },
  { id: 'metalab-principal-product-designer', firmId: 'metalab', title: 'Principal Product Designer', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-06-22' },
  { id: 'metalab-brand-director', firmId: 'metalab', title: 'Brand Director', discipline: 'Brand Designer', seniority: 'Head of', postedAt: '2026-06-22' },
  { id: 'metalab-design-director', firmId: 'metalab', title: 'Design Director', discipline: 'Art Director', seniority: 'Lead', postedAt: '2026-06-22' },
  { id: 'metalab-senior-product-designer', firmId: 'metalab', title: 'Senior Product Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-22' },
  { id: 'metalab-ai-native-product-designer', firmId: 'metalab', title: 'AI Native Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-22' },
  { id: 'metalab-principal-brand-designer', firmId: 'metalab', title: 'Principal Brand Designer', discipline: 'Brand Designer', seniority: 'Principal', postedAt: '2026-06-22' },
  { id: 'metalab-senior-brand-designer-marketing', firmId: 'metalab', title: 'Senior Brand Designer (Marketing)', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-22' },
  { id: 'metalab-brand-designer', firmId: 'metalab', title: 'Brand Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-06-22' },

  // Sid Lee (Montreal, Canada)
  { id: 'sid-lee-creative-director-ny', firmId: 'sid-lee', title: 'Creative Director, NY', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-22' },
  { id: 'sid-lee-design-director-global-task-force', firmId: 'sid-lee', title: 'Design Director - Global Task Force', discipline: 'Art Director', seniority: 'Lead', postedAt: '2026-06-22' },
  { id: 'sid-lee-directeur-trice-artistique-senior-senior-art-director', firmId: 'sid-lee', title: 'Directeur.trice Artistique Senior - Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-22' },
  { id: 'sid-lee-directeur-trice-artistique-art-director-montreal', firmId: 'sid-lee', title: 'Directeur.trice Artistique - Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-22' },
  { id: 'sid-lee-art-director-toronto', firmId: 'sid-lee', title: 'Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-22' },
  { id: 'sid-lee-designer-ui-ui-designer', firmId: 'sid-lee', title: 'Designer UI - UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-22' },
  { id: 'sid-lee-ux-designer', firmId: 'sid-lee', title: 'Designer UX', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-22' },

  // Method (Sydney)
  { id: 'method-associate-director-product-design', firmId: 'method', title: 'Associate Director, Product Design', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-22' },

  // For The People (Sydney)
  { id: 'for-the-people-design-director', firmId: 'for-the-people', title: 'Design Director', discipline: 'Brand Designer', seniority: 'Lead', postedAt: '2026-06-22' },

  // AFRY (Sweden) — afry.com returns HTTP 403; roles confirmed via third-party aggregators
  { id: 'afry-stockholm-ux-ui-designer', firmId: 'afry-stockholm', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-22' },
  { id: 'afry-gothenburg-experienced-visualization-and-graphical-designer-lead', firmId: 'afry-gothenburg', title: 'Experienced Visualization and Graphical Designer Lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-06-22' },
  { id: 'afry-gothenburg-ux-ui-designer', firmId: 'afry-gothenburg', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-22' },

  // Nexer Group (Gothenburg)
  { id: 'nexer-gothenburg-erfaren-service-designer-till-nexer-maverick', firmId: 'nexer-gothenburg', title: 'Erfaren Service Designer till Nexer Maverick', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-04-07' },

  // Knowit (Oslo) — knowit.eu returns HTTP 403; roles confirmed via knowit.no and third-party sources
  { id: 'knowit-oslo-senior-ux-designere-til-innovative-og-samfunnsnyttige-losninger', firmId: 'knowit-oslo', title: 'Senior UX-Designere til innovative og samfunnsnyttige losninger', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-22' },
  { id: 'knowit-oslo-engasjerte-ux-designere-til-givende-og-samfunnsnyttige-innovasjonsprosjekter', firmId: 'knowit-oslo', title: 'Engasjerte UX-designere til givende og samfunnsnyttige innovasjonsprosjekter', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-22' },
  { id: 'knowit-oslo-senior-tjenestedesigner', firmId: 'knowit-oslo', title: 'Senior Tjenestedesigner', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-22' },

  // Tietoevry
  { id: 'tietoevry-helsinki-junior-ux-designer-tietoevry-create-m-f-d', firmId: 'tietoevry-helsinki', title: 'Junior UX Designer - Tietoevry Create (m/f/d)', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-06-22' },
  { id: 'tietoevry-stockholm-ux-ui-designer-tieto-banktech-m-f-d', firmId: 'tietoevry-stockholm', title: 'UX/UI Designer - Tieto Banktech (m/f/d)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-22' },

  // Visma (Oslo) — visma.com returns HTTP 403; entries preserved from prior refresh
  { id: 'visma-oslo-ux-ui-designer', firmId: 'visma-oslo', title: 'UX/UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'visma-oslo-product-designer', firmId: 'visma-oslo', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Cognizant (London)
  { id: 'cognizant-london-senior-product-designer', firmId: 'cognizant-london', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-22' },
  { id: 'cognizant-london-service-designer', firmId: 'cognizant-london', title: 'Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-22' },
  { id: 'cognizant-london-service-design-director', firmId: 'cognizant-london', title: 'Service Design Director (Zone)', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-22' },

  // Cognizant (New York)
  { id: 'cognizant-newyork-digital-product-designer', firmId: 'cognizant-newyork', title: 'Digital Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-22' },
  { id: 'cognizant-newyork-experience-strategist', firmId: 'cognizant-newyork', title: 'Experience Strategist', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-22' },

  // TCS Interactive (London) — tcs.com returns HTTP 403; roles confirmed via third-party sources
  { id: 'tcs-interactive-london-design-director', firmId: 'tcs-interactive-london', title: 'Design Director', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-06-22' },
  { id: 'tcs-interactive-london-senior-product-designer', firmId: 'tcs-interactive-london', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-22' },
  { id: 'tcs-interactive-london-senior-ui-ux-designer', firmId: 'tcs-interactive-london', title: 'Senior UI UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-22' },
  { id: 'tcs-interactive-london-ui-ux-designer', firmId: 'tcs-interactive-london', title: 'UI/UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-22' },

  // Infosys WongDoody (London)
  { id: 'infosys-wongdoody-london-ux-lead', firmId: 'infosys-wongdoody-london', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-22' },
  { id: 'infosys-wongdoody-london-design-lead', firmId: 'infosys-wongdoody-london', title: 'Design Lead', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-06-22' },
  { id: 'infosys-wongdoody-london-creative-director-visual-design', firmId: 'infosys-wongdoody-london', title: 'Creative Director - Visual Design', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-22' },
  { id: 'infosys-wongdoody-london-creative-director', firmId: 'infosys-wongdoody-london', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-22' },
  { id: 'infosys-wongdoody-london-ux-director', firmId: 'infosys-wongdoody-london', title: 'UX Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-22' },
  { id: 'infosys-wongdoody-london-creative-lead-motion-design', firmId: 'infosys-wongdoody-london', title: 'Creative Lead, Motion Design', discipline: 'Motion Designer', seniority: 'Lead', postedAt: '2026-06-22' },
  { id: 'infosys-wongdoody-london-ux-user-experience-designer-snr', firmId: 'infosys-wongdoody-london', title: '(UX) User Experience Designer, Snr.', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-22' },
  { id: 'infosys-wongdoody-london-sr-designer-experience-design-consultant', firmId: 'infosys-wongdoody-london', title: 'Sr. Designer, Experience Design Consultant', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-22' },
  { id: 'infosys-wongdoody-london-product-designer', firmId: 'infosys-wongdoody-london', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-22' },

  // Accenture Song (London)
  { id: 'accenture-song-london-design-creative-director', firmId: 'accenture-song-london', title: 'Design Creative Director', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-22' },

  // Deloitte Digital
  { id: 'deloitte-digital-newyork-senior-ux-designer-nyc', firmId: 'deloitte-digital-newyork', title: 'Senior UX Designer NYC', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-22' },
  { id: 'deloitte-digital-london-deloitte-digital-ux-designer-consultant-london', firmId: 'deloitte-digital-london', title: 'Deloitte Digital UX Designer - Consultant, London', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-22' },
  { id: 'deloitte-digital-stockholm-ux-designer-to-deloitte-digital', firmId: 'deloitte-digital-stockholm', title: 'UX Designer to Deloitte Digital', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-02-20' },

  // IDEO (San Francisco)
  { id: 'ideo-sanfrancisco-organizational-design-lead', firmId: 'ideo-sanfrancisco', title: 'Organizational Design Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-02-19' },
  { id: 'ideo-sanfrancisco-senior-visual-communication-designer', firmId: 'ideo-sanfrancisco', title: 'Senior Visual Communication Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-02-05' },
  { id: 'ideo-sanfrancisco-senior-designer-visual-interaction-design', firmId: 'ideo-sanfrancisco', title: 'Senior Designer, Visual Interaction Design', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-22' },

  // Designit (Munich)
  { id: 'designit-munich-junior-ui-ux-designer', firmId: 'designit-munich', title: 'Junior UI/UX Designer', discipline: 'UI Designer', seniority: 'Junior', postedAt: '2026-06-22' },

  // Frog (San Francisco)
  { id: 'frog-sanfrancisco-sr-interaction-designer', firmId: 'frog-sanfrancisco', title: 'Sr. Interaction Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-22' },

  // Publicis Sapient
  { id: 'publicis-sapient-newyork-associate-creative-director-experience', firmId: 'publicis-sapient-newyork', title: 'Associate Creative Director, Experience', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-22' },
  { id: 'publicis-sapient-london-senior-ux-designer', firmId: 'publicis-sapient-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-22' },

  // Capgemini Invent / frog (Paris)
  { id: 'capgemini-invent-paris-frog-ui-designer-f-h', firmId: 'capgemini-invent-paris', title: 'frog - UI Designer F/H', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-22' },
  { id: 'capgemini-invent-paris-frog-senior-ux-designer-f-h', firmId: 'capgemini-invent-paris', title: 'frog - Senior UX Designer F/H', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-22' },

  // Sopra Steria (Paris)
  { id: 'sopra-steria-paris-ux-ui-designer-experimente-e', firmId: 'sopra-steria-paris', title: 'UX/UI Designer expérimenté(e) - BL Solutions & Expertises - Île-de-France', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-22' },
  { id: 'sopra-steria-paris-ux-ui-designer-confirme-e-editeur-de-logiciels-ile-de-france', firmId: 'sopra-steria-paris', title: 'UX/UI Designer confirmé/e - Editeur de logiciels - Ile-de-France', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-22' },

  // Consid (Sweden)
  { id: 'consid-senior-ux-writer-content-designer', firmId: 'consid', title: 'Senior UX-writer / Content Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-22' },
  { id: 'consid-ux-designer-sodertalje', firmId: 'consid', title: 'UX-designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-22' },

  // twoday (Oslo)
  { id: 'twoday-ux-designer', firmId: 'twoday', title: 'UX designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-22' },
  { id: 'twoday-senior-ux-designer', firmId: 'twoday', title: 'Senior UX designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-22' },

  // Prevas (Västerås)
  { id: 'prevas-ux-designer', firmId: 'prevas', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-22' },

  // H&M (Stockholm)
  { id: 'hm-ux-ui-designer', firmId: 'hm', title: 'UX/UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-22' },
  { id: 'hm-product-designer', firmId: 'hm', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-22' },

  // TechSeed (Stockholm)
  { id: 'techseed-ux-ui-service-and-business-design', firmId: 'techseed', title: 'UX/UI-, Service- and Business Design', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-22' },

  // Castra (Gothenburg)
  { id: 'castra-vi-soker-en-erfaren-ux-designer', firmId: 'castra', title: 'Vi söker en erfaren UX-designer!', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-22' },
  { id: 'castra-ux-ui-designer-konsult-till-bankkund', firmId: 'castra', title: 'UX/UI Designer - Konsult till bankkund', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-22' },

  // AddPro (Stockholm)
  { id: 'addpro-brand-creative-specialist', firmId: 'addpro', title: 'Brand Creative Specialist', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-06-22' },

  // Softhouse (Malmö)
  { id: 'softhouse-ux-ui-designer', firmId: 'softhouse', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-22' },

  // ----------------------------------------------------------------
  // Kept from previous refresh — careers pages unreachable
  // ----------------------------------------------------------------

  // kurppa.fi — JS-only site, no listings extractable
  { id: 'j-11', firmId: 'kurppa', title: 'Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-09' },

  // latigre.net — careers page not found
  { id: 'j-32', firmId: 'la-tigre', title: 'Visual Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-09' },
];
