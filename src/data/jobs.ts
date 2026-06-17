import type { Discipline, Seniority } from './taxonomy';

/** ISO date stamped by the jobs-refresher pipeline on each successful run.
 *  Surfaced in the app footer so users can see how fresh the listings are.
 *  Rewritten in-place by the refresh script; do not edit by hand. */
export const JOBS_LAST_UPDATED = '2026-06-17';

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
  // Live-scraped — 2026-06-17 refresh
  // ----------------------------------------------------------------

  // Acne (Stockholm)
  { id: 'acne-e-commerce-designer', firmId: 'acne', title: 'E-Commerce Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-03-04' },

  // BVD (Stockholm)
  { id: 'bvd-we-are-hiring-3d-motion-designer', firmId: 'bvd', title: '3D & Motion Designer', discipline: 'CG Generalist', seniority: 'Mid', postedAt: '2026-06-17' },
  { id: 'bvd-we-are-hiring-motion-designer', firmId: 'bvd', title: 'Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-17' },

  // Kurppa Hosk (Stockholm)
  { id: 'kurppa-hosk-packaging-industrial-designer', firmId: 'kurppa-hosk', title: 'Packaging/Industrial Designer', discipline: 'Industrial Designer', seniority: 'Mid', postedAt: '2026-06-17' },

  // Bakken & Bæck (Oslo)
  { id: 'bakken-baeck-lead-product-designer', firmId: 'bakken-baeck', title: 'Lead Product Designer', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-06-17' },
  { id: 'bakken-baeck-senior-brand-designer', firmId: 'bakken-baeck', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-17' },
  { id: 'bakken-baeck-creative-lead', firmId: 'bakken-baeck', title: 'Creative Lead', discipline: 'Art Director', seniority: 'Lead', postedAt: '2026-06-17' },
  { id: 'bakken-baeck-digital-design-lead', firmId: 'bakken-baeck', title: 'Digital Design Lead', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-06-17' },
  { id: 'bakken-baeck-senior-motion-designer', firmId: 'bakken-baeck', title: 'Senior Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-06-17' },

  // Kontrapunkt (Copenhagen)
  { id: 'kontrapunkt-concept-designer', firmId: 'kontrapunkt', title: 'Concept Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-17' },
  { id: 'kontrapunkt-motion-designer', firmId: 'kontrapunkt', title: 'Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-17' },

  // Pentagram (London)
  { id: 'pentagram-mid-weight-designer', firmId: 'pentagram', title: 'Mid-weight Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-01-26' },
  { id: 'pentagram-designer-3d-motion-behaviour', firmId: 'pentagram', title: 'Designer — 3D, Motion & Behaviour', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-17' },

  // Wolff Olins (London)
  { id: 'wolff-olins-senior-motion-designer', firmId: 'wolff-olins', title: 'Senior Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-06-17' },
  { id: 'wolff-olins-senior-designer', firmId: 'wolff-olins', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-17' },
  { id: 'wolff-olins-design-director', firmId: 'wolff-olins', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-17' },

  // DN&Co (London)
  { id: 'dn-co-senior-brand-and-motion-designer', firmId: 'dn-co', title: 'Senior Brand and Motion Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-17' },

  // Moving Brands (London)
  { id: 'moving-brands-designer', firmId: 'moving-brands', title: 'Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-06-17' },
  { id: 'moving-brands-ux-designer', firmId: 'moving-brands', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-17' },

  // MPC (London)
  { id: 'mpc-lead-vfx-concept-artist', firmId: 'mpc', title: 'Lead VFX Concept Artist', discipline: 'Concept Artist', seniority: 'Lead', postedAt: '2026-06-17' },

  // Mutabor (Hamburg)
  { id: 'mutabor-art-director-interior-design-retail-design-f-m-d', firmId: 'mutabor', title: 'Art Director Interior Design / Retail Design (f/m/d)', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'mutabor-art-director-corporate-identity-f-m-d', firmId: 'mutabor', title: 'Art Director - Corporate Identity (f/m/d)', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'mutabor-junior-art-director-digital-f-m-d', firmId: 'mutabor', title: 'Junior Art Director Digital (f/m/d)', discipline: 'Art Director', seniority: 'Junior', postedAt: '2026-06-09' },
  { id: 'mutabor-junior-art-copy-team-advertising', firmId: 'mutabor', title: '(Junior) Art/Copy Team / Advertising', discipline: 'Art Director', seniority: 'Junior', postedAt: '2026-06-17' },

  // Edenspiekermann (Berlin) — 403 on all fetches; data from Google index; flagged for manual review
  { id: 'edenspiekermann-design-director-all-genders', firmId: 'edenspiekermann', title: 'Design Director (all genders)', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-09' },
  { id: 'edenspiekermann-ux-director', firmId: 'edenspiekermann', title: 'UX Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-09' },
  { id: 'edenspiekermann-senior-ui-ux-designer-m-f-x', firmId: 'edenspiekermann', title: 'Senior UI/UX Designer (m/f/x)', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'edenspiekermann-senior-interaction-designer', firmId: 'edenspiekermann', title: 'Senior Interaction Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'edenspiekermann-senior-designer-m-f-d', firmId: 'edenspiekermann', title: 'Senior Designer (m/f/d)', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'edenspiekermann-ui-ux-designer-m-f-x-berlin', firmId: 'edenspiekermann', title: 'UI/UX Designer (m/f/x) - Berlin', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'edenspiekermann-ui-ux-designer-m-f-x-leipzig', firmId: 'edenspiekermann', title: 'UI/UX Designer (m/f/x) - Leipzig', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'edenspiekermann-product-designer-hmi-automotive-focus-3d-motion-design-m-f-d', firmId: 'edenspiekermann', title: 'Product Designer HMI / Automotive Focus: 3D/Motion Design (m/f/d)', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'edenspiekermann-senior-conceptual-visual-designer', firmId: 'edenspiekermann', title: 'Senior Conceptual Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-17' },
  { id: 'edenspiekermann-designer-la', firmId: 'edenspiekermann', title: 'Designer (LA)', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-17' },
  { id: 'edenspiekermann-service-ux-designer-junior-medior', firmId: 'edenspiekermann', title: 'Service/UX Designer (Junior/Medior)', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-06-17' },
  { id: 'edenspiekermann-digital-visual-designer', firmId: 'edenspiekermann', title: 'Digital Visual Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-17' },

  // Random Studio (Amsterdam)
  { id: 'random-studio-creative-lead', firmId: 'random-studio', title: 'Creative Lead', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-06-09' },
  { id: 'random-studio-ux-lead', firmId: 'random-studio', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-09' },
  { id: 'random-studio-medior-graphic-designer', firmId: 'random-studio', title: 'Medior Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'random-studio-senior-creative-lead', firmId: 'random-studio', title: 'Senior Creative Lead', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-17' },
  { id: 'random-studio-senior-spatial-designer', firmId: 'random-studio', title: 'Senior Spatial Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-17' },

  // Collins (New York)
  { id: 'collins-senior-designer-ny-sf', firmId: 'collins', title: 'Senior Designer / NY + SF', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-09' },

  // Mother Design (London)
  { id: 'mother-design-creative-director', firmId: 'mother-design', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'mother-design-mw-designer', firmId: 'mother-design', title: 'MW Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-06-17' },

  // Gretel (New York) — 403; confirmed via Google index
  { id: 'gretel-senior-designer-231110', firmId: 'gretel', title: 'Senior Designer (231110)', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'gretel-mid-level-designer-230830', firmId: 'gretel', title: 'Mid Level Designer (230830)', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Instrument (Portland) — 403 on all fetches; kept via exception rule
  { id: 'instrument-creative-director', firmId: 'instrument', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'instrument-associate-creative-director', firmId: 'instrument', title: 'Associate Creative Director', discipline: 'Creative Director', seniority: 'Junior', postedAt: '2026-06-09' },
  { id: 'instrument-associate-design-director-contract', firmId: 'instrument', title: 'Associate Design Director (Contract)', discipline: 'Art Director', seniority: 'Junior', postedAt: '2026-06-09' },
  { id: 'instrument-brand-visual-designer-join-our-freelance-roster', firmId: 'instrument', title: 'Brand/Visual Designer (Join Our Freelance Roster)', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'instrument-executive-creative-director', firmId: 'instrument', title: 'Executive Creative Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-17' },

  // MetaLab (Victoria, Canada)
  { id: 'metalab-executive-design-director-brand-product', firmId: 'metalab', title: 'Executive Design Director (Brand & Product)', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-09' },
  { id: 'metalab-design-lead', firmId: 'metalab', title: 'Design Lead', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-06-09' },
  { id: 'metalab-principal-product-designer', firmId: 'metalab', title: 'Principal Product Designer', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-06-09' },
  { id: 'metalab-brand-director', firmId: 'metalab', title: 'Brand Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'metalab-design-director', firmId: 'metalab', title: 'Design Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'metalab-principal-brand-designer', firmId: 'metalab', title: 'Principal Brand Designer', discipline: 'Brand Designer', seniority: 'Principal', postedAt: '2026-06-17' },
  { id: 'metalab-brand-designer', firmId: 'metalab', title: 'Brand Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-06-17' },
  { id: 'metalab-senior-product-designer', firmId: 'metalab', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-17' },
  { id: 'metalab-product-designer', firmId: 'metalab', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-17' },
  { id: 'metalab-ai-native-sr-product-designer', firmId: 'metalab', title: 'AI-Native Sr. Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-17' },

  // Frontify (St. Gallen)
  { id: 'frontify-creative-principal-product-designer-group-guidelines-finder', firmId: 'frontify-creative', title: 'Principal Product Designer - Group Guidelines & Finder', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-06-17' },
  { id: 'frontify-creative-principal-product-designer-design-systems', firmId: 'frontify-creative', title: 'Principal Product Designer - Design Systems', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-06-17' },
  { id: 'frontify-creative-ui-designer-platform', firmId: 'frontify-creative', title: 'UI Designer (Platform)', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-17' },
  { id: 'frontify-creative-senior-product-designer', firmId: 'frontify-creative', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-17' },
  { id: 'frontify-creative-director-product-design', firmId: 'frontify-creative', title: 'Director, Product Design', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-17' },

  // Sid Lee (Montreal) — 403 on all fetches; kept via exception rule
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

  // Method (San Francisco)
  { id: 'method-senior-prompt-designer', firmId: 'method', title: 'Senior Prompt Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-17' },
  { id: 'method-senior-experience-designer', firmId: 'method', title: 'Senior Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-17' },
  { id: 'method-senior-product-designer', firmId: 'method', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-17' },
  { id: 'method-associate-director-experience-design', firmId: 'method', title: 'Associate Director, Experience Design', discipline: 'UX Designer', seniority: 'Head of', postedAt: '2026-06-17' },

  // For The People (Sydney)
  { id: 'for-the-people-design-director', firmId: 'for-the-people', title: 'Design Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-09' },

  // AFRY (Sweden)
  { id: 'afry-stockholm-ux-ui-designer', firmId: 'afry-stockholm', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-17' },

  // Nexer Group
  { id: 'nexer-gothenburg-erfaren-service-designer-till-nexer-maverick', firmId: 'nexer-gothenburg', title: 'Erfaren Service Designer till Nexer Maverick', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-04-07' },
  { id: 'nexer-stockholm-ux-designer-till-samhallsviktigt-inhouse-uppdrag', firmId: 'nexer-stockholm', title: 'UX Designer till samhällsviktigt inhouse-uppdrag', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-17' },

  // Knowit
  { id: 'knowit-oslo-senior-ux-designere-til-innovative-og-samfunnsnyttige-losninger', firmId: 'knowit-oslo', title: 'Senior UX-Designere til innovative og samfunnsnyttige losninger', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'knowit-stockholm-ux-designer', firmId: 'knowit-stockholm', title: 'UX-designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-17' },

  // Tietoevry
  { id: 'tietoevry-helsinki-junior-ux-designer-tietoevry-create-m-f-d', firmId: 'tietoevry-helsinki', title: 'Junior UX Designer - Tietoevry Create (m/f/d)', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-06-09' },
  { id: 'tietoevry-stockholm-ux-ui-designer-tieto-banktech-m-f-d', firmId: 'tietoevry-stockholm', title: 'UX/UI Designer - Tieto Banktech (m/f/d)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-03-06' },
  { id: 'tietoevry-stockholm-senior-ux-ui-designer-tech-services', firmId: 'tietoevry-stockholm', title: 'Senior UX/UI Designer - Tietoevry Tech Services Sweden', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-17' },

  // Visma (Oslo)
  { id: 'visma-oslo-product-designer', firmId: 'visma-oslo', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Cognizant
  { id: 'cognizant-london-senior-product-designer', firmId: 'cognizant-london', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'cognizant-newyork-digital-product-designer', firmId: 'cognizant-newyork', title: 'Digital Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-08' },

  // Infosys WongDoody (London)
  { id: 'infosys-wongdoody-london-ux-lead', firmId: 'infosys-wongdoody-london', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-09' },
  { id: 'infosys-wongdoody-london-creative-director-visual-design', firmId: 'infosys-wongdoody-london', title: 'Creative Director - Visual Design', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-02-23' },
  { id: 'infosys-wongdoody-london-senior-ux-designer', firmId: 'infosys-wongdoody-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-17' },
  { id: 'infosys-wongdoody-london-creative-director', firmId: 'infosys-wongdoody-london', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-02-24' },

  // Accenture Song
  { id: 'accenture-song-london-ux-designer', firmId: 'accenture-song-london', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-17' },
  { id: 'accenture-song-london-junior-product-designer', firmId: 'accenture-song-london', title: 'Junior Product Designer', discipline: 'UI Designer', seniority: 'Junior', postedAt: '2026-05-19' },
  { id: 'accenture-song-london-digital-product-designer', firmId: 'accenture-song-london', title: 'Digital Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-17' },
  { id: 'accenture-song-london-product-designer', firmId: 'accenture-song-london', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-17' },
  { id: 'accenture-song-london-visual-designer-associate-manager', firmId: 'accenture-song-london', title: 'Visual Designer – Associate Manager', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-02' },
  { id: 'accenture-song-dublin-design-system-specialist-ux-ui', firmId: 'accenture-song-dublin', title: 'Design System Specialist - UX/UI', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'accenture-song-dublin-interaction-designer', firmId: 'accenture-song-dublin', title: 'Interaction Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-17' },
  { id: 'accenture-song-dublin-ux-designer', firmId: 'accenture-song-dublin', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-17' },
  { id: 'accenture-song-dublin-ux-ui-designer', firmId: 'accenture-song-dublin', title: 'UX/UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-17' },

  // Deloitte Digital
  { id: 'deloitte-digital-newyork-senior-ux-designer-nyc', firmId: 'deloitte-digital-newyork', title: 'Senior UX Designer NYC', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'deloitte-digital-newyork-product-designer', firmId: 'deloitte-digital-newyork', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-17' },
  { id: 'deloitte-digital-newyork-junior-design-strategist', firmId: 'deloitte-digital-newyork', title: 'Junior Design Strategist', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-06-17' },
  { id: 'deloitte-digital-london-deloitte-digital-ux-designer-consultant-london', firmId: 'deloitte-digital-london', title: 'Deloitte Digital UX Designer - Consultant, London', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'deloitte-digital-london-ux-designer-consultant-innovation-solutions-risk-advisory-london', firmId: 'deloitte-digital-london', title: 'UX Designer Consultant - Innovation Solutions, Risk Advisory, London', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'deloitte-digital-london-experience-designer-service-designer-defence-and-security-london', firmId: 'deloitte-digital-london', title: 'Experience Designer / Service Designer, Defence and Security, London', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'deloitte-digital-london-senior-user-experience-designer', firmId: 'deloitte-digital-london', title: 'Senior User Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-17' },
  { id: 'deloitte-digital-stockholm-ux-designer-to-deloitte-digital', firmId: 'deloitte-digital-stockholm', title: 'UX Designer to Deloitte Digital', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-02-20' },

  // IDEO
  { id: 'ideo-sanfrancisco-industrial-designer', firmId: 'ideo-sanfrancisco', title: 'Industrial Designer', discipline: 'Industrial Designer', seniority: 'Mid', postedAt: '2026-06-17' },
  { id: 'ideo-sanfrancisco-senior-visual-communication-designer', firmId: 'ideo-sanfrancisco', title: 'Senior Visual Communication Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-02-05' },
  { id: 'ideo-sanfrancisco-design-research-lead', firmId: 'ideo-sanfrancisco', title: 'Design Research Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-17' },
  { id: 'ideo-london-communication-designer', firmId: 'ideo-london', title: 'Communication Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-17' },
  { id: 'ideo-tokyo-interaction-designer', firmId: 'ideo-tokyo', title: 'Interaction Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'ideo-tokyo-d4v-design-lead', firmId: 'ideo-tokyo', title: 'D4V Design Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-17' },

  // McKinsey Design (New York)
  { id: 'mckinsey-design-newyork-senior-user-experience-designer', firmId: 'mckinsey-design-newyork', title: 'Senior User Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'mckinsey-design-newyork-design-lead', firmId: 'mckinsey-design-newyork', title: 'Design Lead — McKinsey Design', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-06-17' },
  { id: 'mckinsey-design-newyork-product-design-lead', firmId: 'mckinsey-design-newyork', title: 'Product Design Lead', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-06-17' },
  { id: 'mckinsey-design-newyork-senior-experience-designer', firmId: 'mckinsey-design-newyork', title: 'Senior Experience Designer — McKinsey Digital', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-17' },

  // Frog Design
  { id: 'frog-sanfrancisco-senior-service-designer', firmId: 'frog-sanfrancisco', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'frog-sanfrancisco-sr-design-technologist', firmId: 'frog-sanfrancisco', title: 'Sr. Design Technologist', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'frog-london-senior-motion-graphic-designer', firmId: 'frog-london', title: 'Senior Motion Graphic Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-06-17' },
  { id: 'frog-london-frog-impact-senior-service-designer', firmId: 'frog-london', title: 'frog Impact - Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-17' },
  { id: 'frog-munich-experience-designer', firmId: 'frog-munich', title: 'Experience Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-17' },

  // IBM iX (New York)
  { id: 'ibm-ix-newyork-senior-ux-designer-ibm-ix', firmId: 'ibm-ix-newyork', title: 'Senior UX Designer, IBM iX', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-17' },

  // Publicis Sapient
  { id: 'publicis-sapient-newyork-sr-experience-ux-designer', firmId: 'publicis-sapient-newyork', title: 'Sr. Experience (UX) Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-17' },
  { id: 'publicis-sapient-london-senior-ux-designer', firmId: 'publicis-sapient-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-17' },

  // EY Doberman (New York)
  { id: 'ey-doberman-newyork-studio-plus-experience-designer-senior', firmId: 'ey-doberman-newyork', title: 'Studio+ Experience Designer, Senior - UX/UI, Human + AI Experiences', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-04-15' },
  { id: 'ey-doberman-newyork-studio-plus-experience-design-director-manager', firmId: 'ey-doberman-newyork', title: 'Studio+ Experience Design Director, Manager - UX/UI, Human + AI Experiences', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-03-17' },

  // Capgemini Invent / frog (Paris)
  { id: 'capgemini-invent-paris-frog-senior-ux-designer', firmId: 'capgemini-invent-paris', title: 'frog - Senior UX Designer F/H', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-17' },

  // Sopra Steria (Paris)
  { id: 'sopra-steria-paris-ux-ui-designer-confirme-e-editeur-de-logiciels-ile-de-france', firmId: 'sopra-steria-paris', title: 'UX/UI Designer confirme/e - Editeur de logiciels - Ile-de-France', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'sopra-steria-paris-lead-ux-ui-designer-aeroline', firmId: 'sopra-steria-paris', title: 'Lead UX/UI Designer - Aeroline - Ile-de-France', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2025-11-14' },
  { id: 'sopra-steria-paris-ux-ui-designer-experimente-bl-solutions', firmId: 'sopra-steria-paris', title: 'UX/UI Designer experimente/e - BL Solutions & Expertises - Ile-de-France', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-17' },

  // Twoday
  { id: 'twoday-senior-ux-designer', firmId: 'twoday', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-01-11' },

  // Consid
  { id: 'consid-ux-designer-nykoping', firmId: 'consid', title: 'UX-designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-17' },
  { id: 'consid-ux-designer-sodertalje', firmId: 'consid', title: 'UX-designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-17' },
  { id: 'consid-senior-ux-writer-content-designer-stockholm', firmId: 'consid', title: 'Senior UX-writer / Content Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-17' },

  // HiQ
  { id: 'hiq-ux-designer-stockholm', firmId: 'hiq', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-17' },
  { id: 'hiq-ui-designer', firmId: 'hiq', title: 'UI-Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-17' },
  { id: 'hiq-ux-designer-malmo', firmId: 'hiq', title: 'UX-Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-17' },

  // Telia
  { id: 'telia-service-designer', firmId: 'telia', title: 'Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-17' },
  { id: 'telia-ux-designer-halebop', firmId: 'telia', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-17' },

  // TechSeed
  { id: 'techseed-ux-designer', firmId: 'techseed', title: 'UX Designer på TechSeed', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-17' },
  { id: 'techseed-head-of-design', firmId: 'techseed', title: 'Head of Design på TechSeed', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-17' },

  // Influence
  { id: 'influence-service-designer', firmId: 'influence', title: 'Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-17' },

  // Castra
  { id: 'castra-vi-soker-erfaren-ux-designer', firmId: 'castra', title: 'Vi soker en erfaren UX-designer!', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2025-06-17' },

  // Forefront
  { id: 'forefront-tjanstedesigner', firmId: 'forefront', title: 'Tjanstedesigner', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2025-01-01' },

  // Softhouse
  { id: 'softhouse-ux-ui-designer-smaland', firmId: 'softhouse', title: 'UX/UI-designer till Softhouse Smaland', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2024-11-25' },

  // H&M
  { id: 'hm-graphic-designer-hm-home', firmId: 'hm', title: 'Graphic Designer to H&M HOME', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2025-11-03' },
  { id: 'hm-junior-womenswear-designer', firmId: 'hm', title: 'Junior Womenswear Designer - Temporary Position', discipline: 'Visual Designer', seniority: 'Junior', postedAt: '2026-03-23' },
  { id: 'hm-junior-print-designer-womanswear', firmId: 'hm', title: 'Junior Print Designer, H&M Womanswear - 1 year temporary position', discipline: 'Visual Designer', seniority: 'Junior', postedAt: '2026-03-01' },
  { id: 'hm-artworker-creative-production', firmId: 'hm', title: 'Artworker (Creative Production, H&M - 1 year Temporary Position)', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-04-10' },

  // ----------------------------------------------------------------
  // Kept from previous refresh — careers pages unreachable on 2026-06-17
  // ----------------------------------------------------------------

  // kurppa.fi — JS-only site, no listings extractable
  { id: 'j-11', firmId: 'kurppa', title: 'Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: daysAgo(5) },

  // latigre.net — 403 on all requests
  { id: 'j-32', firmId: 'la-tigre', title: 'Visual Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: daysAgo(4) },

  // charactersf.com — site not accessible
  { id: 'j-40', firmId: 'character-sf', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: daysAgo(4) },
];
