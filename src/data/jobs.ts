import type { Discipline, Seniority } from './taxonomy';

/** ISO date stamped by the jobs-refresher pipeline on each successful run.
 *  Surfaced in the app footer so users can see how fresh the listings are.
 *  Rewritten in-place by the refresh script; do not edit by hand. */
export const JOBS_LAST_UPDATED = '2026-06-03';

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
  // === Nordic Band A ===
  { id: 'kurppa-hosk-senior-brand-designer', firmId: 'kurppa-hosk', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-03' },
  { id: 'kurppa-hosk-junior-brand-designer', firmId: 'kurppa-hosk', title: 'Junior Brand Designer', discipline: 'Brand Designer', seniority: 'Junior', postedAt: '2026-06-03' },
  { id: 'bakken-baeck-lead-product-designer', firmId: 'bakken-baeck', title: 'Lead Product Designer', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-03' },
  { id: 'bakken-baeck-product-designer', firmId: 'bakken-baeck', title: 'Product Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-03' },
  { id: 'bakken-baeck-senior-brand-designer', firmId: 'bakken-baeck', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-03' },

  // === UK + Europe Band A ===
  { id: 'pentagram-mid-weight-designer', firmId: 'pentagram', title: 'Mid-weight Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-01-26' },
  { id: 'pentagram-print-magazine-designer-freelance', firmId: 'pentagram', title: 'Print Magazine Designer (Freelance)', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2025-11-14' },
  { id: 'wolff-olins-senior-motion-designer', firmId: 'wolff-olins', title: 'Senior Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-06-03' },
  { id: 'wolff-olins-senior-designer', firmId: 'wolff-olins', title: 'Senior Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-03' },
  { id: 'wolff-olins-designer', firmId: 'wolff-olins', title: 'Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-06-03' },
  // DN&Co — careers URL moved to dnco.com (websites.ts updated)
  { id: 'dn-co-senior-brand-and-motion-designer', firmId: 'dn-co', title: 'Senior Brand and Motion Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-03' },
  { id: 'moving-brands-designer', firmId: 'moving-brands', title: 'Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-06-03' },
  { id: 'moving-brands-designer-for-labs', firmId: 'moving-brands', title: 'Designer for Labs', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-03' },
  { id: 'moving-brands-freelance-motion-designer', firmId: 'moving-brands', title: 'Freelance Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-06-03' },
  { id: 'moving-brands-ux-designer', firmId: 'moving-brands', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-03' },
  { id: 'the-mill-designer-animator', firmId: 'the-mill', title: 'Designer/Animator', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-03' },
  { id: 'mpc-lead-vfx-concept-artist', firmId: 'mpc', title: 'Lead VFX Concept Artist', discipline: 'Concept Artist', seniority: 'Lead', postedAt: '2026-06-03' },
  { id: 'mutabor-ux-designer', firmId: 'mutabor', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-03' },
  { id: 'edenspiekermann-senior-brand-visual-designer', firmId: 'edenspiekermann', title: 'Senior Brand / Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-03' },
  { id: 'edenspiekermann-senior-ui-ux-designer', firmId: 'edenspiekermann', title: 'Senior UI/UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-03' },
  { id: 'edenspiekermann-ui-ux-designer-berlin', firmId: 'edenspiekermann', title: 'UI/UX Designer (Berlin)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-03' },
  { id: 'edenspiekermann-ui-ux-designer-leipzig', firmId: 'edenspiekermann', title: 'UI/UX Designer (Leipzig)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-03' },
  { id: 'random-studio-creative-lead', firmId: 'random-studio', title: 'Creative Lead', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-06-03' },
  { id: 'random-studio-senior-creative-lead', firmId: 'random-studio', title: 'Senior Creative Lead', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-03' },

  // === Americas + Oceania + Iceland + Switzerland Band A ===
  { id: 'collins-senior-designer', firmId: 'collins', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-03' },
  { id: 'mother-design-creative-director', firmId: 'mother-design', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-03' },
  { id: 'mother-design-senior-branding-designer', firmId: 'mother-design', title: 'Senior Branding Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-03' },
  { id: 'gretel-mid-level-designer', firmId: 'gretel', title: 'Mid Level Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-03' },
  { id: 'gretel-senior-designer', firmId: 'gretel', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-03' },
  { id: 'instrument-associate-creative-director', firmId: 'instrument', title: 'Associate Creative Director', discipline: 'Creative Director', seniority: 'Mid', postedAt: '2026-06-03' },
  { id: 'metalab-ai-native-product-designer', firmId: 'metalab', title: 'AI Native Product Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-03' },
  { id: 'metalab-product-designer', firmId: 'metalab', title: 'Product Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-03' },
  { id: 'metalab-senior-product-designer', firmId: 'metalab', title: 'Senior Product Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-03' },
  { id: 'metalab-principal-product-designer', firmId: 'metalab', title: 'Principal Product Designer', discipline: 'UX Designer', seniority: 'Principal', postedAt: '2026-06-03' },
  { id: 'metalab-brand-designer', firmId: 'metalab', title: 'Brand Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-06-03' },
  { id: 'metalab-principal-brand-designer', firmId: 'metalab', title: 'Principal Brand Designer', discipline: 'Brand Designer', seniority: 'Principal', postedAt: '2026-06-03' },
  { id: 'metalab-design-lead', firmId: 'metalab', title: 'Design Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-03' },
  { id: 'sid-lee-ui-designer', firmId: 'sid-lee', title: 'UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-03' },
  { id: 'sid-lee-senior-ux-designer', firmId: 'sid-lee', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2025-12-14' },
  { id: 'for-the-people-design-director', firmId: 'for-the-people', title: 'Design Director', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-06-03' },
  { id: 'frontify-creative-senior-designer', firmId: 'frontify-creative', title: 'Senior Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-03' },
  { id: 'frontify-creative-senior-product-designer', firmId: 'frontify-creative', title: 'Senior Product Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-03' },
  { id: 'frontify-creative-principal-product-designer-design-systems', firmId: 'frontify-creative', title: 'Principal Product Designer - Design Systems', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2025-08-08' },
  { id: 'frontify-creative-principal-product-designer-guidelines-finder', firmId: 'frontify-creative', title: 'Principal Product Designer - Guidelines & Finder', discipline: 'UX Designer', seniority: 'Principal', postedAt: '2026-06-03' },
  { id: 'frontify-creative-director-product-design', firmId: 'frontify-creative', title: 'Director, Product Design', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-03' },

  // === Band B — Global Enterprise Consultancies ===
  { id: 'accenture-song-london-design-creative-director', firmId: 'accenture-song-london', title: 'Design Creative Director', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-03' },
  { id: 'accenture-song-london-creative-agency-art-director', firmId: 'accenture-song-london', title: 'Creative Agency Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-01-27' },
  { id: 'accenture-song-london-associate-creative-director', firmId: 'accenture-song-london', title: 'Associate Creative Director', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-02-04' },
  { id: 'accenture-song-dublin-ux-ui-designer-life-sciences', firmId: 'accenture-song-dublin', title: 'UX/UI Designer - Life Sciences', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-03' },
  { id: 'deloitte-digital-newyork-senior-ux-designer', firmId: 'deloitte-digital-newyork', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-03' },
  { id: 'deloitte-digital-newyork-lead-ux-visual-designer', firmId: 'deloitte-digital-newyork', title: 'Lead UX Visual Designer', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-06-03' },
  { id: 'deloitte-digital-newyork-lead-ux-product-designer', firmId: 'deloitte-digital-newyork', title: 'Lead UX Product Designer', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-03' },
  { id: 'deloitte-digital-stockholm-ux-designer', firmId: 'deloitte-digital-stockholm', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-02-20' },
  { id: 'ideo-sanfrancisco-industrial-designer', firmId: 'ideo-sanfrancisco', title: 'Industrial Designer', discipline: 'Industrial Designer', seniority: 'Senior', postedAt: '2026-06-03' },
  { id: 'ideo-sanfrancisco-interaction-designer-design-for-learning', firmId: 'ideo-sanfrancisco', title: 'Interaction Designer - Design for Learning', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-03' },
  { id: 'ideo-tokyo-interaction-designer', firmId: 'ideo-tokyo', title: 'Interaction Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-03' },
  { id: 'mckinsey-design-newyork-junior-experience-designer', firmId: 'mckinsey-design-newyork', title: 'Junior Experience Designer - McKinsey Digital', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-06-03' },
  { id: 'designit-munich-junior-ui-ux-designer', firmId: 'designit-munich', title: 'Junior UI/UX Designer', discipline: 'UI Designer', seniority: 'Junior', postedAt: '2026-06-03' },
  { id: 'frog-london-midweight-service-designer', firmId: 'frog-london', title: 'Midweight Public Sector Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-03' },
  { id: 'frog-london-midweight-product-designer', firmId: 'frog-london', title: 'Midweight Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-03' },
  { id: 'frog-london-lead-product-designer', firmId: 'frog-london', title: 'Lead Product Designer', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-06-03' },
  { id: 'ibm-ix-newyork-senior-ux-designer', firmId: 'ibm-ix-newyork', title: 'Senior UX Designer - IBM iX', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-03' },
  { id: 'ibm-ix-newyork-entry-level-designer-2026', firmId: 'ibm-ix-newyork', title: 'Entry Level Designer 2026', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2025-12-02' },
  { id: 'publicis-sapient-newyork-associate-design-director-ui', firmId: 'publicis-sapient-newyork', title: 'Associate Design Director - UI', discipline: 'Art Director', seniority: 'Lead', postedAt: '2026-06-03' },
  { id: 'publicis-sapient-newyork-sr-experience-ux-designer', firmId: 'publicis-sapient-newyork', title: 'Sr. Experience (UX) Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-03' },
  { id: 'publicis-sapient-london-senior-ux-designer', firmId: 'publicis-sapient-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-03' },
  { id: 'publicis-sapient-london-ux-ui-designer-saas', firmId: 'publicis-sapient-london', title: 'UX/UI Designer - SaaS', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-03' },
  { id: 'ey-doberman-stockholm-ux-designer', firmId: 'ey-doberman-stockholm', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-03' },
  { id: 'capgemini-invent-paris-ux-designer', firmId: 'capgemini-invent-paris', title: 'UX Designer (frog / Capgemini Invent)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-03' },
  { id: 'capgemini-invent-paris-ui-designer', firmId: 'capgemini-invent-paris', title: 'UI Designer (frog / Capgemini Invent)', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-03' },
  { id: 'sopra-steria-paris-senior-ux-ui-designer', firmId: 'sopra-steria-paris', title: 'UX/UI Designer confirmé(e) - Éditeur de logiciels', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-03' },
  { id: 'sopra-steria-paris-lead-ux-ui-designer-aeroline', firmId: 'sopra-steria-paris', title: 'Lead UX/UI Designer - Aeroline', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-03' },
  { id: 'sopra-steria-paris-art-director', firmId: 'sopra-steria-paris', title: 'Designer - Direction Artistique', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-03' },

  // === Band C — Engineering & IT Consultancies ===
  { id: 'afry-stockholm-ux-ui-designer', firmId: 'afry-stockholm', title: 'UX/UI Designer Stockholm', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-03' },
  { id: 'afry-gothenburg-visualization-designer-lead', firmId: 'afry-gothenburg', title: 'Experienced Visualization and Graphical Designer Lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-05-22' },
  { id: 'nexer-gothenburg-service-designer', firmId: 'nexer-gothenburg', title: 'Erfaren Service Designer till Nexer Maverick', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-04-07' },
  { id: 'nexer-stockholm-ux-designer', firmId: 'nexer-stockholm', title: 'UX Designer till samhällsviktigt inhouse-uppdrag', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-03' },
  { id: 'tietoevry-helsinki-junior-ux-designer', firmId: 'tietoevry-helsinki', title: 'Junior UX Designer - Tietoevry Create', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-06-03' },
  { id: 'tietoevry-stockholm-ux-ui-designer-banktech', firmId: 'tietoevry-stockholm', title: 'UX/UI Designer - Tieto Banktech', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-03' },
  { id: 'tietoevry-stockholm-senior-ux-ui-designer', firmId: 'tietoevry-stockholm', title: 'Senior UX/UI Designer - Tietoevry Tech Services Sweden', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-03' },
  { id: 'visma-oslo-product-designer', firmId: 'visma-oslo', title: 'Product Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-03' },
  { id: 'infosys-wongdoody-london-ux-lead', firmId: 'infosys-wongdoody-london', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2025-11-12' },
  { id: 'infosys-wongdoody-london-senior-ux-designer', firmId: 'infosys-wongdoody-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-03' },

  // === Cinode Roster (part 1 — scraped successfully) ===
  { id: 'consid-ux-designer-sodertalje', firmId: 'consid', title: 'UX-designer Södertälje', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-03' },
  { id: 'hiq-ui-designer', firmId: 'hiq', title: 'UI-Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-03' },
  { id: 'hiq-ux-designer', firmId: 'hiq', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-03' },
  { id: 'vincit-senior-ui-ux-designer', firmId: 'vincit', title: 'Senior UI/UX Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-03' },
  { id: 'twoday-senior-ux-designer', firmId: 'twoday', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-01-11' },
  { id: 'telia-ux-ui-designer', firmId: 'telia', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-03' },
  { id: 'telia-ux-designer', firmId: 'telia', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-03' },
  { id: 'knightec-senior-interaction-designer', firmId: 'knightec', title: 'Senior Interaktionsdesigner', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-04-08' },
  { id: 'knightec-ux-ui-designer', firmId: 'knightec', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-03-11' },
  { id: 'fujitsu-tokyo-visual-designer', firmId: 'fujitsu-tokyo', title: 'Visual Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-03' },

  // === Kept — careers page unreachable on 2026-06-03 ===
  { id: 'j-4', firmId: 'snask', title: 'Lead Brand Designer', discipline: 'Brand Designer', seniority: 'Lead', postedAt: daysAgo(3) },
  { id: 'j-9', firmId: 'bond', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: daysAgo(2) },
  { id: 'j-10', firmId: 'bond', title: 'Brand Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: daysAgo(8) },
  { id: 'j-11', firmId: 'kurppa', title: 'Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: daysAgo(5) },
  { id: 'j-14', firmId: 'heydays', title: 'Brand Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: daysAgo(6) },
  { id: 'j-32', firmId: 'la-tigre', title: 'Visual Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: daysAgo(4) },
  { id: 'j-40', firmId: 'character-sf', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: daysAgo(4) },
  { id: 'j-88', firmId: 'rejlers', title: 'Industrial Designer, Energy', discipline: 'Industrial Designer', seniority: 'Senior', postedAt: daysAgo(4) },

  // === Kept — Cinode roster part 2 (batch scraping failed; not refreshed) ===
  { id: 'j-99', firmId: 'forefront', title: 'Lead UX Designer', discipline: 'UX Designer', seniority: 'Lead', postedAt: daysAgo(2) },
  { id: 'j-100', firmId: 'centigo', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: daysAgo(6) },
  { id: 'j-101', firmId: 'bybrick', title: 'Senior UI Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: hoursAgo(7), agentFound: true },
  { id: 'j-102', firmId: 'tretton37', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: daysAgo(4) },
  { id: 'j-103', firmId: 'plantvision', title: 'Industrial Designer, Pharma', discipline: 'Industrial Designer', seniority: 'Senior', postedAt: daysAgo(9) },
  { id: 'j-104', firmId: 'advania-reykjavik', title: 'Senior UI Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: daysAgo(5) },
  { id: 'j-105', firmId: 'softhouse', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: daysAgo(2) },
];
