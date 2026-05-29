import type { Discipline, Seniority } from './taxonomy';

/** ISO date stamped by the jobs-refresher pipeline on each successful run.
 *  Surfaced in the app footer so users can see how fresh the listings are.
 *  Rewritten in-place by the refresh script; do not edit by hand. */
export const JOBS_LAST_UPDATED = '2026-05-29';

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
  // ── Stockholm (careers page unreachable — kept from previous refresh) ──────
  { id: 'j-4', firmId: 'snask', title: 'Lead Brand Designer', discipline: 'Brand Designer', seniority: 'Lead', postedAt: daysAgo(19) },
  { id: 'j-5', firmId: 'bvd', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: daysAgo(21) },

  // ── Stockholm — live ────────────────────────────────────────────────────────
  { id: 'kurppa-hosk-packaging-industrial-designer', firmId: 'kurppa-hosk', title: 'Packaging/Industrial Designer', discipline: 'Industrial Designer', seniority: 'Mid', postedAt: '2026-05-29' },
  { id: 'kurppa-hosk-design-internship-oslo', firmId: 'kurppa-hosk', title: 'Design Internship, Oslo', discipline: 'Visual Designer', seniority: 'Junior', postedAt: '2026-05-29' },
  { id: 'kurppa-hosk-junior-designer', firmId: 'kurppa-hosk', title: 'Junior Designer', discipline: 'Visual Designer', seniority: 'Junior', postedAt: '2026-05-29' },

  // ── Helsinki (careers page unreachable — kept from previous refresh) ────────
  { id: 'j-9', firmId: 'bond', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: daysAgo(18) },
  { id: 'j-10', firmId: 'bond', title: 'Brand Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: daysAgo(24) },
  { id: 'j-11', firmId: 'kurppa', title: 'Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: daysAgo(21) },

  // ── Oslo (careers page unreachable — kept from previous refresh) ───────────
  { id: 'j-14', firmId: 'heydays', title: 'Brand Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: daysAgo(22) },

  // ── Oslo — live ─────────────────────────────────────────────────────────────
  { id: 'bakken-baeck-senior-brand-designer', firmId: 'bakken-baeck', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-04' },
  { id: 'bakken-baeck-creative-lead', firmId: 'bakken-baeck', title: 'Creative Lead', discipline: 'Art Director', seniority: 'Lead', postedAt: hoursAgo(6) },
  { id: 'bakken-baeck-digital-design-lead', firmId: 'bakken-baeck', title: 'Digital Design Lead', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-05-29' },

  // ── Copenhagen (careers page unreachable — kept from previous refresh) ──────
  { id: 'j-15', firmId: 'e-types', title: 'Type Designer', discipline: 'Type Designer', seniority: 'Senior', postedAt: daysAgo(19) },

  // ── Copenhagen — live ───────────────────────────────────────────────────────
  { id: 'kontrapunkt-concept-designer', firmId: 'kontrapunkt', title: 'Concept Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-29' },

  // ── London (careers page unreachable — kept from previous refresh) ──────────
  { id: 'j-22', firmId: 'moving-brands', title: 'Lead UX Designer', discipline: 'UX Designer', seniority: 'Lead', postedAt: daysAgo(19) },
  { id: 'j-23', firmId: 'the-mill', title: 'Senior 3D Artist', discipline: '3D Artist', seniority: 'Senior', postedAt: daysAgo(17) },
  { id: 'j-24', firmId: 'the-mill', title: 'CG Lead, Commercials', discipline: 'CG Generalist', seniority: 'Lead', postedAt: daysAgo(24) },
  { id: 'j-29', firmId: 'hort', title: 'Junior Visual Designer', discipline: 'Visual Designer', seniority: 'Junior', postedAt: daysAgo(22) },

  // ── London — live ───────────────────────────────────────────────────────────
  { id: 'wolff-olins-senior-motion-designer', firmId: 'wolff-olins', title: 'Senior Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-05-29' },
  { id: 'wolff-olins-senior-designer', firmId: 'wolff-olins', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-29' },
  { id: 'dn-co-senior-brand-and-motion-designer', firmId: 'dn-co', title: 'Senior Brand and Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-05-29' },
  { id: 'mpc-lead-vfx-concept-artist', firmId: 'mpc', title: 'Lead VFX Concept Artist', discipline: 'Concept Artist', seniority: 'Lead', postedAt: '2026-05-29' },
  { id: 'mpc-3d-generalists', firmId: 'mpc', title: '3D Generalists', discipline: 'CG Generalist', seniority: 'Mid', postedAt: '2026-05-29' },

  // ── Germany — live ──────────────────────────────────────────────────────────
  { id: 'mutabor-junior-art-director-digital', firmId: 'mutabor', title: 'Junior Art Director Digital (f/m/d)', discipline: 'Art Director', seniority: 'Junior', postedAt: '2026-05-29' },
  { id: 'mutabor-art-director-corporate-identity', firmId: 'mutabor', title: 'Art Director - Corporate Identity (f/m/d)', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-05-29' },
  { id: 'mutabor-art-director-design', firmId: 'mutabor', title: 'Art Director Design (f/m/d)', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-05-29' },
  { id: 'mutabor-art-director-interior-design', firmId: 'mutabor', title: 'Art Director Interior Design / Retail Design (f/m/d)', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-05-29' },
  { id: 'mutabor-senior-motion-designer', firmId: 'mutabor', title: 'Senior Motion Designer (f/m/d)', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-05-29' },
  { id: 'mutabor-creative-director', firmId: 'mutabor', title: 'Creative Director (m/w/d)', discipline: 'Creative Director', seniority: 'Mid', postedAt: '2026-05-29' },
  { id: 'edenspiekermann-ui-ux-designer-berlin', firmId: 'edenspiekermann', title: 'UI/UX Designer (m/f/x) - Berlin', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-29' },
  { id: 'edenspiekermann-ui-ux-designer-leipzig', firmId: 'edenspiekermann', title: 'UI/UX Designer (m/f/x) - Leipzig', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-29' },
  { id: 'edenspiekermann-senior-ui-ux-designer', firmId: 'edenspiekermann', title: 'Senior UI/UX Designer (m/f/x)', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-29' },
  { id: 'edenspiekermann-senior-brand-visual-designer', firmId: 'edenspiekermann', title: 'Senior Brand / Visual Designer (m/f/x)', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-29' },
  { id: 'edenspiekermann-designer', firmId: 'edenspiekermann', title: 'Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-29' },

  // ── Netherlands — live ──────────────────────────────────────────────────────
  { id: 'random-studio-medior-graphic-designer', firmId: 'random-studio', title: 'Medior Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-29' },

  // ── United States (careers page unreachable — kept from previous refresh) ───
  { id: 'j-40', firmId: 'character-sf', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: daysAgo(20) },

  // ── United States — live ────────────────────────────────────────────────────
  { id: 'collins-senior-designer-ny-sf', firmId: 'collins', title: 'Senior Designer / NY + SF', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-29' },
  { id: 'mother-design-creative-director', firmId: 'mother-design', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-05-29' },
  { id: 'mother-design-senior-branding-designer', firmId: 'mother-design', title: 'Senior Branding Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-29' },
  { id: 'gretel-mid-level-designer', firmId: 'gretel', title: 'Mid Level Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-29' },
  { id: 'gretel-senior-designer', firmId: 'gretel', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-29' },
  { id: 'instrument-associate-design-director-contract', firmId: 'instrument', title: 'Associate Design Director (Contract)', discipline: 'Art Director', seniority: 'Lead', postedAt: '2026-04-08' },
  { id: 'instrument-designer', firmId: 'instrument', title: 'Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-29' },
  { id: 'instrument-senior-designer-web-brand-contract', firmId: 'instrument', title: 'Senior Designer, Web + Brand (Contract)', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-29' },

  // ── Canada — live ───────────────────────────────────────────────────────────
  { id: 'metalab-product-designer', firmId: 'metalab', title: 'Product Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-29' },
  { id: 'metalab-senior-product-designer', firmId: 'metalab', title: 'Senior Product Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-29' },
  { id: 'metalab-principal-product-designer', firmId: 'metalab', title: 'Principal Product Designer', discipline: 'UX Designer', seniority: 'Principal', postedAt: '2026-05-29' },
  { id: 'metalab-ai-native-product-designer', firmId: 'metalab', title: 'AI Native Product Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-29' },
  { id: 'metalab-design-lead', firmId: 'metalab', title: 'Design Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-05-29' },
  { id: 'metalab-brand-designer', firmId: 'metalab', title: 'Brand Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-05-29' },
  { id: 'metalab-principal-brand-designer', firmId: 'metalab', title: 'Principal Brand Designer', discipline: 'Brand Designer', seniority: 'Principal', postedAt: '2026-05-29' },
  { id: 'metalab-design-specialist-studio', firmId: 'metalab', title: 'Design Specialist, Studio', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-29' },
  { id: 'metalab-design-director', firmId: 'metalab', title: 'Design Director', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-05-29' },
  { id: 'sid-lee-creative-director-ny', firmId: 'sid-lee', title: 'Creative Director, NY', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-05-29' },
  { id: 'sid-lee-designer-ui', firmId: 'sid-lee', title: 'Designer UI', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-29' },
  { id: 'sid-lee-art-director', firmId: 'sid-lee', title: 'Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2025-08-08' },
  { id: 'sid-lee-design-director-global-task-force', firmId: 'sid-lee', title: 'Design Director - Global Task Force', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-05-29' },
  { id: 'sid-lee-senior-designer', firmId: 'sid-lee', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-29' },

  // ── Australia — live ────────────────────────────────────────────────────────
  { id: 'method-senior-product-designer', firmId: 'method', title: 'Senior Product Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-29' },
  { id: 'method-associate-director-experience-design', firmId: 'method', title: 'Associate Director, Experience Design', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-05-29' },

  // ── Switzerland — live ──────────────────────────────────────────────────────
  { id: 'frontify-creative-senior-designer', firmId: 'frontify-creative', title: 'Senior Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-29' },
  { id: 'frontify-creative-principal-product-designer-guidelines-finder', firmId: 'frontify-creative', title: 'Principal Product Designer - Group Guidelines & Finder', discipline: 'UX Designer', seniority: 'Principal', postedAt: '2026-05-29' },
  { id: 'frontify-creative-principal-product-designer-design-systems', firmId: 'frontify-creative', title: 'Principal Product Designer - Design Systems', discipline: 'UX Designer', seniority: 'Principal', postedAt: '2026-05-29' },
  { id: 'frontify-creative-senior-product-designer', firmId: 'frontify-creative', title: 'Senior Product Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-29' },
  { id: 'frontify-creative-director-product-design', firmId: 'frontify-creative', title: 'Director, Product Design', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-29' },

  // ── Engineering & IT consultancies (Band C) — live ──────────────────────────
  { id: 'afry-stockholm-ux-ui-designer-stockholm', firmId: 'afry-stockholm', title: 'UX/UI Designer Stockholm', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-29' },
  { id: 'afry-gothenburg-experienced-visualization-and-graphical-designer-lead', firmId: 'afry-gothenburg', title: 'Experienced Visualization and Graphical Designer Lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-05-22' },
  { id: 'nexer-gothenburg-erfaren-service-designer', firmId: 'nexer-gothenburg', title: 'Erfaren Service Designer till Nexer Maverick', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-29' },
  { id: 'knowit-stockholm-ux-designer', firmId: 'knowit-stockholm', title: 'UX-designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-29' },
  { id: 'knowit-stockholm-ux-ui-designer', firmId: 'knowit-stockholm', title: 'UX/UI-designer eller frontend-utvecklare', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-29' },
  { id: 'knowit-oslo-ux-designere', firmId: 'knowit-oslo', title: 'UX-designere til baerekraftige og samfunnsnyttige prosjekter', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-29' },
  { id: 'knowit-oslo-senior-ux-designere', firmId: 'knowit-oslo', title: 'Senior UX-Designere til innovative og samfunnsnyttige losninger', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-29' },
  { id: 'knowit-oslo-engasjerte-ux-designere', firmId: 'knowit-oslo', title: 'Engasjerte UX-designere til givende og samfunnsnyttige innovasjonsprosjekter', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-29' },
  { id: 'tietoevry-helsinki-junior-ux-designer', firmId: 'tietoevry-helsinki', title: 'Junior UX Designer - Tietoevry Create', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-05-29' },
  { id: 'tietoevry-stockholm-senior-ux-ui-designer', firmId: 'tietoevry-stockholm', title: 'Senior UX/UI Designer - Tietoevry Tech Services Sweden', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-29' },
  { id: 'tietoevry-stockholm-ux-ui-designer-banktech', firmId: 'tietoevry-stockholm', title: 'UX/UI Designer - Tieto Banktech', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-29' },
  { id: 'visma-oslo-product-designer', firmId: 'visma-oslo', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-29' },
  { id: 'visma-oslo-senior-product-designer', firmId: 'visma-oslo', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-05-29' },
  { id: 'cognizant-london-senior-product-designer', firmId: 'cognizant-london', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-05-29' },
  { id: 'cognizant-newyork-entry-level-moment-ui-ux-experience-designer', firmId: 'cognizant-newyork', title: 'Entry-level Moment UI/UX Experience Designer', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-03-24' },

  // London — kept (careers page unreachable)
  { id: 'j-61', firmId: 'tcs-interactive-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: daysAgo(21) },

  // London — live
  { id: 'infosys-wongdoody-london-ux-lead', firmId: 'infosys-wongdoody-london', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-05-29' },
  { id: 'infosys-wongdoody-london-ux-director', firmId: 'infosys-wongdoody-london', title: 'UX Director', discipline: 'UX Designer', seniority: 'Principal', postedAt: '2026-05-29' },
  { id: 'infosys-wongdoody-london-senior-ux-designer', firmId: 'infosys-wongdoody-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-29' },
  { id: 'infosys-wongdoody-london-design-lead', firmId: 'infosys-wongdoody-london', title: 'Design Lead', discipline: 'Art Director', seniority: 'Lead', postedAt: '2026-05-29' },
  { id: 'infosys-wongdoody-london-service-design-lead', firmId: 'infosys-wongdoody-london', title: 'Service Design Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-05-29' },
  { id: 'infosys-wongdoody-london-creative-director-visual-design', firmId: 'infosys-wongdoody-london', title: 'Creative Director - Visual Design', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-05-29' },
  { id: 'infosys-wongdoody-london-product-designer', firmId: 'infosys-wongdoody-london', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-29' },

  // ── Global enterprise consultancies (Band B) — live ─────────────────────────
  { id: 'accenture-song-london-ux-designer', firmId: 'accenture-song-london', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-29' },
  { id: 'accenture-song-london-digital-product-designer', firmId: 'accenture-song-london', title: 'Digital Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-29' },
  { id: 'accenture-song-london-group-creative-director-art', firmId: 'accenture-song-london', title: 'Group Creative Director, Art', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-05-29' },
  { id: 'accenture-song-dublin-design-system-specialist-ux-ui', firmId: 'accenture-song-dublin', title: 'Design System Specialist - UX/UI', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-29' },
  { id: 'deloitte-digital-newyork-senior-ux-designer', firmId: 'deloitte-digital-newyork', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-29' },
  { id: 'deloitte-digital-london-lead-ux-designer', firmId: 'deloitte-digital-london', title: 'Lead UX Designer, Product Enabled Solutions - London', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-05-29' },
  { id: 'deloitte-digital-stockholm-ux-designer', firmId: 'deloitte-digital-stockholm', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-02-20' },
  { id: 'ideo-sanfrancisco-senior-visual-communication-designer', firmId: 'ideo-sanfrancisco', title: 'Senior Visual Communication Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-29' },
  { id: 'frog-london-midweight-product-designer', firmId: 'frog-london', title: 'Midweight Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-29' },
  { id: 'ibm-ix-newyork-senior-ux-designer', firmId: 'ibm-ix-newyork', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-29' },
  { id: 'publicis-sapient-newyork-associate-design-director-ui', firmId: 'publicis-sapient-newyork', title: 'Associate Design Director - UI', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-05-29' },
  { id: 'publicis-sapient-london-senior-ux-designer', firmId: 'publicis-sapient-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-29' },
  { id: 'publicis-sapient-london-senior-visual-designer', firmId: 'publicis-sapient-london', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-29' },
  { id: 'ey-doberman-newyork-studio-experience-designer-senior', firmId: 'ey-doberman-newyork', title: 'Studio+ Experience Designer, Senior - UX/UI, Human + AI Experiences', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-04-15' },
  { id: 'ey-doberman-newyork-studio-experience-design-director', firmId: 'ey-doberman-newyork', title: 'Studio+ Experience Design Director, Manager - UX/UI, Human + AI Experiences', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-05-29' },
  { id: 'capgemini-invent-paris-frog-experience-designer-ii', firmId: 'capgemini-invent-paris', title: 'frog - Experience Designer II', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-29' },
  { id: 'capgemini-invent-paris-frog-senior-ux-designer', firmId: 'capgemini-invent-paris', title: 'frog - Senior UX Designer F/H', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-29' },
  { id: 'sopra-steria-paris-ux-ui-designer-experimente', firmId: 'sopra-steria-paris', title: 'UX/UI Designer expérimenté(e) - BL Solutions & Expertises - Île-de-France', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-29' },
  { id: 'sopra-steria-paris-ux-ui-designer-confirme', firmId: 'sopra-steria-paris', title: 'UX/UI Designer confirmé/e - Editeur de logiciels - Ile-de-France', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-29' },

  // ── Cinode customer roster — live ───────────────────────────────────────────
  { id: 'consid-senior-ux-writer-content-designer', firmId: 'consid', title: 'Senior UX-writer / Content Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-29' },
  { id: 'consid-ux-ui-designer', firmId: 'consid', title: 'UX-UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-29' },
  { id: 'consid-ux-designer', firmId: 'consid', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-29' },
  { id: 'hiq-ux-designer', firmId: 'hiq', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-29' },
  { id: 'hiq-ui-designer', firmId: 'hiq', title: 'UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-29' },
  { id: 'twoday-senior-ux-designer', firmId: 'twoday', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-01-11' },
  { id: 'telia-ux-designer', firmId: 'telia', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-29' },
  { id: 'telia-ux-ui-designer', firmId: 'telia', title: 'UX/UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-29' },
  { id: 'knightec-service-designer', firmId: 'knightec', title: 'Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-11' },
  { id: 'prevas-ux-designer', firmId: 'prevas', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-29' },
  { id: 'hm-junior-print-designer', firmId: 'hm', title: 'Junior Print Designer, H&M Womanswear', discipline: 'Visual Designer', seniority: 'Junior', postedAt: '2026-03-06' },
  { id: 'techseed-ux-designer', firmId: 'techseed', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-29' },
  { id: 'techseed-head-of-design', firmId: 'techseed', title: 'Head of Design', discipline: 'UX Designer', seniority: 'Head of', postedAt: '2026-05-29' },
  { id: 'softhouse-ux-ui-designer-smaland', firmId: 'softhouse', title: 'UX/UI-designer till Softhouse Smaland', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2024-11-25' },
  { id: 'softhouse-senior-front-end-designer', firmId: 'softhouse', title: 'Senior front-end designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-05-29' },
];
