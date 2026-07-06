import type { Discipline, Seniority } from './taxonomy';

/** ISO date stamped by the jobs-refresher pipeline on each successful run.
 *  Surfaced in the app footer so users can see how fresh the listings are.
 *  Rewritten in-place by the refresh script; do not edit by hand. */
export const JOBS_LAST_UPDATED = '2026-07-06';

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

export const JOBS: Job[] = [
  // ----------------------------------------------------------------
  // Live-scraped — 2026-07-06 refresh
  // ----------------------------------------------------------------

  // Kurppa Hosk (Stockholm)
  { id: 'kurppa-hosk-junior-brand-designer', firmId: 'kurppa-hosk', title: 'Junior Brand Designer', discipline: 'Brand Designer', seniority: 'Junior', postedAt: '2026-07-06' },

  // Bakken & Baeck (Oslo)
  { id: 'bakken-baeck-lead-product-designer', firmId: 'bakken-baeck', title: 'Lead Product Designer', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-07-06' },
  { id: 'bakken-baeck-product-designer', firmId: 'bakken-baeck', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-07-06' },
  { id: 'bakken-baeck-senior-brand-designer', firmId: 'bakken-baeck', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-07-06' },
  { id: 'bakken-baeck-freelance-senior-art-director', firmId: 'bakken-baeck', title: 'Freelance — Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-07-06', agentFound: true },
  { id: 'bakken-baeck-freelance-senior-digital-designer', firmId: 'bakken-baeck', title: 'Freelance — Senior Digital Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-07-06', agentFound: true },
  { id: 'bakken-baeck-freelance-senior-motion-designer', firmId: 'bakken-baeck', title: 'Freelance — Senior Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-07-06', agentFound: true },

  // Goodbye Kansas Studios (Stockholm)
  { id: 'goodbye-kansas-senior-character-creature-artist', firmId: 'goodbye-kansas', title: 'Senior Character & Creature Artist', discipline: '3D Artist', seniority: 'Senior', postedAt: '2026-07-06', agentFound: true },

  // Mutabor (Hamburg)
  { id: 'mutabor-senior-art-director-senior-copywriter-creative-team', firmId: 'mutabor', title: 'Senior Art Director & Senior Copywriter (f/m/d) – Creative Team', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-07-06', agentFound: true },
  { id: 'mutabor-senior-brand-designer-sport-lifestyle', firmId: 'mutabor', title: 'Senior Brand Designer – Schwerpunkt Sport & Lifestyle (f/m/d)', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-07-06', agentFound: true },
  { id: 'mutabor-senior-designer-f-m-d', firmId: 'mutabor', title: 'Senior Designer (f/m/d)', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-07-06', agentFound: true },
  { id: 'mutabor-senior-type-designer-f-m-d', firmId: 'mutabor', title: 'Senior Type Designer (f/m/d)', discipline: 'Type Designer', seniority: 'Senior', postedAt: '2026-07-06', agentFound: true },
  { id: 'mutabor-designer-kommunikation-im-raum-f-m-d', firmId: 'mutabor', title: 'Designer – Schwerpunkt Kommunikation im Raum (f/m/d)', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-07-06', agentFound: true },

  // Edenspiekermann (Berlin / Leipzig / Hamburg)
  { id: 'edenspiekermann-ui-ux-designer-m-f-x-berlin', firmId: 'edenspiekermann', title: 'UI/UX Designer (m/f/x) - Berlin', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-07-06' },
  { id: 'edenspiekermann-ui-ux-designer-m-f-x-leipzig', firmId: 'edenspiekermann', title: 'UI/UX Designer (m/f/x) - Leipzig', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-07-06' },
  { id: 'edenspiekermann-senior-ui-ux-designer-m-f-x-hamburg', firmId: 'edenspiekermann', title: 'Senior UI/UX Designer (m/f/x) - Hamburg', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-07-06', agentFound: true },

  // Random Studio (Amsterdam)
  { id: 'random-studio-creative-lead', firmId: 'random-studio', title: 'Creative Lead', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-07-06' },
  { id: 'random-studio-ux-lead', firmId: 'random-studio', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-07-06' },
  { id: 'random-studio-medior-graphic-designer', firmId: 'random-studio', title: 'Medior Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-07-01' },

  // Collins (New York)
  { id: 'collins-senior-designer-ny-sf', firmId: 'collins', title: 'Senior Designer / NY + SF', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-07-06' },

  // Gretel (New York)
  { id: 'gretel-senior-designer-231110', firmId: 'gretel', title: 'Senior Designer (231110)', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'gretel-mid-level-designer-230830', firmId: 'gretel', title: 'Mid Level Designer (230830)', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Instrument (Portland) — old roles removed, 1 confirmed active role
  { id: 'instrument-design-director-product-design', firmId: 'instrument', title: 'Design Director, Product Design', discipline: 'Art Director', seniority: 'Lead', postedAt: '2026-07-06' },

  // MetaLab (Victoria, Canada) — rescraped 2026-07-06
  { id: 'metalab-brand-director', firmId: 'metalab', title: 'Brand Director', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-07-06' },
  { id: 'metalab-design-director', firmId: 'metalab', title: 'Design Director', discipline: 'Art Director', seniority: 'Lead', postedAt: '2026-07-06' },
  { id: 'metalab-design-lead', firmId: 'metalab', title: 'Design Lead', discipline: 'Art Director', seniority: 'Lead', postedAt: '2026-07-06' },
  { id: 'metalab-executive-design-director-brand-product', firmId: 'metalab', title: 'Executive Design Director (Brand & Product)', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-07-06' },
  { id: 'metalab-ai-native-sr-product-designer', firmId: 'metalab', title: 'AI Native Sr. Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-07-06' },

  // Sid Lee (Montreal) — 3 confirmed active roles; 7 stale removed
  { id: 'sid-lee-designer-graphique-graphic-designer', firmId: 'sid-lee', title: 'Designer Graphique - Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-03' },
  { id: 'sid-lee-directeur-trice-artistique-senior-senior-art-director', firmId: 'sid-lee', title: 'Directeur.trice Artistique Senior - Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-04-27' },
  { id: 'sid-lee-directeur-trice-artistique-contenu-art-director-content', firmId: 'sid-lee', title: 'Directeur.trice artistique, contenu - Art Director, Content', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-07-06' },

  // For The People (Sydney)
  { id: 'for-the-people-design-director', firmId: 'for-the-people', title: 'Design Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-09' },

  // AFRY (Stockholm) — Gothenburg listing no longer active
  { id: 'afry-stockholm-ux-ui-designer', firmId: 'afry-stockholm', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-06' },

  // Nexer Group (Gothenburg) — 2 new roles; old Maverick listing removed
  { id: 'nexer-gothenburg-senior-ux-ui-designer-with-art-director-profile', firmId: 'nexer-gothenburg', title: 'Senior UX/UI Designer with Art Director Profile', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-07-06' },
  { id: 'nexer-gothenburg-service-designer', firmId: 'nexer-gothenburg', title: 'Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-06' },

  // Knowit (Oslo)
  { id: 'knowit-oslo-senior-ux-designere-til-innovative-og-samfunnsnyttige-losninger', firmId: 'knowit-oslo', title: 'Senior UX-Designere til innovative og samfunnsnyttige losninger', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-06' },
  { id: 'knowit-oslo-engasjerte-ux-designere-til-givende-og-samfunnsnyttige-innovasjonsprosjekter', firmId: 'knowit-oslo', title: 'Engasjerte UX-designere til givende og samfunnsnyttige innovasjonsprosjekter', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-06' },

  // Tietoevry
  { id: 'tietoevry-helsinki-junior-ux-designer-tietoevry-create-m-f-d', firmId: 'tietoevry-helsinki', title: 'Junior UX Designer - Tietoevry Create (m/f/d)', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-07-02' },
  { id: 'tietoevry-stockholm-ux-ui-designer-tieto-banktech-m-f-d', firmId: 'tietoevry-stockholm', title: 'UX/UI Designer - Tieto Banktech (m/f/d)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-06' },

  // Nitor (Helsinki) — 2 active roles confirmed
  { id: 'nitor-senior-ux-designer', firmId: 'nitor', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-06' },
  { id: 'nitor-senior-digital-designer', firmId: 'nitor', title: 'Senior Digital Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-07-06' },

  // Telia (Stockholm) — 4 active roles
  { id: 'telia-ux-ui-designer', firmId: 'telia', title: 'UX/UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-07-06' },
  { id: 'telia-ux-designer', firmId: 'telia', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-06' },
  { id: 'telia-service-designer', firmId: 'telia', title: 'Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-06' },
  { id: 'telia-service-designer-solna', firmId: 'telia', title: 'Service Designer, Solna', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-22' },

  // Frontify Creative (St. Gallen)
  { id: 'frontify-creative-principal-product-designer-group-guidelines-and-finder', firmId: 'frontify-creative', title: 'Principal Product Designer - Group Guidelines and Finder', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-07-06' },

  // Cognizant (New York)
  { id: 'cognizant-newyork-digital-product-designer', firmId: 'cognizant-newyork', title: 'Digital Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-08' },

  // Frog Design
  { id: 'frog-sanfrancisco-senior-service-designer', firmId: 'frog-sanfrancisco', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-02-02' },
  { id: 'frog-london-creative-director-brand', firmId: 'frog-london', title: 'Creative Director, Brand', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-02-23' },
  { id: 'frog-london-product-design-director', firmId: 'frog-london', title: 'Product Design Director', discipline: 'Art Director', seniority: 'Lead', postedAt: '2026-02-23' },
  { id: 'frog-london-midweight-product-designer', firmId: 'frog-london', title: 'Midweight Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-01' },
  { id: 'frog-munich-senior-experience-designer', firmId: 'frog-munich', title: 'Senior Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-04-13' },

  // IBM iX (New York)
  { id: 'ibm-ix-newyork-associate-designer-2026', firmId: 'ibm-ix-newyork', title: 'Associate Designer 2026', discipline: 'UI Designer', seniority: 'Junior', postedAt: '2026-07-06' },
  { id: 'ibm-ix-newyork-senior-ux-designer', firmId: 'ibm-ix-newyork', title: 'Senior UX Designer – IBM iX', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-06', agentFound: true },

  // Kontrapunkt (Copenhagen)
  { id: 'kontrapunkt-concept-designer', firmId: 'kontrapunkt', title: 'Concept Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-07-06', agentFound: true },

  // Wolff Olins
  { id: 'wolff-olins-designer', firmId: 'wolff-olins', title: 'Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-07-06', agentFound: true },
  { id: 'wolff-olins-senior-designer', firmId: 'wolff-olins', title: 'Senior Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-07-06', agentFound: true },
  { id: 'wolff-olins-design-director', firmId: 'wolff-olins', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-07-06', agentFound: true },

  // DN&CO
  { id: 'dn-co-senior-brand-designer', firmId: 'dn-co', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-07-06', agentFound: true },
  { id: 'dn-co-senior-brand-motion-designer', firmId: 'dn-co', title: 'Senior Brand and Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-07-06', agentFound: true },
  { id: 'dn-co-design-director', firmId: 'dn-co', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-07-06', agentFound: true },

  // Moving Brands
  { id: 'moving-brands-designer', firmId: 'moving-brands', title: 'Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-07-06', agentFound: true },
  { id: 'moving-brands-freelance-motion-designer', firmId: 'moving-brands', title: 'Freelance Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-07-06', agentFound: true },

  // The Mill
  { id: 'the-mill-art-director', firmId: 'the-mill', title: 'Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-07-06', agentFound: true },

  // MPC
  { id: 'mpc-lead-vfx-concept-artist', firmId: 'mpc', title: 'Lead VFX Concept Artist', discipline: 'Concept Artist', seniority: 'Lead', postedAt: '2026-07-06', agentFound: true },

  // Accenture Song (London)
  { id: 'accenture-song-london-digital-product-designer', firmId: 'accenture-song-london', title: 'Digital Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-07-06', agentFound: true },
  { id: 'accenture-song-london-senior-art-director', firmId: 'accenture-song-london', title: 'Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-07-06', agentFound: true },

  // Accenture Song (Dublin)
  { id: 'accenture-song-dublin-design-system-specialist-ux-ui', firmId: 'accenture-song-dublin', title: 'Design System Specialist - UX/UI', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-07-06' },
  { id: 'accenture-song-dublin-senior-ux-designer', firmId: 'accenture-song-dublin', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-03', agentFound: true },

  // Deloitte Digital (New York)
  { id: 'deloitte-digital-newyork-ux-product-designer-encore-program', firmId: 'deloitte-digital-newyork', title: 'UX Product Designer – Encore Program', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-02', agentFound: true },

  // Deloitte Digital (London)
  { id: 'deloitte-digital-london-customer-strategy-design-graduate-programme', firmId: 'deloitte-digital-london', title: 'Customer Strategy & Design Graduate Programme', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-07-06', agentFound: true },

  // IDEO (San Francisco)
  { id: 'ideo-sanfrancisco-senior-visual-communication-designer', firmId: 'ideo-sanfrancisco', title: 'Senior Visual Communication Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-22', agentFound: true },
  { id: 'ideo-sanfrancisco-senior-visual-communication-designer-global-brand-contract', firmId: 'ideo-sanfrancisco', title: 'Senior Visual Communication Designer – Global Brand & Marketing (Contract-to-Hire)', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-29', agentFound: true },

  // IDEO (London)
  { id: 'ideo-london-digital-product-director', firmId: 'ideo-london', title: 'Digital Product Director', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-07-01', agentFound: true },
  { id: 'ideo-london-strategy-organisational-design-director', firmId: 'ideo-london', title: 'Strategy and Organisational Design Director', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-07-02', agentFound: true },

  // Designit (Copenhagen)
  { id: 'designit-copenhagen-junior-brand-designer', firmId: 'designit-copenhagen', title: 'Junior Brand Designer', discipline: 'Brand Designer', seniority: 'Junior', postedAt: '2026-07-06', agentFound: true },
  { id: 'designit-copenhagen-senior-brand-designer', firmId: 'designit-copenhagen', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-07-06', agentFound: true },

  // Publicis Sapient (New York)
  { id: 'publicis-sapient-newyork-sr-experience-ux-designer', firmId: 'publicis-sapient-newyork', title: 'Sr. Experience (UX) Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-06', agentFound: true },
  { id: 'publicis-sapient-newyork-associate-design-director-ui', firmId: 'publicis-sapient-newyork', title: 'Associate Design Director, UI', discipline: 'Art Director', seniority: 'Lead', postedAt: '2026-07-06', agentFound: true },

  // Publicis Sapient (London)
  { id: 'publicis-sapient-london-senior-ux-designer', firmId: 'publicis-sapient-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-06', agentFound: true },
  { id: 'publicis-sapient-london-ux-ui-designer-saas', firmId: 'publicis-sapient-london', title: 'UX/UI Designer – SaaS', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-07-06', agentFound: true },

  // EY Doberman (Stockholm)
  { id: 'ey-doberman-stockholm-ux-designer', firmId: 'ey-doberman-stockholm', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-06', agentFound: true },

  // Capgemini Invent (Paris) — frog practice
  { id: 'capgemini-invent-paris-senior-ux-designer-frog', firmId: 'capgemini-invent-paris', title: 'Senior UX Designer – frog Paris', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-06', agentFound: true },

  // Sopra Steria (Paris)
  { id: 'sopra-steria-paris-ux-ui-designer-confirme-e-editeur-de-logiciels-ile-de-france', firmId: 'sopra-steria-paris', title: 'UX/UI Designer confirme/e - Editeur de logiciels - Ile-de-France', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-06' },
  { id: 'sopra-steria-paris-designer-direction-artistique', firmId: 'sopra-steria-paris', title: 'Designer – Direction Artistique', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-06', agentFound: true },
  { id: 'sopra-steria-paris-ux-ui-designer-confirme-sbs-paris', firmId: 'sopra-steria-paris', title: 'UX/UI Designer confirmé/e – SBS Paris', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-07-06', agentFound: true },
  { id: 'sopra-steria-paris-lead-ux-ui-designer-aeroline', firmId: 'sopra-steria-paris', title: 'Lead UX/UI Designer – Aeroline – Île-de-France', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-07-06', agentFound: true },
  { id: 'sopra-steria-paris-senior-ux-ui-design-consultant', firmId: 'sopra-steria-paris', title: 'Senior UX/UI Design Consultant', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-06', agentFound: true },

  // ----------------------------------------------------------------
  // Kept from previous refresh — careers pages unreachable on 2026-07-06
  // ----------------------------------------------------------------

  // snask.com — 404, no careers page
  { id: 'j-4', firmId: 'snask', title: 'Lead Brand Designer', discipline: 'Brand Designer', seniority: 'Lead', postedAt: daysAgo(3) },

  // kurppa.fi — JS-only site, listings not extractable
  { id: 'j-11', firmId: 'kurppa', title: 'Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: daysAgo(5) },

  // latigre.net — careers page not found
  { id: 'j-32', firmId: 'la-tigre', title: 'Visual Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: daysAgo(4) },

  // charactersf.com — HTTP 500, site inaccessible
  { id: 'j-40', firmId: 'character-sf', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: daysAgo(4) },

  // ueno.co — 404 on all careers paths
  { id: 'j-45', firmId: 'ueno', title: 'Senior UI Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: daysAgo(6) },

  // mckinsey.com — 403, portal blocked
  { id: 'mckinsey-design-newyork-senior-user-experience-designer', firmId: 'mckinsey-design-newyork', title: 'Senior User Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: daysAgo(5) },

  // doberman.co — 403, portal blocked; NY office unverifiable
  { id: 'j-85', firmId: 'ey-doberman-newyork', title: 'Senior Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: daysAgo(4) },

  // amd.com/silo-ai — acquired by AMD, no active careers portal
  { id: 'j-106', firmId: 'silo-ai', title: 'Visual Designer, ML Tooling', discipline: 'Visual Designer', seniority: 'Mid', postedAt: daysAgo(3) },
];
