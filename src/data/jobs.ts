import type { Discipline, Seniority } from './taxonomy';

/** ISO date stamped by the jobs-refresher pipeline on each successful run.
 *  Surfaced in the app footer so users can see how fresh the listings are.
 *  Rewritten in-place by the refresh script; do not edit by hand. */
export const JOBS_LAST_UPDATED = '2026-05-24';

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
  // Stockholm
  { id: 'bvd-3d-motion-designer', firmId: 'bvd', title: '3D & Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-05-24' },
  { id: 'bvd-motion-designer', firmId: 'bvd', title: 'Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-05-24' },
  { id: 'kurppa-hosk-junior-digital-designer', firmId: 'kurppa-hosk', title: 'Junior Digital Designer', discipline: 'Visual Designer', seniority: 'Junior', postedAt: '2026-05-24' },
  { id: 'kurppa-hosk-senior-digital-designer', firmId: 'kurppa-hosk', title: 'Senior Digital Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-24' },
  { id: 'goodbye-kansas-realtime-fx-artist', firmId: 'goodbye-kansas', title: 'Realtime FX Artist', discipline: 'CG Generalist', seniority: 'Mid', postedAt: '2026-05-24' },

  // Helsinki (kurppa.fi unreachable - keeping existing entry)
  { id: 'j-11', firmId: 'kurppa', title: 'Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: daysAgo(5) },

  // Oslo
  { id: 'bakken-baeck-lead-product-designer', firmId: 'bakken-baeck', title: 'Lead Product Designer', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-05-24' },
  { id: 'bakken-baeck-product-designer', firmId: 'bakken-baeck', title: 'Product Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-24' },
  { id: 'bakken-baeck-senior-brand-designer', firmId: 'bakken-baeck', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-24' },
  // heydays absorbed into Kurppa Hosk - standalone page unreachable, keeping existing entry
  { id: 'j-14', firmId: 'heydays', title: 'Brand Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: daysAgo(6) },

  // Copenhagen (e-types SPA rendered no extractable content - keeping existing entry)
  { id: 'j-15', firmId: 'e-types', title: 'Type Designer', discipline: 'Type Designer', seniority: 'Senior', postedAt: daysAgo(3) },

  // London agencies
  { id: 'wolff-olins-senior-designer', firmId: 'wolff-olins', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-24' },
  { id: 'wolff-olins-ny-design-director', firmId: 'wolff-olins', title: '(NY) Design Director', discipline: 'Art Director', seniority: 'Head of', postedAt: '2026-05-24' },
  { id: 'wolff-olins-ny-creative-director', firmId: 'wolff-olins', title: '(NY) Creative Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-24' },
  { id: 'wolff-olins-associate-creative-director', firmId: 'wolff-olins', title: 'Associate Creative Director', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-05-24' },
  { id: 'dn-co-senior-brand-and-motion-designer', firmId: 'dn-co', title: 'Senior Brand and Motion Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-24' },
  { id: 'dn-co-design-director', firmId: 'dn-co', title: 'Design Director', discipline: 'Art Director', seniority: 'Head of', postedAt: '2026-05-24' },
  { id: 'mpc-lead-vfx-concept-artist', firmId: 'mpc', title: 'Lead VFX Concept Artist', discipline: 'Concept Artist', seniority: 'Lead', postedAt: '2026-05-24' },
  { id: 'mpc-senior-cg-generalist', firmId: 'mpc', title: 'Senior CG Generalist', discipline: 'CG Generalist', seniority: 'Senior', postedAt: '2026-05-24' },
  { id: 'mpc-3d-generalists', firmId: 'mpc', title: '3D Generalists', discipline: 'CG Generalist', seniority: 'Mid', postedAt: '2026-05-24' },

  // Germany
  { id: 'mutabor-junior-art-director-digital', firmId: 'mutabor', title: 'Junior Art Director Digital (f/m/d)', discipline: 'Art Director', seniority: 'Junior', postedAt: '2026-05-24' },
  { id: 'mutabor-creative-director-schwerpunkt-fmcg', firmId: 'mutabor', title: 'Creative Director (m/w/d) - Schwerpunkt FMCG', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-24' },
  { id: 'mutabor-art-director-interior-design-retail-design', firmId: 'mutabor', title: 'Art Director Interior Design / Retail Design (f/m/d)', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-05-24' },
  { id: 'mutabor-art-director-corporate-identity', firmId: 'mutabor', title: 'Art Director - Corporate Identity (f/m/d)', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-05-24' },
  { id: 'edenspiekermann-senior-brand-visual-designer', firmId: 'edenspiekermann', title: 'Senior Brand / Visual Designer (m/f/x)', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-24' },
  { id: 'edenspiekermann-senior-ui-ux-designer', firmId: 'edenspiekermann', title: 'Senior UI/UX Designer (m/f/x)', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2025-12-22' },
  { id: 'edenspiekermann-ui-ux-designer-berlin', firmId: 'edenspiekermann', title: 'UI/UX Designer (m/f/x) - Berlin', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-24' },
  { id: 'edenspiekermann-ui-ux-designer-leipzig', firmId: 'edenspiekermann', title: 'UI/UX Designer (m/f/x) - Leipzig', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-24' },
  { id: 'edenspiekermann-senior-designer', firmId: 'edenspiekermann', title: 'Senior Designer (m/f/d)', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-24' },
  { id: 'edenspiekermann-senior-interaction-designer', firmId: 'edenspiekermann', title: 'Senior Interaction Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-24' },

  // Netherlands
  { id: 'random-studio-medior-graphic-designer', firmId: 'random-studio', title: 'Medior Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-24' },
  { id: 'random-studio-senior-creative-lead', firmId: 'random-studio', title: 'Senior Creative Lead', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-05-24' },

  // United States
  { id: 'instrument-creative-director', firmId: 'instrument', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-24' },
  { id: 'instrument-executive-creative-director', firmId: 'instrument', title: 'Executive Creative Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-24' },
  // mother-design careers page unreachable - keeping existing entry
  { id: 'j-35', firmId: 'mother-design', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: daysAgo(3) },
  // gretel site returning errors - keeping existing entry
  { id: 'j-36', firmId: 'gretel', title: 'Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: daysAgo(6) },
  { id: 'metalab-executive-design-director-brand-product', firmId: 'metalab', title: 'Executive Design Director (Brand & Product)', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-24' },
  { id: 'metalab-design-lead', firmId: 'metalab', title: 'Design Lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-05-24' },
  { id: 'metalab-principal-product-designer', firmId: 'metalab', title: 'Principal Product Designer', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-05-24' },
  { id: 'metalab-brand-director', firmId: 'metalab', title: 'Brand Director', discipline: 'Brand Designer', seniority: 'Head of', postedAt: '2026-05-24' },
  { id: 'metalab-senior-designer-brand-marketing', firmId: 'metalab', title: 'Senior Designer (Brand & Marketing)', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-24' },
  { id: 'metalab-principal-brand-designer', firmId: 'metalab', title: 'Principal Brand Designer', discipline: 'Brand Designer', seniority: 'Principal', postedAt: '2026-05-24' },
  { id: 'metalab-design-director', firmId: 'metalab', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-24' },
  { id: 'metalab-ai-native-product-designer', firmId: 'metalab', title: 'AI Native Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-24' },
  { id: 'metalab-motion-design-specialist', firmId: 'metalab', title: 'Motion Design Specialist', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-05-24' },
  // character-sf site down - keeping existing entry
  { id: 'j-40', firmId: 'character-sf', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: daysAgo(4) },
  // for-the-people no working careers URL found - keeping existing entry
  { id: 'j-44', firmId: 'for-the-people', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: daysAgo(5) },
  // ueno no careers page - keeping existing entry
  { id: 'j-45', firmId: 'ueno', title: 'Senior UI Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: daysAgo(6) },

  // Canada
  { id: 'sid-lee-art-director', firmId: 'sid-lee', title: 'Directeur.trice Artistique - Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-05-24' },
  { id: 'sid-lee-senior-art-director', firmId: 'sid-lee', title: 'Directeur.trice Artistique Senior - Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-05-24' },
  { id: 'sid-lee-art-director-content', firmId: 'sid-lee', title: 'Directeur.trice artistique, contenu - Art Director, Content', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-05-24' },
  { id: 'sid-lee-jr-creative-team', firmId: 'sid-lee', title: 'Equipe Creative Junior - Jr. Creative Team', discipline: 'Art Director', seniority: 'Junior', postedAt: '2026-05-24' },
  { id: 'sid-lee-intermediate-creative-team', firmId: 'sid-lee', title: 'Equipe Creative Intermediaire - Intermediate Creative Team', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-05-24' },
  { id: 'sid-lee-senior-acd-team', firmId: 'sid-lee', title: 'Equipe creative senior (DCA) - Senior/ACD Team', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-05-24' },

  // Switzerland
  { id: 'frontify-creative-principal-product-designer-design-systems', firmId: 'frontify-creative', title: 'Principal Product Designer - Design Systems', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-05-24' },

  // Engineering & IT consultancies (Band C)
  { id: 'afry-stockholm-ux-ui-designer', firmId: 'afry-stockholm', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-24' },
  { id: 'afry-gothenburg-visualization-and-graphical-designer-lead', firmId: 'afry-gothenburg', title: 'Experienced Visualization and Graphical Designer lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-05-22' },
  { id: 'nexer-gothenburg-erfaren-service-designer', firmId: 'nexer-gothenburg', title: 'Erfaren Service Designer till Nexer Maverick', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-24' },
  { id: 'knowit-stockholm-service-designer', firmId: 'knowit-stockholm', title: 'Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-03-31' },
  { id: 'knowit-oslo-senior-ux-designere', firmId: 'knowit-oslo', title: 'Senior UX-Designere til innovative og samfunnsnyttige losninger', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-24' },
  { id: 'tietoevry-helsinki-junior-ux-designer-create', firmId: 'tietoevry-helsinki', title: 'Junior UX Designer - Tietoevry Create (m/f/d)', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-05-24' },
  { id: 'tietoevry-stockholm-ux-ui-designer-banktech', firmId: 'tietoevry-stockholm', title: 'UX/UI Designer - Tieto Banktech (m/f/d)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-03-06' },
  { id: 'tietoevry-stockholm-senior-ux-ui-designer-tech-services', firmId: 'tietoevry-stockholm', title: 'Senior UX/UI Designer - Tietoevry Tech Services Sweden', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-24' },
  { id: 'visma-oslo-head-of-design-and-user-experience', firmId: 'visma-oslo', title: 'Head of Design and User Experience', discipline: 'UX Designer', seniority: 'Head of', postedAt: '2026-05-24' },
  { id: 'cognizant-london-senior-product-designer', firmId: 'cognizant-london', title: 'Senior Product Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-18' },
  { id: 'infosys-wongdoody-london-ux-director', firmId: 'infosys-wongdoody-london', title: 'UX Director', discipline: 'UX Designer', seniority: 'Head of', postedAt: '2026-01-13' },
  { id: 'infosys-wongdoody-london-creative-director-visual-design', firmId: 'infosys-wongdoody-london', title: 'Creative Director - Visual Design', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-02-23' },
  { id: 'infosys-wongdoody-london-ux-lead', firmId: 'infosys-wongdoody-london', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2025-11-12' },
  { id: 'infosys-wongdoody-london-product-designer', firmId: 'infosys-wongdoody-london', title: 'Product Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2025-08-12' },
  { id: 'accenture-song-london-digital-product-designer', firmId: 'accenture-song-london', title: 'Digital Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-03-05' },

  // Global enterprise consultancies (Band B)
  { id: 'deloitte-digital-newyork-senior-ux-designer', firmId: 'deloitte-digital-newyork', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-24' },
  { id: 'deloitte-digital-newyork-creative-director-ux', firmId: 'deloitte-digital-newyork', title: 'Creative Director, UX', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-24' },
  { id: 'deloitte-digital-london-creative-designer-consultant', firmId: 'deloitte-digital-london', title: 'Deloitte Digital Creative Designer Consultant to Manager', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-24' },
  { id: 'deloitte-digital-london-ux-designer-consultant', firmId: 'deloitte-digital-london', title: 'Deloitte Digital UX Designer - Consultant', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-24' },
  { id: 'designit-london-lead-service-designer', firmId: 'designit-london', title: 'Lead Service Designer', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-05-24' },
  { id: 'designit-munich-junior-service-designer', firmId: 'designit-munich', title: 'Junior Service Designer', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-05-24' },
  { id: 'designit-munich-service-designer', firmId: 'designit-munich', title: 'Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-24' },
  { id: 'designit-munich-senior-service-designer', firmId: 'designit-munich', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-24' },
  { id: 'publicis-sapient-london-ux-ui-designer-saas', firmId: 'publicis-sapient-london', title: 'UX/UI Designer - SaaS', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-24' },
  { id: 'publicis-sapient-london-senior-ux-designer', firmId: 'publicis-sapient-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-24' },
  { id: 'publicis-sapient-london-associate-creative-director-visual-design', firmId: 'publicis-sapient-london', title: 'Associate Creative Director, Visual Design', discipline: 'Art Director', seniority: 'Head of', postedAt: '2026-05-24' },
  { id: 'publicis-sapient-london-creative-director-experience-design', firmId: 'publicis-sapient-london', title: 'Creative Director Experience Design', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-24' },
  { id: 'ey-doberman-stockholm-ux-designer', firmId: 'ey-doberman-stockholm', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-24' },
  { id: 'capgemini-invent-paris-frog-experience-designer', firmId: 'capgemini-invent-paris', title: 'frog - Experience Designer - Paris', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-24' },
  { id: 'capgemini-invent-paris-senior-service-designer', firmId: 'capgemini-invent-paris', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-24' },
  { id: 'capgemini-invent-paris-senior-product-designer', firmId: 'capgemini-invent-paris', title: 'Senior Product Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-24' },
  { id: 'sopra-steria-paris-ux-ui-designer-confirme', firmId: 'sopra-steria-paris', title: 'UX/UI Designer confirme/e - Editeur de logiciels - Ile-de-France', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-24' },
  { id: 'sopra-steria-paris-ux-ui-designer-experimente', firmId: 'sopra-steria-paris', title: 'UX/UI Designer experimente(e) - BL Solutions & Expertises - Ile-de-France', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-24' },

  // Cinode customer roster
  { id: 'consid-senior-ux-writer-content-designer', firmId: 'consid', title: 'Senior UX-writer / Content Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-24' },
  { id: 'hm-junior-product-designer-hm-home', firmId: 'hm', title: 'Junior Product Designer - H&M HOME', discipline: 'Industrial Designer', seniority: 'Junior', postedAt: '2026-04-10' },
  { id: 'hm-digital-experience-designer-tob', firmId: 'hm', title: 'Digital Experience Designer (toB)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-24' },
  // bybrick careers page unreachable - keeping existing entry
  { id: 'j-101', firmId: 'bybrick', title: 'Senior UI Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: hoursAgo(7), agentFound: true },
  // tretton37 careers page unreachable - keeping existing entry
  { id: 'j-102', firmId: 'tretton37', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: daysAgo(4) },
  // silo-ai (AMD landing page) - no accessible job listings, keeping existing entry
  { id: 'j-106', firmId: 'silo-ai', title: 'Visual Designer, ML Tooling', discipline: 'Visual Designer', seniority: 'Mid', postedAt: daysAgo(3) },
];
