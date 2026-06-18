import type { Discipline, Seniority } from './taxonomy';

/** ISO date stamped by the jobs-refresher pipeline on each successful run.
 *  Surfaced in the app footer so users can see how fresh the listings are.
 *  Rewritten in-place by the refresh script; do not edit by hand. */
export const JOBS_LAST_UPDATED = '2026-06-18';

export type Job = {
  id: string;
  firmId: string;
  title: string;
  discipline: Discipline;
  seniority: Seniority;
  postedAt: string; // ISO date
  agentFound?: boolean; // surfaced by a background agent this session
};


export const JOBS: Job[] = [
  // ----------------------------------------------------------------
  // Live-scraped — 2026-06-18 refresh
  // ----------------------------------------------------------------

  // ACNE Studios (Stockholm)
  { id: 'acne-e-commerce-designer', firmId: 'acne', title: 'E-Commerce Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-02-26' },

  // BVD (Stockholm)
  { id: 'bvd-3d-motion-designer', firmId: 'bvd', title: '3D & Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'bvd-motion-designer', firmId: 'bvd', title: 'Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Kurppa Hosk (Stockholm)
  { id: 'kurppa-hosk-packaging-industrial-designer', firmId: 'kurppa-hosk', title: 'Packaging/Industrial Designer', discipline: 'Industrial Designer', seniority: 'Mid', postedAt: '2025-11-10' },

  // Bakken & Bæck (Oslo)
  { id: 'bakken-baeck-lead-product-designer', firmId: 'bakken-baeck', title: 'Lead Product Designer', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-06-09' },
  { id: 'bakken-baeck-product-designer', firmId: 'bakken-baeck', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'bakken-baeck-senior-brand-designer', firmId: 'bakken-baeck', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-04' },

  // Kontrapunkt (Copenhagen)
  { id: 'kontrapunkt-concept-designer', firmId: 'kontrapunkt', title: 'Concept Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-18' },

  // Wolff Olins (London)
  { id: 'wolff-olins-senior-motion-designer', firmId: 'wolff-olins', title: 'Senior Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-06-18' },
  { id: 'wolff-olins-senior-designer', firmId: 'wolff-olins', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-18' },
  { id: 'wolff-olins-design-director', firmId: 'wolff-olins', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-18' },

  // DN&Co (London)
  { id: 'dn-co-senior-brand-and-motion-designer', firmId: 'dn-co', title: 'Senior Brand and Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-06-18' },

  // Moving Brands (London)
  { id: 'moving-brands-designer', firmId: 'moving-brands', title: 'Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-18' },

  // Mutabor (Hamburg)
  { id: 'mutabor-art-director-interior-design-retail-design-f-m-d', firmId: 'mutabor', title: 'Art Director Interior Design / Retail Design (f/m/d)', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'mutabor-art-director-corporate-identity-f-m-d', firmId: 'mutabor', title: 'Art Director - Corporate Identity (f/m/d)', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'mutabor-art-director-design-f-m-d', firmId: 'mutabor', title: 'Art Director Design (f/m/d)', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'mutabor-junior-art-director-digital-f-m-d', firmId: 'mutabor', title: 'Junior Art Director Digital (f/m/d)', discipline: 'Art Director', seniority: 'Junior', postedAt: '2026-06-09' },
  { id: 'mutabor-ux-designer-m-w-d', firmId: 'mutabor', title: 'UX Designer (m/w/d)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-18' },

  // Edenspiekermann (Berlin)
  { id: 'edenspiekermann-design-director-all-genders', firmId: 'edenspiekermann', title: 'Design Director (all genders)', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-09' },
  { id: 'edenspiekermann-ux-director', firmId: 'edenspiekermann', title: 'UX Director', discipline: 'UX Designer', seniority: 'Head of', postedAt: '2026-06-09' },
  { id: 'edenspiekermann-senior-ui-ux-designer-m-f-x', firmId: 'edenspiekermann', title: 'Senior UI/UX Designer (m/f/x)', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'edenspiekermann-senior-interaction-designer', firmId: 'edenspiekermann', title: 'Senior Interaction Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'edenspiekermann-senior-designer-m-f-d', firmId: 'edenspiekermann', title: 'Senior Designer (m/f/d)', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'edenspiekermann-ui-ux-designer-m-f-x-berlin', firmId: 'edenspiekermann', title: 'UI/UX Designer (m/f/x) - Berlin', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'edenspiekermann-ui-ux-designer-m-f-x-leipzig', firmId: 'edenspiekermann', title: 'UI/UX Designer (m/f/x) - Leipzig', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'edenspiekermann-product-designer-hmi-automotive-focus-3d-motion-design-m-f-d', firmId: 'edenspiekermann', title: 'Product Designer HMI / Automotive Focus: 3D/Motion Design (m/f/d)', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Random Studio (Amsterdam)
  { id: 'random-studio-creative-lead', firmId: 'random-studio', title: 'Creative Lead', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-06-09' },
  { id: 'random-studio-ux-lead', firmId: 'random-studio', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-09' },
  { id: 'random-studio-medior-graphic-designer', firmId: 'random-studio', title: 'Medior Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Collins (New York)
  { id: 'collins-senior-designer-ny-sf', firmId: 'collins', title: 'Senior Designer / NY + SF', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-09' },

  // Mother Design (London / New York)
  { id: 'mother-design-creative-director', firmId: 'mother-design', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-09' },
  { id: 'mother-design-senior-branding-designer-london', firmId: 'mother-design', title: 'Senior Branding Designer - London', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'mother-design-mw-designer-london', firmId: 'mother-design', title: 'MW Designer - London', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-06-18' },
  { id: 'mother-design-mw-motion-designer-london', firmId: 'mother-design', title: 'MW Motion Designer - London', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-18' },

  // Gretel (New York)
  { id: 'gretel-senior-designer-231110', firmId: 'gretel', title: 'Senior Designer (231110)', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'gretel-mid-level-designer-230830', firmId: 'gretel', title: 'Mid Level Designer (230830)', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Instrument (Portland)
  { id: 'instrument-creative-director', firmId: 'instrument', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-09' },
  { id: 'instrument-associate-creative-director', firmId: 'instrument', title: 'Associate Creative Director', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'instrument-associate-design-director-contract', firmId: 'instrument', title: 'Associate Design Director (Contract)', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'instrument-brand-visual-designer-join-our-freelance-roster', firmId: 'instrument', title: 'Brand/Visual Designer (Join Our Freelance Roster)', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Manual (San Francisco)
  { id: 'manual-senior-designer-branding', firmId: 'manual', title: 'Senior Designer - Branding', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-18' },

  // MetaLab (Victoria, Canada)
  { id: 'metalab-executive-design-director-brand-product-experience', firmId: 'metalab', title: 'Executive Design Director (Brand, Product & Experience)', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-09' },
  { id: 'metalab-design-lead', firmId: 'metalab', title: 'Design Lead', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-06-09' },
  { id: 'metalab-principal-product-designer', firmId: 'metalab', title: 'Principal Product Designer', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-06-09' },
  { id: 'metalab-brand-director', firmId: 'metalab', title: 'Brand Director', discipline: 'Brand Designer', seniority: 'Head of', postedAt: '2026-06-09' },
  { id: 'metalab-design-director', firmId: 'metalab', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-09' },
  { id: 'metalab-ai-native-product-designer', firmId: 'metalab', title: 'AI Native Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'metalab-motion-design-specialist', firmId: 'metalab', title: 'Motion Design Specialist', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Sid Lee (Montreal, Canada)
  { id: 'sid-lee-designer-graphique-graphic-designer', firmId: 'sid-lee', title: 'Designer Graphique - Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'sid-lee-directeur-trice-artistique-art-director-montreal', firmId: 'sid-lee', title: 'Directeur.trice Artistique - Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'sid-lee-directeur-trice-artistique-senior-senior-art-director', firmId: 'sid-lee', title: 'Directeur.trice Artistique Senior - Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'sid-lee-directeur-trice-artistique-contenu-art-director-content', firmId: 'sid-lee', title: 'Directeur.trice artistique, contenu - Art Director, Content', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'sid-lee-equipe-creative-junior-jr-creative-team', firmId: 'sid-lee', title: 'Equipe Creative Junior - Jr. Creative Team', discipline: 'Visual Designer', seniority: 'Junior', postedAt: '2026-06-09' },
  { id: 'sid-lee-motion-designer-generalist-3d-motion-designer-3d-generalist', firmId: 'sid-lee', title: 'Motion Designer/Generaliste 3D - Motion Designer/3D Generalist', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'sid-lee-designer-ui-ui-designer', firmId: 'sid-lee', title: 'Designer UI - UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'sid-lee-creative-director-ny', firmId: 'sid-lee', title: 'Creative Director, NY', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-09' },
  { id: 'sid-lee-design-director-global-task-force', firmId: 'sid-lee', title: 'Design Director - Global Task Force', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-09' },
  { id: 'sid-lee-creative-team', firmId: 'sid-lee', title: 'Creative Team', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Method (Sydney)
  { id: 'method-senior-product-designer', firmId: 'method', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-18' },

  // For The People (Sydney)
  { id: 'for-the-people-design-director', firmId: 'for-the-people', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-09' },

  // Frontify Studio (Zurich)
  { id: 'frontify-creative-principal-product-designer-design-systems', firmId: 'frontify-creative', title: 'Principal Product Designer - Design Systems', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-06-18' },
  { id: 'frontify-creative-principal-product-designer-group-guidelines-finder', firmId: 'frontify-creative', title: 'Principal Product Designer - Group Guidelines & Finder', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-06-18' },
  { id: 'frontify-creative-senior-product-designer', firmId: 'frontify-creative', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-18' },
  { id: 'frontify-creative-director-product-design', firmId: 'frontify-creative', title: 'Director, Product Design', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-18' },

  // ----------------------------------------------------------------
  // Engineering & IT consultancies
  // ----------------------------------------------------------------

  // AFRY (Sweden)
  { id: 'afry-stockholm-ux-ui-designer', firmId: 'afry-stockholm', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'afry-gothenburg-experienced-visualization-and-graphical-designer-lead', firmId: 'afry-gothenburg', title: 'Experienced Visualization and Graphical Designer Lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-05-22' },

  // Nexer Group (Gothenburg)
  { id: 'nexer-gothenburg-erfaren-service-designer-till-nexer-maverick', firmId: 'nexer-gothenburg', title: 'Erfaren Service Designer till Nexer Maverick', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-04-07' },

  // Knowit
  { id: 'knowit-stockholm-ux-lead-till-nordens-storsta-digitala-byra', firmId: 'knowit-stockholm', title: 'UX Lead till Nordens största digitala byrå', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-18' },
  { id: 'knowit-oslo-senior-ux-designere-til-innovative-og-samfunnsnyttige-losninger', firmId: 'knowit-oslo', title: 'Senior UX-Designere til innovative og samfunnsnyttige løsninger', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'knowit-oslo-engasjerte-ux-designere-til-givende-og-samfunnsnyttige-innovasjonsprosjekter', firmId: 'knowit-oslo', title: 'Engasjerte UX-designere til givende og samfunnsnyttige innovasjonsprosjekter', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Tietoevry
  { id: 'tietoevry-helsinki-junior-ux-designer-tietoevry-create-m-f-d', firmId: 'tietoevry-helsinki', title: 'Junior UX Designer - Tietoevry Create (m/f/d)', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-06-09' },
  { id: 'tietoevry-stockholm-ux-ui-designer-tieto-banktech-m-f-d', firmId: 'tietoevry-stockholm', title: 'UX/UI Designer - Tieto Banktech (m/f/d)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-03-06' },
  { id: 'tietoevry-stockholm-senior-ux-ui-designer-tietoevry-tech-services-sweden', firmId: 'tietoevry-stockholm', title: 'Senior UX/UI Designer - Tietoevry Tech Services Sweden', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-18' },

  // Visma (Oslo)
  { id: 'visma-oslo-ux-ui-designer', firmId: 'visma-oslo', title: 'UX/UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'visma-oslo-product-designer', firmId: 'visma-oslo', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Cognizant
  { id: 'cognizant-london-senior-product-designer', firmId: 'cognizant-london', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'cognizant-newyork-digital-product-designer', firmId: 'cognizant-newyork', title: 'Digital Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-08' },

  // Infosys WongDoody (London)
  { id: 'infosys-wongdoody-london-ux-director', firmId: 'infosys-wongdoody-london', title: 'UX Director', discipline: 'UX Designer', seniority: 'Head of', postedAt: '2026-06-18' },
  { id: 'infosys-wongdoody-london-ux-lead', firmId: 'infosys-wongdoody-london', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-09' },
  { id: 'infosys-wongdoody-london-service-design-lead', firmId: 'infosys-wongdoody-london', title: 'Service Design Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-18' },
  { id: 'infosys-wongdoody-london-creative-director-visual-design', firmId: 'infosys-wongdoody-london', title: 'Creative Director - Visual Design', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-02-23' },
  { id: 'infosys-wongdoody-london-product-designer', firmId: 'infosys-wongdoody-london', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // ----------------------------------------------------------------
  // Global enterprise consultancies
  // ----------------------------------------------------------------

  // Accenture Song
  { id: 'accenture-song-london-digital-product-designer', firmId: 'accenture-song-london', title: 'Digital Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-18' },
  { id: 'accenture-song-dublin-design-system-specialist-ux-ui', firmId: 'accenture-song-dublin', title: 'Design System Specialist - UX/UI', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Deloitte Digital
  { id: 'deloitte-digital-newyork-senior-ux-designer-nyc', firmId: 'deloitte-digital-newyork', title: 'Senior UX Designer NYC', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'deloitte-digital-london-deloitte-digital-ux-designer-consultant-london', firmId: 'deloitte-digital-london', title: 'Deloitte Digital UX Designer - Consultant, London', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'deloitte-digital-london-ux-designer-consultant-innovation-solutions-risk-advisory-london', firmId: 'deloitte-digital-london', title: 'UX Designer Consultant - Innovation Solutions, Risk Advisory, London', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'deloitte-digital-london-experience-designer-service-designer-defence-and-security-london', firmId: 'deloitte-digital-london', title: 'Experience Designer / Service Designer, Defence and Security, London', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'deloitte-digital-stockholm-ux-designer-to-deloitte-digital', firmId: 'deloitte-digital-stockholm', title: 'UX Designer to Deloitte Digital', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-02-20' },

  // IDEO
  { id: 'ideo-sanfrancisco-senior-visual-communication-designer', firmId: 'ideo-sanfrancisco', title: 'Senior Visual Communication Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-18' },
  { id: 'ideo-tokyo-interaction-designer', firmId: 'ideo-tokyo', title: 'Interaction Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // McKinsey Design
  { id: 'mckinsey-design-newyork-senior-user-experience-designer', firmId: 'mckinsey-design-newyork', title: 'Senior User Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'mckinsey-design-stockholm-senior-designer', firmId: 'mckinsey-design-stockholm', title: 'Senior Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-18' },

  // Designit
  { id: 'designit-munich-junior-ui-ux-designer', firmId: 'designit-munich', title: 'Junior UI/UX Designer', discipline: 'UI Designer', seniority: 'Junior', postedAt: '2026-06-09' },

  // Frog Design
  { id: 'frog-sanfrancisco-senior-service-designer', firmId: 'frog-sanfrancisco', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'frog-sanfrancisco-sr-design-technologist', firmId: 'frog-sanfrancisco', title: 'Sr. Design Technologist', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'frog-london-creative-director-brand', firmId: 'frog-london', title: 'Creative Director, Brand', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-09' },
  { id: 'frog-london-midweight-product-designer', firmId: 'frog-london', title: 'Midweight Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'frog-munich-senior-experience-designer', firmId: 'frog-munich', title: 'Senior Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },

  // IBM iX (New York)
  { id: 'ibm-ix-newyork-associate-designer-2026', firmId: 'ibm-ix-newyork', title: 'Associate Designer 2026', discipline: 'UI Designer', seniority: 'Junior', postedAt: '2026-01-10' },

  // Publicis Sapient (London)
  { id: 'publicis-sapient-london-senior-ux-designer', firmId: 'publicis-sapient-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-18' },

  // Sopra Steria (Paris)
  { id: 'sopra-steria-paris-ux-ui-designer-confirme-e-editeur-de-logiciels-ile-de-france', firmId: 'sopra-steria-paris', title: 'UX/UI Designer confirme/e - Editeur de logiciels - Ile-de-France', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'sopra-steria-paris-lead-ux-ui-designer-aeroline-ile-de-france', firmId: 'sopra-steria-paris', title: 'Lead UX/UI Designer - Aeroline - Ile-de-France', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2025-11-14' },

  // ----------------------------------------------------------------
  // Nordic IT & enterprise firms
  // ----------------------------------------------------------------

  // HiQ (Stockholm / Malmö)
  { id: 'hiq-ui-designer', firmId: 'hiq', title: 'UI-Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-18' },
  { id: 'hiq-ux-designer-till-hiq-stockholm', firmId: 'hiq', title: 'UX-Designer till HiQ Stockholm', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-18' },
  { id: 'hiq-service-designer-till-tvarfunktionellt-team', firmId: 'hiq', title: 'Service Designer till tvärfunktionellt team', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-18' },
  { id: 'hiq-ux-designer', firmId: 'hiq', title: 'UX-Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-18' },

  // Telia (Stockholm)
  { id: 'telia-ux-designer', firmId: 'telia', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-18' },

  // Fujitsu Launchpad (Tokyo)
  { id: 'fujitsu-tokyo-visual-designer', firmId: 'fujitsu-tokyo', title: 'Visual Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-18' },
  { id: 'fujitsu-tokyo-product-designer', firmId: 'fujitsu-tokyo', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-18' },

  // Consid (Jönköping / Stockholm)
  { id: 'consid-art-director', firmId: 'consid', title: 'Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2025-12-10' },

  // twoday (Oslo)
  { id: 'twoday-ux-designer', firmId: 'twoday', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-18' },

  // Nitor (Helsinki)
  { id: 'nitor-senior-ux-designer', firmId: 'nitor', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-18' },
  { id: 'nitor-senior-digital-designer', firmId: 'nitor', title: 'Senior Digital Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-18' },

  // Knightec (Stockholm / Gothenburg)
  { id: 'knightec-senior-interaktionsdesigner', firmId: 'knightec', title: 'Senior Interaktionsdesigner', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-04-08' },
  { id: 'knightec-ux-ui-designer', firmId: 'knightec', title: 'UX/UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-03-11' },

  // Prevas (Västerås / Stockholm)
  { id: 'prevas-ux-designer', firmId: 'prevas', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-18' },

  // Omegapoint (Stockholm)
  { id: 'omegapoint-ux-designer', firmId: 'omegapoint', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-18' },

  // Castra (Gothenburg)
  { id: 'castra-vi-soker-en-erfaren-ux-designer', firmId: 'castra', title: 'Vi söker en erfaren UX-designer!', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2025-03-21' },

  // Softhouse (Malmö)
  { id: 'softhouse-ux-ui-designer-till-softhouse-smaland', firmId: 'softhouse', title: 'UX/UI-designer till Softhouse Småland', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2024-11-25' },

  // H&M (Stockholm)
  { id: 'hm-digital-experience-designer-ux', firmId: 'hm', title: 'Digital Experience Designer (UX)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-18' },
  { id: 'hm-ux-designer-senior-level', firmId: 'hm', title: 'UX Designer (Senior Level)', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-18' },
  { id: 'hm-digital-product-designer-ux-assortment-product-development', firmId: 'hm', title: 'Digital Product Designer (UX) - Assortment & Product Development', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-18' },

  // Centigo (Stockholm)
  { id: 'centigo-senior-ux-designer', firmId: 'centigo', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-18' },

  // Forefront Consulting (Stockholm)
  { id: 'forefront-tjanstedesigner-service-designer', firmId: 'forefront', title: 'Tjänstedesigner (Service Designer)', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-18' },

  // ----------------------------------------------------------------
  // Kept from previous refresh — careers page unreachable on 2026-06-18
  // ----------------------------------------------------------------

  // b3.se — careers page returned 403; keeping prior entry
  { id: 'j-97', firmId: 'b3', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },
];
