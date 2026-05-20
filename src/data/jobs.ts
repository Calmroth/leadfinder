import type { Discipline, Seniority } from './taxonomy';

/** ISO date stamped by the jobs-refresher pipeline on each successful run.
 *  Surfaced in the app footer so users can see how fresh the listings are.
 *  Rewritten in-place by the refresh script; do not edit by hand. */
export const JOBS_LAST_UPDATED = '2026-05-20';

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

// Suppress unused-variable warnings for helpers kept for pipeline compatibility.
void daysAgo; void hoursAgo;

export const JOBS: Job[] = [
  // Stockholm — pure design studios
  { id: 'acne-junior-digital-designer', firmId: 'acne', title: 'Junior Digital Designer', discipline: 'UI Designer', seniority: 'Junior', postedAt: '2026-05-20' },
  { id: 'acne-junior-designer', firmId: 'acne', title: 'Junior Designer', discipline: 'Brand Designer', seniority: 'Junior', postedAt: '2026-05-20' },
  { id: 'acne-art-director', firmId: 'acne', title: 'Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-05-20' },
  { id: 'bvd-3d-motion-designer', firmId: 'bvd', title: '3D & Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-05-20' },
  { id: 'bvd-motion-designer', firmId: 'bvd', title: 'Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-05-20' },
  { id: 'kurppa-hosk-packaging-industrial-designer', firmId: 'kurppa-hosk', title: 'Packaging/Industrial Designer', discipline: 'Industrial Designer', seniority: 'Mid', postedAt: '2026-05-20' },
  { id: 'kurppa-hosk-brand-designer', firmId: 'kurppa-hosk', title: 'Brand Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-05-20' },
  { id: 'kurppa-hosk-digital-design-director', firmId: 'kurppa-hosk', title: 'Digital Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-20' },
  { id: 'goodbye-kansas-realtime-fx-artist', firmId: 'goodbye-kansas', title: 'Realtime FX Artist', discipline: 'CG Generalist', seniority: 'Mid', postedAt: '2026-05-20' },
  { id: 'goodbye-kansas-realtime-supervisor', firmId: 'goodbye-kansas', title: 'Realtime Supervisor', discipline: 'CG Generalist', seniority: 'Lead', postedAt: '2026-05-20' },
  { id: 'goodbye-kansas-senior-realtime-tech-artist', firmId: 'goodbye-kansas', title: 'Senior Realtime Tech Artist', discipline: 'CG Generalist', seniority: 'Senior', postedAt: '2026-05-20' },

  // Snask — careers page unreachable; preserving last-known listing
  { id: 'j-4', firmId: 'snask', title: 'Lead Brand Designer', discipline: 'Brand Designer', seniority: 'Lead', postedAt: '2026-05-10' },

  // Oslo
  { id: 'bakken-baeck-creative-lead', firmId: 'bakken-baeck', title: 'Creative Lead', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-05-20' },
  { id: 'bakken-baeck-lead-product-designer', firmId: 'bakken-baeck', title: 'Lead Product Designer', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-05-20' },

  // Heydays — careers page unreachable; preserving last-known listing
  { id: 'j-14', firmId: 'heydays', title: 'Brand Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-05-07' },

  // Copenhagen
  { id: 'kontrapunkt-concept-designer', firmId: 'kontrapunkt', title: 'Concept Designer', discipline: 'Concept Artist', seniority: 'Mid', postedAt: '2026-05-20' },
  { id: 'kontrapunkt-artworker', firmId: 'kontrapunkt', title: 'Artworker', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-05-20' },

  // E-types — careers page unreachable; preserving last-known listing
  { id: 'j-15', firmId: 'e-types', title: 'Type Designer', discipline: 'Type Designer', seniority: 'Senior', postedAt: '2026-05-10' },

  // Helsinki — Kurppa page unreachable; preserving last-known listing
  { id: 'j-11', firmId: 'kurppa', title: 'Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-05-08' },

  // London
  { id: 'wolff-olins-ny-creative-director', firmId: 'wolff-olins', title: '(NY) Creative Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-20' },
  { id: 'wolff-olins-ny-design-director', firmId: 'wolff-olins', title: '(NY) Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-20' },
  { id: 'dn-co-senior-brand-designer-maternity-cover', firmId: 'dn-co', title: 'Senior Brand Designer (Maternity Cover)', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-20' },

  // Germany
  { id: 'mutabor-junior-art-director-digital', firmId: 'mutabor', title: 'Junior Art Director Digital', discipline: 'Art Director', seniority: 'Junior', postedAt: '2026-05-20' },
  { id: 'mutabor-art-director-corporate-identity', firmId: 'mutabor', title: 'Art Director - Corporate Identity', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-05-20' },
  { id: 'mutabor-senior-motion-designer', firmId: 'mutabor', title: 'Senior Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-05-20' },
  { id: 'mutabor-creative-director-identity', firmId: 'mutabor', title: 'Creative Director Identity', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-05-20' },
  { id: 'edenspiekermann-designer', firmId: 'edenspiekermann', title: 'Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-20' },
  { id: 'edenspiekermann-senior-designer', firmId: 'edenspiekermann', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-20' },
  { id: 'edenspiekermann-senior-uiux-designer', firmId: 'edenspiekermann', title: 'Senior UI/UX Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-05-20' },
  { id: 'edenspiekermann-uiux-designer', firmId: 'edenspiekermann', title: 'UI/UX Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-20' },
  { id: 'edenspiekermann-design-director', firmId: 'edenspiekermann', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-20' },
  { id: 'edenspiekermann-ux-director', firmId: 'edenspiekermann', title: 'UX Director', discipline: 'UX Designer', seniority: 'Head of', postedAt: '2026-05-20' },

  // Netherlands
  { id: 'random-studio-medior-graphic-designer', firmId: 'random-studio', title: 'Medior Graphic Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-05-20' },
  { id: 'random-studio-senior-creative-director', firmId: 'random-studio', title: 'Senior Creative Director', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-05-20' },

  // Italy — La Tigre page unreachable; preserving last-known listing
  { id: 'j-32', firmId: 'la-tigre', title: 'Visual Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-09' },

  // United States
  { id: 'collins-senior-designer', firmId: 'collins', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-20' },
  { id: 'mother-design-senior-branding-designer', firmId: 'mother-design', title: 'Senior Branding Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-20' },
  { id: 'mother-design-creative-director', firmId: 'mother-design', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-05-20' },
  { id: 'gretel-mid-level-designer', firmId: 'gretel', title: 'Mid Level Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-05-20' },
  { id: 'gretel-senior-designer', firmId: 'gretel', title: 'Senior Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-20' },
  { id: 'instrument-creative-director', firmId: 'instrument', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-05-20' },
  { id: 'instrument-executive-creative-director', firmId: 'instrument', title: 'Executive Creative Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-20' },
  { id: 'instrument-senior-designer-generalist', firmId: 'instrument', title: 'Senior Designer, Generalist', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-20' },

  // Character SF — careers page unreachable; preserving last-known listing
  { id: 'j-40', firmId: 'character-sf', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-09' },

  // Canada
  { id: 'metalab-executive-design-director', firmId: 'metalab', title: 'Executive Design Director (Brand & Product)', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-20' },
  { id: 'metalab-design-lead', firmId: 'metalab', title: 'Design Lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-05-20' },
  { id: 'metalab-principal-product-designer', firmId: 'metalab', title: 'Principal Product Designer', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-05-20' },
  { id: 'metalab-brand-director', firmId: 'metalab', title: 'Brand Director', discipline: 'Brand Designer', seniority: 'Head of', postedAt: '2026-05-20' },
  { id: 'metalab-senior-designer-brand-marketing', firmId: 'metalab', title: 'Senior Designer (Brand & Marketing)', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-20' },
  { id: 'metalab-principal-brand-designer', firmId: 'metalab', title: 'Principal Brand Designer', discipline: 'Brand Designer', seniority: 'Principal', postedAt: '2026-05-20' },
  { id: 'sid-lee-creative-director', firmId: 'sid-lee', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-05-20' },
  { id: 'sid-lee-art-director-montreal', firmId: 'sid-lee', title: 'Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-05-20' },
  { id: 'sid-lee-senior-art-director-montreal', firmId: 'sid-lee', title: 'Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-05-20' },
  { id: 'sid-lee-art-director-content', firmId: 'sid-lee', title: 'Art Director, Content', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-05-20' },
  { id: 'sid-lee-art-director-toronto', firmId: 'sid-lee', title: 'Art Director (Toronto)', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-05-20' },
  { id: 'sid-lee-senior-designer-toronto', firmId: 'sid-lee', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-20' },

  // Australia — For The People page unreachable; preserving last-known listing
  { id: 'j-44', firmId: 'for-the-people', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-08' },

  // Iceland — Ueno page unreachable; preserving last-known listing
  { id: 'j-45', firmId: 'ueno', title: 'Senior UI Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-05-07' },

  // Switzerland
  { id: 'frontify-creative-principal-product-designer', firmId: 'frontify-creative', title: 'Principal Product Designer - Design Systems', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-05-20' },

  // Engineering & IT consultancies (Band C)
  { id: 'afry-stockholm-uxui-designer', firmId: 'afry-stockholm', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-20' },
  { id: 'nexer-gothenburg-senior-service-designer', firmId: 'nexer-gothenburg', title: 'Erfaren Service Designer till Nexer Maverick', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-20' },
  { id: 'knowit-stockholm-service-designer', firmId: 'knowit-stockholm', title: 'Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-03-31' },
  { id: 'knowit-oslo-senior-ux-designere', firmId: 'knowit-oslo', title: 'Senior UX-Designere til innovative og samfunnsnyttige losninger', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-20' },
  { id: 'knowit-oslo-ux-designere', firmId: 'knowit-oslo', title: 'Engasjerte UX-designere til givende og samfunnsnyttige innovasjonsprosjekter', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-20' },
  { id: 'knowit-oslo-senior-tjenestedesigner', firmId: 'knowit-oslo', title: 'Senior Tjenestedesigner', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-20' },
  { id: 'tietoevry-helsinki-junior-ux-designer', firmId: 'tietoevry-helsinki', title: 'Junior UX Designer - Tietoevry Create', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-05-20' },
  { id: 'tietoevry-stockholm-uxui-designer-banktech', firmId: 'tietoevry-stockholm', title: 'UX/UI Designer - Tieto Banktech', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-20' },
  { id: 'tietoevry-stockholm-senior-uxui-designer', firmId: 'tietoevry-stockholm', title: 'Senior UX/UI Designer - Tietoevry Tech Services Sweden', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-05-20' },
  { id: 'visma-oslo-product-designer', firmId: 'visma-oslo', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-20' },
  { id: 'cognizant-london-senior-product-designer', firmId: 'cognizant-london', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2025-11-16' },
  { id: 'cognizant-london-service-designer', firmId: 'cognizant-london', title: 'Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-20' },
  { id: 'cognizant-london-senior-service-designer', firmId: 'cognizant-london', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-20' },
  { id: 'cognizant-newyork-ux-designer', firmId: 'cognizant-newyork', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-20' },

  // TCS Interactive London — careers page unreachable; preserving last-known listing
  { id: 'j-61', firmId: 'tcs-interactive-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-08' },

  { id: 'infosys-wongdoody-london-ux-lead', firmId: 'infosys-wongdoody-london', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2025-11-12' },
  { id: 'infosys-wongdoody-london-ux-director', firmId: 'infosys-wongdoody-london', title: 'UX Director', discipline: 'UX Designer', seniority: 'Head of', postedAt: '2026-01-13' },
  { id: 'infosys-wongdoody-london-creative-director-visual-design', firmId: 'infosys-wongdoody-london', title: 'Creative Director - Visual Design', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-02-23' },

  // Global enterprise consultancies (Band B)
  { id: 'accenture-song-london-droga5-senior-designer', firmId: 'accenture-song-london', title: 'Droga5 Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-20' },
  { id: 'accenture-song-dublin-design-system-specialist', firmId: 'accenture-song-dublin', title: 'Design System Specialist - UX/UI', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-20' },
  { id: 'deloitte-digital-newyork-lead-ux-product-designer', firmId: 'deloitte-digital-newyork', title: 'Lead UX Product Designer', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-05-20' },
  { id: 'deloitte-digital-newyork-lead-ux-visual-designer', firmId: 'deloitte-digital-newyork', title: 'Lead UX Visual Designer', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-05-20' },
  { id: 'deloitte-digital-newyork-product-designer-consultant', firmId: 'deloitte-digital-newyork', title: 'Product Designer (Consultant)', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-20' },
  { id: 'deloitte-digital-london-ux-designer-consultant', firmId: 'deloitte-digital-london', title: 'Deloitte Digital UX Designer - Consultant', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-20' },
  { id: 'deloitte-digital-london-visual-designer-consultant', firmId: 'deloitte-digital-london', title: 'Deloitte Digital Visual Designer - Consultant', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-20' },
  { id: 'deloitte-digital-stockholm-ux-designer', firmId: 'deloitte-digital-stockholm', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-20' },
  { id: 'ideo-sanfrancisco-industrial-designer', firmId: 'ideo-sanfrancisco', title: 'Industrial Designer', discipline: 'Industrial Designer', seniority: 'Mid', postedAt: '2026-05-20' },
  { id: 'ideo-london-senior-visual-communication-designer', firmId: 'ideo-london', title: 'Senior Visual Communication Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-20' },
  { id: 'ideo-london-senior-designer-visual-interaction', firmId: 'ideo-london', title: 'Senior Designer, Visual Interaction Design', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-05-20' },
  { id: 'designit-london-senior-service-designer', firmId: 'designit-london', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-20' },
  { id: 'designit-munich-senior-service-designer', firmId: 'designit-munich', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-20' },
  { id: 'frog-london-lead-product-designer', firmId: 'frog-london', title: 'Lead Product Designer', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-05-20' },
  { id: 'frog-london-lead-service-designer', firmId: 'frog-london', title: 'Lead Service Designer', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-05-20' },
  { id: 'frog-london-midweight-service-designer', firmId: 'frog-london', title: 'Midweight Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-20' },
  { id: 'frog-london-midweight-product-designer', firmId: 'frog-london', title: 'Midweight Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-20' },
  { id: 'frog-london-creative-director', firmId: 'frog-london', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-03-24' },
  { id: 'ibm-ix-newyork-senior-ux-designer', firmId: 'ibm-ix-newyork', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-20' },
  { id: 'publicis-sapient-newyork-associate-design-director-ui', firmId: 'publicis-sapient-newyork', title: 'Associate Design Director - UI', discipline: 'UI Designer', seniority: 'Head of', postedAt: '2026-05-20' },
  { id: 'publicis-sapient-london-uxui-designer-saas', firmId: 'publicis-sapient-london', title: 'UX/UI Designer - SaaS', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-20' },
  { id: 'ey-doberman-stockholm-ux-designer', firmId: 'ey-doberman-stockholm', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-20' },
  { id: 'capgemini-invent-paris-senior-ux-designer', firmId: 'capgemini-invent-paris', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-20' },
  { id: 'sopra-steria-paris-uxui-designer-digiboost', firmId: 'sopra-steria-paris', title: 'UX/UI Designer - Digiboost', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-20' },
  { id: 'sopra-steria-paris-uxui-designer-confirme', firmId: 'sopra-steria-paris', title: 'UX/UI Designer Confirme - Ile-de-France', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-05-20' },
  { id: 'sopra-steria-paris-ux-designer-defense', firmId: 'sopra-steria-paris', title: 'UX Designer Confirme - Defense & Securite', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-20' },

  // Cinode roster — firms with active creative openings
  { id: 'telia-ux-designer', firmId: 'telia', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-20' },
  { id: 'telia-service-designer', firmId: 'telia', title: 'Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-20' },
  { id: 'telia-uxui-designer', firmId: 'telia', title: 'UX/UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-20' },
  { id: 'hm-digital-experience-designer-ux', firmId: 'hm', title: 'Digital Experience Designer (UX)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-20' },
  { id: 'hm-design-system-manager', firmId: 'hm', title: 'Design System Manager', discipline: 'UI Designer', seniority: 'Head of', postedAt: '2026-05-20' },
  { id: 'hm-digital-experience-design-manager', firmId: 'hm', title: 'Digital Experience Design Manager', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-20' },
  { id: 'hm-graphic-designer-hm-home', firmId: 'hm', title: 'Graphic Designer to H&M HOME', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2025-11-03' },
  { id: 'hm-junior-print-designer-womanswear', firmId: 'hm', title: 'Junior Print Designer, H&M Womanswear', discipline: 'Visual Designer', seniority: 'Junior', postedAt: '2026-05-20' },
  { id: 'hm-midweight-product-uxui-designer', firmId: 'hm', title: 'Midweight Product (UX/UI) Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-20' },
  { id: 'centigo-senior-ux-designer', firmId: 'centigo', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-20' },
  { id: 'forefront-ux-designer', firmId: 'forefront', title: 'UX-designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-20' },
  { id: 'techseed-ux-designer', firmId: 'techseed', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-20' },
  { id: 'techseed-head-of-design', firmId: 'techseed', title: 'Head of Design', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-20' },
  { id: 'influence-managementkonsult-design-for-needs', firmId: 'influence', title: 'Managementkonsult - Design For Needs', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-20' },
  { id: 'advania-reykjavik-brand-creative-specialist', firmId: 'advania-reykjavik', title: 'Brand Creative Specialist', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2025-06-26' },

  // Tretton37 — careers page unreachable; preserving last-known listing
  { id: 'j-102', firmId: 'tretton37', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-09' },
];
