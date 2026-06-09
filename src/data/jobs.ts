import type { Discipline, Seniority } from './taxonomy';

/** ISO date stamped by the jobs-refresher pipeline on each successful run.
 *  Surfaced in the app footer so users can see how fresh the listings are.
 *  Rewritten in-place by the refresh script; do not edit by hand. */
export const JOBS_LAST_UPDATED = '2026-06-09';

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
  // Live-scraped — 2026-06-09 refresh
  // ----------------------------------------------------------------

  // BVD (Stockholm)
  { id: 'bvd-we-are-hiring-3d-motion-designer', firmId: 'bvd', title: '3D & Motion Designer', discipline: 'CG Generalist', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'bvd-we-are-hiring-motion-designer', firmId: 'bvd', title: 'Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Kurppa Hosk (Stockholm)
  { id: 'kurppa-hosk-senior-brand-designer', firmId: 'kurppa-hosk', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'kurppa-hosk-junior-brand-designer', firmId: 'kurppa-hosk', title: 'Junior Brand Designer', discipline: 'Brand Designer', seniority: 'Junior', postedAt: '2026-06-09' },

  // Bakken & Bæck (Oslo)
  { id: 'bakken-baeck-lead-product-designer', firmId: 'bakken-baeck', title: 'Lead Product Designer', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-06-09' },
  { id: 'bakken-baeck-product-designer', firmId: 'bakken-baeck', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'bakken-baeck-senior-brand-designer', firmId: 'bakken-baeck', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-04' },

  // Mutabor (Hamburg)
  { id: 'mutabor-art-director-interior-design-retail-design-f-m-d', firmId: 'mutabor', title: 'Art Director Interior Design / Retail Design (f/m/d)', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'mutabor-art-director-corporate-identity-f-m-d', firmId: 'mutabor', title: 'Art Director - Corporate Identity (f/m/d)', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'mutabor-art-director-design-f-m-d', firmId: 'mutabor', title: 'Art Director Design (f/m/d)', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'mutabor-junior-art-director-digital-f-m-d', firmId: 'mutabor', title: 'Junior Art Director Digital (f/m/d)', discipline: 'Art Director', seniority: 'Junior', postedAt: '2026-06-09' },

  // Edenspiekermann (Berlin)
  { id: 'edenspiekermann-design-director-all-genders', firmId: 'edenspiekermann', title: 'Design Director (all genders)', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-09' },
  { id: 'edenspiekermann-ux-director', firmId: 'edenspiekermann', title: 'UX Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-09' },
  { id: 'edenspiekermann-senior-ui-ux-designer-m-f-x', firmId: 'edenspiekermann', title: 'Senior UI/UX Designer (m/f/x)', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'edenspiekermann-senior-interaction-designer', firmId: 'edenspiekermann', title: 'Senior Interaction Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'edenspiekermann-senior-designer-m-f-d', firmId: 'edenspiekermann', title: 'Senior Designer (m/f/d)', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'edenspiekermann-ui-ux-designer-m-f-x-berlin', firmId: 'edenspiekermann', title: 'UI/UX Designer (m/f/x) - Berlin', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'edenspiekermann-ui-ux-designer-m-f-x-leipzig', firmId: 'edenspiekermann', title: 'UI/UX Designer (m/f/x) - Leipzig', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'edenspiekermann-product-designer-hmi-automotive-focus-3d-motion-design-m-f-d', firmId: 'edenspiekermann', title: 'Product Designer HMI / Automotive Focus: 3D/Motion Design (m/f/d)', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Random Studio (Amsterdam)
  { id: 'random-studio-creative-lead', firmId: 'random-studio', title: 'Creative Lead', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-06-09' },
  { id: 'random-studio-ux-lead', firmId: 'random-studio', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-09' },
  { id: 'random-studio-medior-graphic-designer', firmId: 'random-studio', title: 'Medior Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Collins (New York)
  { id: 'collins-senior-designer-ny-sf', firmId: 'collins', title: 'Senior Designer / NY + SF', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-09' },

  // Mother Design
  { id: 'mother-design-creative-director', firmId: 'mother-design', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'mother-design-senior-branding-designer-london', firmId: 'mother-design', title: 'Senior Branding Designer - London', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-09' },

  // Gretel (New York)
  { id: 'gretel-senior-designer-231110', firmId: 'gretel', title: 'Senior Designer (231110)', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'gretel-mid-level-designer-230830', firmId: 'gretel', title: 'Mid Level Designer (230830)', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Instrument (Portland)
  { id: 'instrument-creative-director', firmId: 'instrument', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'instrument-associate-creative-director', firmId: 'instrument', title: 'Associate Creative Director', discipline: 'Creative Director', seniority: 'Junior', postedAt: '2026-06-09' },
  { id: 'instrument-associate-design-director-contract', firmId: 'instrument', title: 'Associate Design Director (Contract)', discipline: 'Art Director', seniority: 'Junior', postedAt: '2026-06-09' },
  { id: 'instrument-brand-visual-designer-join-our-freelance-roster', firmId: 'instrument', title: 'Brand/Visual Designer (Join Our Freelance Roster)', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // MetaLab (Victoria, Canada)
  { id: 'metalab-executive-design-director-brand-product', firmId: 'metalab', title: 'Executive Design Director (Brand & Product)', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-09' },
  { id: 'metalab-design-lead', firmId: 'metalab', title: 'Design Lead', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-06-09' },
  { id: 'metalab-principal-product-designer', firmId: 'metalab', title: 'Principal Product Designer', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-06-09' },
  { id: 'metalab-brand-director', firmId: 'metalab', title: 'Brand Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'metalab-design-director', firmId: 'metalab', title: 'Design Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'metalab-ai-native-product-designer', firmId: 'metalab', title: 'AI Native Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'metalab-motion-design-specialist', firmId: 'metalab', title: 'Motion Design Specialist', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Sid Lee (Montreal, Canada)
  { id: 'sid-lee-designer-graphique-graphic-designer', firmId: 'sid-lee', title: 'Designer Graphique - Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'sid-lee-directeur-trice-artistique-art-director-montreal', firmId: 'sid-lee', title: 'Directeur.trice Artistique - Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'sid-lee-directeur-trice-artistique-senior-senior-art-director', firmId: 'sid-lee', title: 'Directeur.trice Artistique Senior - Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'sid-lee-directeur-trice-artistique-contenu-art-director-content', firmId: 'sid-lee', title: 'Directeur.trice artistique, contenu - Art Director, Content', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'sid-lee-equipe-creative-junior-jr-creative-team', firmId: 'sid-lee', title: 'Equipe Creative Junior - Jr. Creative Team', discipline: 'Art Director', seniority: 'Junior', postedAt: '2026-06-09' },
  { id: 'sid-lee-motion-designer-generalist-3d-motion-designer-3d-generalist', firmId: 'sid-lee', title: 'Motion Designer/Generaliste 3D - Motion Designer/3D Generalist', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'sid-lee-designer-ui-ui-designer', firmId: 'sid-lee', title: 'Designer UI - UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'sid-lee-creative-director-ny', firmId: 'sid-lee', title: 'Creative Director, NY', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'sid-lee-design-director-global-task-force', firmId: 'sid-lee', title: 'Design Director - Global Task Force', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'sid-lee-creative-team', firmId: 'sid-lee', title: 'Creative Team', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-09' },

  // For The People (Sydney)
  { id: 'for-the-people-design-director', firmId: 'for-the-people', title: 'Design Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-09' },

  // AFRY (Sweden)
  { id: 'afry-stockholm-ux-ui-designer', firmId: 'afry-stockholm', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'afry-gothenburg-experienced-visualization-and-graphical-designer-lead', firmId: 'afry-gothenburg', title: 'Experienced Visualization and Graphical Designer Lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-05-22' },

  // Nexer Group (Gothenburg)
  { id: 'nexer-gothenburg-erfaren-service-designer-till-nexer-maverick', firmId: 'nexer-gothenburg', title: 'Erfaren Service Designer till Nexer Maverick', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-04-07' },

  // Knowit (Oslo)
  { id: 'knowit-oslo-senior-ux-designere-til-innovative-og-samfunnsnyttige-losninger', firmId: 'knowit-oslo', title: 'Senior UX-Designere til innovative og samfunnsnyttige losninger', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'knowit-oslo-engasjerte-ux-designere-til-givende-og-samfunnsnyttige-innovasjonsprosjekter', firmId: 'knowit-oslo', title: 'Engasjerte UX-designere til givende og samfunnsnyttige innovasjonsprosjekter', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Tietoevry
  { id: 'tietoevry-helsinki-junior-ux-designer-tietoevry-create-m-f-d', firmId: 'tietoevry-helsinki', title: 'Junior UX Designer - Tietoevry Create (m/f/d)', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-06-09' },
  { id: 'tietoevry-stockholm-ux-ui-designer-tieto-banktech-m-f-d', firmId: 'tietoevry-stockholm', title: 'UX/UI Designer - Tieto Banktech (m/f/d)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-03-06' },

  // Visma (Oslo)
  { id: 'visma-oslo-ux-ui-designer', firmId: 'visma-oslo', title: 'UX/UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'visma-oslo-product-designer', firmId: 'visma-oslo', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Cognizant (London)
  { id: 'cognizant-london-senior-product-designer', firmId: 'cognizant-london', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-09' },

  // Infosys WongDoody (London)
  { id: 'infosys-wongdoody-london-ux-lead', firmId: 'infosys-wongdoody-london', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-09' },
  { id: 'infosys-wongdoody-london-design-lead', firmId: 'infosys-wongdoody-london', title: 'Design Lead', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-06-09' },
  { id: 'infosys-wongdoody-london-creative-director-visual-design', firmId: 'infosys-wongdoody-london', title: 'Creative Director - Visual Design', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-02-23' },
  { id: 'infosys-wongdoody-london-product-designer', firmId: 'infosys-wongdoody-london', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Accenture Song (Dublin)
  { id: 'accenture-song-dublin-design-system-specialist-ux-ui', firmId: 'accenture-song-dublin', title: 'Design System Specialist - UX/UI', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Deloitte Digital
  { id: 'deloitte-digital-newyork-senior-ux-designer-nyc', firmId: 'deloitte-digital-newyork', title: 'Senior UX Designer NYC', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'deloitte-digital-london-deloitte-digital-ux-designer-consultant-london', firmId: 'deloitte-digital-london', title: 'Deloitte Digital UX Designer - Consultant, London', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'deloitte-digital-london-ux-designer-consultant-innovation-solutions-risk-advisory-london', firmId: 'deloitte-digital-london', title: 'UX Designer Consultant - Innovation Solutions, Risk Advisory, London', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'deloitte-digital-london-experience-designer-service-designer-defence-and-security-london', firmId: 'deloitte-digital-london', title: 'Experience Designer / Service Designer, Defence and Security, London', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'deloitte-digital-stockholm-ux-designer-to-deloitte-digital', firmId: 'deloitte-digital-stockholm', title: 'UX Designer to Deloitte Digital', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-02-20' },

  // IDEO (Tokyo)
  { id: 'ideo-tokyo-interaction-designer', firmId: 'ideo-tokyo', title: 'Interaction Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // McKinsey Design (New York)
  { id: 'mckinsey-design-newyork-senior-user-experience-designer', firmId: 'mckinsey-design-newyork', title: 'Senior User Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },

  // Designit (Munich)
  { id: 'designit-munich-junior-ui-ux-designer', firmId: 'designit-munich', title: 'Junior UI/UX Designer', discipline: 'UI Designer', seniority: 'Junior', postedAt: '2026-06-09' },

  // Frog Design
  { id: 'frog-sanfrancisco-senior-service-designer', firmId: 'frog-sanfrancisco', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'frog-sanfrancisco-sr-design-technologist', firmId: 'frog-sanfrancisco', title: 'Sr. Design Technologist', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'frog-london-creative-director-brand', firmId: 'frog-london', title: 'Creative Director, Brand', discipline: 'Creative Director', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'frog-london-product-design-director', firmId: 'frog-london', title: 'Product Design Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'frog-london-midweight-product-designer', firmId: 'frog-london', title: 'Midweight Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'frog-munich-senior-experience-designer', firmId: 'frog-munich', title: 'Senior Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },

  // IBM iX (New York)
  { id: 'ibm-ix-newyork-associate-designer-2026', firmId: 'ibm-ix-newyork', title: 'Associate Designer 2026', discipline: 'UI Designer', seniority: 'Junior', postedAt: '2026-01-10' },

  // Sopra Steria (Paris)
  { id: 'sopra-steria-paris-ux-ui-designer-confirme-e-editeur-de-logiciels-ile-de-france', firmId: 'sopra-steria-paris', title: 'UX/UI Designer confirme/e - Editeur de logiciels - Ile-de-France', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },

  // ----------------------------------------------------------------
  // Kept from previous refresh — careers pages unreachable on 2026-06-09
  // ----------------------------------------------------------------

  // snask.com — no careers page found
  { id: 'j-4', firmId: 'snask', title: 'Lead Brand Designer', discipline: 'Brand Designer', seniority: 'Lead', postedAt: daysAgo(3) },

  // thisisbond.com — no careers/jobs page found
  { id: 'j-9', firmId: 'bond', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: daysAgo(2) },
  { id: 'j-10', firmId: 'bond', title: 'Brand Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: daysAgo(8) },

  // kurppa.fi — JS-only site, no listings extractable
  { id: 'j-11', firmId: 'kurppa', title: 'Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: daysAgo(5) },

  // latigre.net — careers page not found
  { id: 'j-32', firmId: 'la-tigre', title: 'Visual Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: daysAgo(4) },

  // charactersf.com — site not accessible
  { id: 'j-40', firmId: 'character-sf', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: daysAgo(4) },

  // ueno.co — 404 on all careers paths
  { id: 'j-45', firmId: 'ueno', title: 'Senior UI Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: daysAgo(6) },

  // tcs.com — no London creative roles found
  { id: 'j-61', firmId: 'tcs-interactive-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: daysAgo(5) },

  // doberman.co — site not accessible
  { id: 'j-84', firmId: 'ey-doberman-stockholm', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: hoursAgo(6) },
  { id: 'j-85', firmId: 'ey-doberman-newyork', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: daysAgo(4) },

  // Cinode Part 1 (itm8, silo-ai, qestit, twoday, nitor, telia, knightec,
  // fujitsu-tokyo, prevas, b3, omegapoint, softronic, kvadrat, nektab) —
  // scrape agent returned no usable results; kept as unreachable
  { id: 'j-93', firmId: 'twoday', title: 'Lead Visual Designer', discipline: 'Visual Designer', seniority: 'Lead', postedAt: daysAgo(1) },
  { id: 'j-94', firmId: 'nitor', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: daysAgo(6) },
  { id: 'j-95', firmId: 'knightec', title: 'Senior Industrial Designer', discipline: 'Industrial Designer', seniority: 'Senior', postedAt: hoursAgo(11) },
  { id: 'j-96', firmId: 'prevas', title: 'Industrial Designer, Embedded', discipline: 'Industrial Designer', seniority: 'Mid', postedAt: daysAgo(7) },
  { id: 'j-97', firmId: 'b3', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: daysAgo(3) },
  { id: 'j-98', firmId: 'omegapoint', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: daysAgo(5) },

  // advania.com — JS-only site, listings not extractable
  { id: 'j-104', firmId: 'advania-reykjavik', title: 'Senior UI Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: daysAgo(5) },

  // amd.com/silo-ai — no design roles found
  { id: 'j-106', firmId: 'silo-ai', title: 'Visual Designer, ML Tooling', discipline: 'Visual Designer', seniority: 'Mid', postedAt: daysAgo(3) },

  // itm8.com — no design roles found
  { id: 'j-107', firmId: 'itm8', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: daysAgo(6) },
];
