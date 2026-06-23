import type { Discipline, Seniority } from './taxonomy';

/** ISO date stamped by the jobs-refresher pipeline on each successful run.
 *  Surfaced in the app footer so users can see how fresh the listings are.
 *  Rewritten in-place by the refresh script; do not edit by hand. */
export const JOBS_LAST_UPDATED = '2026-06-23';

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
  // Live-scraped — 2026-06-23 refresh
  // ----------------------------------------------------------------

  // BVD (Stockholm)
  { id: 'bvd-we-are-hiring-3d-motion-designer', firmId: 'bvd', title: '3D & Motion Designer', discipline: 'CG Generalist', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'bvd-we-are-hiring-motion-designer', firmId: 'bvd', title: 'Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // ACNE Studios Creative (Stockholm)
  { id: 'acne-junior-digital-designer', firmId: 'acne', title: 'Junior Digital Designer', discipline: 'UI Designer', seniority: 'Junior', postedAt: '2026-06-23' },

  // Kurppa Hosk (Stockholm)
  { id: 'kurppa-hosk-packaging-industrial-designer', firmId: 'kurppa-hosk', title: 'Packaging/Industrial Designer', discipline: 'Industrial Designer', seniority: 'Mid', postedAt: '2026-06-23' },

  // Bakken & Bæck (Oslo)
  { id: 'bakken-baeck-lead-product-designer', firmId: 'bakken-baeck', title: 'Lead Product Designer', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-06-09' },
  { id: 'bakken-baeck-product-designer', firmId: 'bakken-baeck', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'bakken-baeck-senior-brand-designer', firmId: 'bakken-baeck', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-03' },
  { id: 'bakken-baeck-senior-motion-designer', firmId: 'bakken-baeck', title: 'Senior Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-06-23' },
  { id: 'bakken-baeck-digital-design-lead', firmId: 'bakken-baeck', title: 'Digital Design Lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-06-23' },
  { id: 'bakken-baeck-creative-lead', firmId: 'bakken-baeck', title: 'Creative Lead', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-06-23' },

  // Kontrapunkt (Copenhagen)
  { id: 'kontrapunkt-concept-designer', firmId: 'kontrapunkt', title: 'Concept Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-06-23' },

  // Wolff Olins (London)
  { id: 'wolff-olins-senior-designer', firmId: 'wolff-olins', title: 'Senior Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-23' },
  { id: 'wolff-olins-design-director-ny', firmId: 'wolff-olins', title: 'Design Director (NY)', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-23' },

  // DN&Co (London)
  { id: 'dn-co-senior-brand-and-motion-designer', firmId: 'dn-co', title: 'Senior Brand and Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-06-23' },

  // Moving Brands (London)
  { id: 'moving-brands-designer', firmId: 'moving-brands', title: 'Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-06-23' },

  // The Mill (London)
  { id: 'the-mill-designer-animator', firmId: 'the-mill', title: 'Designer/Animator', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-23' },

  // Mutabor (Hamburg)
  { id: 'mutabor-art-director-interior-design-retail-design-f-m-d', firmId: 'mutabor', title: 'Art Director Interior Design / Retail Design (f/m/d)', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'mutabor-art-director-corporate-identity-f-m-d', firmId: 'mutabor', title: 'Art Director - Corporate Identity (f/m/d)', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'mutabor-art-director-design-f-m-d', firmId: 'mutabor', title: 'Art Director Design (f/m/d)', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'mutabor-junior-art-director-digital-f-m-d', firmId: 'mutabor', title: 'Junior Art Director Digital (f/m/d)', discipline: 'Art Director', seniority: 'Junior', postedAt: '2026-06-09' },
  { id: 'mutabor-senior-motion-designer-f-m-d', firmId: 'mutabor', title: 'Senior Motion Designer (f/m/d)', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-06-23' },

  // Edenspiekermann (Berlin)
  { id: 'edenspiekermann-senior-ui-ux-designer-m-f-x', firmId: 'edenspiekermann', title: 'Senior UI/UX Designer (m/f/x)', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'edenspiekermann-senior-interaction-designer', firmId: 'edenspiekermann', title: 'Senior Interaction Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'edenspiekermann-senior-designer-m-f-d', firmId: 'edenspiekermann', title: 'Senior Designer (m/f/d)', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'edenspiekermann-ui-ux-designer-m-f-x-berlin', firmId: 'edenspiekermann', title: 'UI/UX Designer (m/f/x) - Berlin', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Random Studio (Amsterdam)
  { id: 'random-studio-creative-lead', firmId: 'random-studio', title: 'Creative Lead', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-06-09' },
  { id: 'random-studio-ux-lead', firmId: 'random-studio', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-09' },
  { id: 'random-studio-medior-graphic-designer', firmId: 'random-studio', title: 'Medior Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'random-studio-senior-spatial-designer', firmId: 'random-studio', title: 'Senior Spatial Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-23' },

  // Collins (New York)
  { id: 'collins-senior-designer-ny-sf', firmId: 'collins', title: 'Senior Designer / NY + SF', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-09' },

  // Mother Design
  { id: 'mother-design-creative-director', firmId: 'mother-design', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'mother-design-senior-branding-designer-london', firmId: 'mother-design', title: 'Senior Branding Designer - London', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-09' },

  // Gretel (New York)
  { id: 'gretel-senior-designer-231110', firmId: 'gretel', title: 'Senior Designer (231110)', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-09' },

  // Instrument (Portland)
  { id: 'instrument-creative-director', firmId: 'instrument', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'instrument-associate-creative-director', firmId: 'instrument', title: 'Associate Creative Director', discipline: 'Creative Director', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'instrument-associate-design-director-contract', firmId: 'instrument', title: 'Associate Design Director (Contract)', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'instrument-brand-visual-designer-join-our-freelance-roster', firmId: 'instrument', title: 'Brand/Visual Designer (Join Our Freelance Roster)', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // MetaLab (Victoria, Canada)
  { id: 'metalab-executive-design-director-brand-product', firmId: 'metalab', title: 'Executive Design Director (Brand & Product)', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-09' },
  { id: 'metalab-design-lead', firmId: 'metalab', title: 'Design Lead', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-06-09' },
  { id: 'metalab-principal-product-designer', firmId: 'metalab', title: 'Principal Product Designer', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-06-09' },
  { id: 'metalab-brand-director', firmId: 'metalab', title: 'Brand Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'metalab-design-director', firmId: 'metalab', title: 'Design Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'metalab-ai-native-product-designer', firmId: 'metalab', title: 'AI Native Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'metalab-ai-native-sr-product-designer', firmId: 'metalab', title: 'AI Native Sr. Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-05-21' },
  { id: 'metalab-senior-product-designer', firmId: 'metalab', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'metalab-principal-brand-designer', firmId: 'metalab', title: 'Principal Brand Designer', discipline: 'Brand Designer', seniority: 'Principal', postedAt: '2026-06-09' },
  { id: 'metalab-brand-designer', firmId: 'metalab', title: 'Brand Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'metalab-senior-brand-designer-marketing', firmId: 'metalab', title: 'Senior Brand Designer (Marketing)', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-09' },

  // Sid Lee (Montreal, Canada)
  { id: 'sid-lee-designer-graphique-graphic-designer', firmId: 'sid-lee', title: 'Designer Graphique - Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'sid-lee-directeur-trice-artistique-senior-senior-art-director', firmId: 'sid-lee', title: 'Directeur.trice Artistique Senior - Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'sid-lee-creative-team', firmId: 'sid-lee', title: 'Creative Team', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'sid-lee-creative-director-ny', firmId: 'sid-lee', title: 'Creative Director, NY', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-09' },

  // Method (Sydney)
  { id: 'method-senior-product-designer', firmId: 'method', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-23' },

  // For The People (Sydney)
  { id: 'for-the-people-design-director', firmId: 'for-the-people', title: 'Design Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-09' },

  // Frontify Studio (Zurich)
  { id: 'frontify-creative-director-product-design', firmId: 'frontify-creative', title: 'Director, Product Design', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2025-11-23' },
  { id: 'frontify-creative-principal-product-designer-group-guidelines-finder', firmId: 'frontify-creative', title: 'Principal Product Designer - Group Guidelines & Finder', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-06-23' },
  { id: 'frontify-creative-principal-product-designer-design-systems', firmId: 'frontify-creative', title: 'Principal Product Designer - Design Systems', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2025-08-11' },
  { id: 'frontify-creative-senior-product-designer', firmId: 'frontify-creative', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-23' },
  { id: 'frontify-creative-senior-designer', firmId: 'frontify-creative', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-23' },
  { id: 'frontify-creative-ui-designer-platform', firmId: 'frontify-creative', title: 'UI Designer (Platform)', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-23' },

  // AFRY (Sweden)
  { id: 'afry-stockholm-ux-ui-designer', firmId: 'afry-stockholm', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'afry-gothenburg-experienced-visualization-and-graphical-designer-lead', firmId: 'afry-gothenburg', title: 'Experienced Visualization and Graphical Designer Lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-05-22' },

  // Nexer Group (Gothenburg)
  { id: 'nexer-gothenburg-erfaren-service-designer-till-nexer-maverick', firmId: 'nexer-gothenburg', title: 'Erfaren Service Designer till Nexer Maverick', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-04-07' },

  // Knowit (Stockholm)
  { id: 'knowit-stockholm-ux-designer', firmId: 'knowit-stockholm', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-23' },
  { id: 'knowit-stockholm-ux-lead-till-nordens-storsta-digitala-byra', firmId: 'knowit-stockholm', title: 'UX Lead till Nordens storsta digitala byra', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-23' },

  // Knowit (Oslo)
  { id: 'knowit-oslo-senior-ux-designere-til-innovative-og-samfunnsnyttige-losninger', firmId: 'knowit-oslo', title: 'Senior UX-Designere til innovative og samfunnsnyttige losninger', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'knowit-oslo-engasjerte-ux-designere-til-givende-og-samfunnsnyttige-innovasjonsprosjekter', firmId: 'knowit-oslo', title: 'Engasjerte UX-designere til givende og samfunnsnyttige innovasjonsprosjekter', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Tietoevry
  { id: 'tietoevry-helsinki-junior-ux-designer-tietoevry-create-m-f-d', firmId: 'tietoevry-helsinki', title: 'Junior UX Designer - Tietoevry Create (m/f/d)', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-06-09' },
  { id: 'tietoevry-stockholm-ux-ui-designer-tieto-banktech-m-f-d', firmId: 'tietoevry-stockholm', title: 'UX/UI Designer - Tieto Banktech (m/f/d)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-03-06' },

  // Visma (Oslo)
  { id: 'visma-oslo-ux-ui-designer', firmId: 'visma-oslo', title: 'UX/UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'visma-oslo-product-designer', firmId: 'visma-oslo', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Cognizant
  { id: 'cognizant-london-senior-product-designer', firmId: 'cognizant-london', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'cognizant-newyork-digital-product-designer', firmId: 'cognizant-newyork', title: 'Digital Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-08' },

  // Infosys WongDoody (London)
  { id: 'infosys-wongdoody-london-ux-lead', firmId: 'infosys-wongdoody-london', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-09' },
  { id: 'infosys-wongdoody-london-design-lead', firmId: 'infosys-wongdoody-london', title: 'Design Lead', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-06-09' },
  { id: 'infosys-wongdoody-london-creative-director-visual-design', firmId: 'infosys-wongdoody-london', title: 'Creative Director - Visual Design', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-02-23' },
  { id: 'infosys-wongdoody-london-product-designer', firmId: 'infosys-wongdoody-london', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Deloitte Digital
  { id: 'deloitte-digital-london-deloitte-digital-ux-designer-consultant-london', firmId: 'deloitte-digital-london', title: 'Deloitte Digital UX Designer - Consultant, London', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'deloitte-digital-london-ux-designer-consultant-innovation-solutions-risk-advisory-london', firmId: 'deloitte-digital-london', title: 'UX Designer Consultant - Innovation Solutions, Risk Advisory, London', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'deloitte-digital-london-experience-designer-service-designer-defence-and-security-london', firmId: 'deloitte-digital-london', title: 'Experience Designer / Service Designer, Defence and Security, London', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'deloitte-digital-london-consultant-ux-designer-london', firmId: 'deloitte-digital-london', title: 'Consultant UX Designer London', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-23' },
  { id: 'deloitte-digital-stockholm-ux-designer-to-deloitte-digital', firmId: 'deloitte-digital-stockholm', title: 'UX Designer to Deloitte Digital', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-02-20' },

  // IDEO
  { id: 'ideo-sanfrancisco-interaction-designer', firmId: 'ideo-sanfrancisco', title: 'Interaction Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-23' },
  { id: 'ideo-london-interaction-designer', firmId: 'ideo-london', title: 'Interaction Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-23' },
  { id: 'ideo-london-senior-communications-designer', firmId: 'ideo-london', title: 'Senior Communications Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-16' },
  { id: 'ideo-tokyo-interaction-designer', firmId: 'ideo-tokyo', title: 'Interaction Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // McKinsey Design
  { id: 'mckinsey-design-newyork-senior-user-experience-designer', firmId: 'mckinsey-design-newyork', title: 'Senior User Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'mckinsey-design-stockholm-senior-designer', firmId: 'mckinsey-design-stockholm', title: 'Senior Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },

  // Designit (Munich)
  { id: 'designit-munich-junior-ui-ux-designer', firmId: 'designit-munich', title: 'Junior UI/UX Designer', discipline: 'UI Designer', seniority: 'Junior', postedAt: '2026-06-09' },

  // Frog Design
  { id: 'frog-sanfrancisco-sr-design-technologist', firmId: 'frog-sanfrancisco', title: 'Sr. Design Technologist', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },

  // IBM iX (New York)
  { id: 'ibm-ix-newyork-associate-designer-2026', firmId: 'ibm-ix-newyork', title: 'Associate Designer 2026', discipline: 'UI Designer', seniority: 'Junior', postedAt: '2026-01-10' },

  // Publicis Sapient
  { id: 'publicis-sapient-newyork-associate-design-director-ui', firmId: 'publicis-sapient-newyork', title: 'Associate Design Director - UI', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2025-05-17' },
  { id: 'publicis-sapient-newyork-ui-designer', firmId: 'publicis-sapient-newyork', title: 'UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-23' },
  { id: 'publicis-sapient-london-senior-ux-designer', firmId: 'publicis-sapient-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-23' },
  { id: 'publicis-sapient-london-ux-ui-designer-saas', firmId: 'publicis-sapient-london', title: 'UX/UI Designer - SaaS', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-23' },

  // EY Doberman New York (now EY Studio+)
  { id: 'ey-doberman-newyork-studio-experience-designer-senior-ux-ui-human-ai-experiences', firmId: 'ey-doberman-newyork', title: 'Studio+ Experience Designer, Senior - UX/UI, Human + AI Experiences', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-04-15' },
  { id: 'ey-doberman-newyork-studio-experience-design-director-manager-ux-ui-human-ai-experiences', firmId: 'ey-doberman-newyork', title: 'Studio+ Experience Design Director, Manager - UX/UI, Human + AI Experiences', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-03-17' },

  // Sopra Steria (Paris)
  { id: 'sopra-steria-paris-ux-ui-designer-confirme-e-editeur-de-logiciels-ile-de-france', firmId: 'sopra-steria-paris', title: 'UX/UI Designer confirme/e - Editeur de logiciels - Ile-de-France', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'sopra-steria-paris-ux-designer-confirme-defense-securite-ile-de-france', firmId: 'sopra-steria-paris', title: 'UX Designer confirme - Defense & Securite - Ile-de-France', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-23' },

  // Consid (Jonkoping)
  { id: 'consid-ux-designer-sodertalje-nykoping', firmId: 'consid', title: 'UX-designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-23' },
  { id: 'consid-senior-ux-writer-content-designer', firmId: 'consid', title: 'Senior UX-writer / Content Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-23' },

  // Nitor (Helsinki)
  { id: 'nitor-senior-ux-designer', firmId: 'nitor', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-23' },
  { id: 'nitor-senior-digital-designer', firmId: 'nitor', title: 'Senior Digital Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-23' },

  // Telia (Stockholm)
  { id: 'telia-ux-designer', firmId: 'telia', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-23' },
  { id: 'telia-ux-ui-designer', firmId: 'telia', title: 'UX/UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-23' },

  // Knightec (Stockholm)
  { id: 'knightec-ux-ui-designer', firmId: 'knightec', title: 'UX/UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-03-11' },
  { id: 'knightec-senior-interaktionsdesigner', firmId: 'knightec', title: 'Senior Interaktionsdesigner', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-04-08' },
  { id: 'knightec-service-designer', firmId: 'knightec', title: 'Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-03-11' },

  // H&M (Stockholm)
  { id: 'hm-digital-experience-designer-ux', firmId: 'hm', title: 'Digital Experience Designer (UX)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-23' },

  // Techseed (Stockholm)
  { id: 'techseed-ux-ui-service-and-business-designer', firmId: 'techseed', title: 'UX/UI-, Service- and Business Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-23' },

  // Castra (Gothenburg)
  { id: 'castra-vi-soker-en-erfaren-ux-designer', firmId: 'castra', title: 'Vi soker en erfaren UX-designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2025-03-21' },

  // TogetherTech (Stockholm)
  { id: 'togethertech-senior-ux-designer', firmId: 'togethertech', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-23' },

  // ----------------------------------------------------------------
  // Kept from previous refresh — careers pages unreachable on 2026-06-23
  // ----------------------------------------------------------------

  // snask.com — no careers page found (403)
  { id: 'j-4', firmId: 'snask', title: 'Lead Brand Designer', discipline: 'Brand Designer', seniority: 'Lead', postedAt: '2026-06-06' },

  // thisisbond.com — no careers/jobs page found (403)
  { id: 'j-9', firmId: 'bond', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'j-10', firmId: 'bond', title: 'Brand Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-06-01' },

  // kurppa.fi — JS-only site, no listings extractable
  { id: 'j-11', firmId: 'kurppa', title: 'Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-04' },

  // latigre.net — site returns 403
  { id: 'j-32', firmId: 'la-tigre', title: 'Visual Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-05' },

  // charactersf.com — site not accessible (403)
  { id: 'j-40', firmId: 'character-sf', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-05' },

  // ueno.co — 403 on all careers paths; agency acquired by Twitter/X 2021
  { id: 'j-45', firmId: 'ueno', title: 'Senior UI Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-03' },

  // b3.se — careers portal returns 403
  { id: 'j-97', firmId: 'b3', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-06' },

  // advania.com — careers portal returns 403
  { id: 'j-104', firmId: 'advania-reykjavik', title: 'Senior UI Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-04' },
];

// suppress unused-variable warnings for helpers kept per pipeline convention
void today; void daysAgo; void hoursAgo;
