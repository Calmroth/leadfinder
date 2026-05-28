import type { Discipline, Seniority } from './taxonomy';

/** ISO date stamped by the jobs-refresher pipeline on each successful run.
 *  Surfaced in the app footer so users can see how fresh the listings are.
 *  Rewritten in-place by the refresh script; do not edit by hand. */
export const JOBS_LAST_UPDATED = '2026-05-28';

export type Job = {
  id: string;
  firmId: string;
  title: string;
  discipline: Discipline;
  seniority: Seniority;
  postedAt: string; // ISO date
  agentFound?: boolean;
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

// Suppress unused-variable warnings — helpers are preserved for downstream use.
void daysAgo;
void hoursAgo;

export const JOBS: Job[] = [
  // Stockholm / Scandinavia — Band A design studios
  { id: 'acne-junior-digital-designer', firmId: 'acne', title: 'Junior Digital Designer', discipline: 'Visual Designer', seniority: 'Junior', postedAt: '2026-05-28' },
  { id: 'bvd-3d-motion-designer', firmId: 'bvd', title: '3D & Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-05-28' },
  { id: 'bvd-motion-designer', firmId: 'bvd', title: 'Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-05-28' },
  { id: 'kurppa-hosk-packaging-industrial-designer', firmId: 'kurppa-hosk', title: 'Packaging/Industrial Designer', discipline: 'Industrial Designer', seniority: 'Mid', postedAt: '2026-05-28' },
  { id: 'goodbye-kansas-realtime-fx-artist', firmId: 'goodbye-kansas', title: 'Realtime FX Artist', discipline: '3D Artist', seniority: 'Mid', postedAt: '2026-05-28' },
  { id: 'bakken-baeck-senior-brand-designer', firmId: 'bakken-baeck', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-28' },
  { id: 'bakken-baeck-product-designer', firmId: 'bakken-baeck', title: 'Product Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-03-10' },
  { id: 'bakken-baeck-lead-product-designer', firmId: 'bakken-baeck', title: 'Lead Product Designer', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-05-28' },
  { id: 'bakken-baeck-digital-design-lead', firmId: 'bakken-baeck', title: 'Digital Design Lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-05-28' },
  { id: 'kontrapunkt-concept-designer', firmId: 'kontrapunkt', title: 'Concept Designer', discipline: 'Concept Artist', seniority: 'Mid', postedAt: '2026-05-28' },
  { id: 'kontrapunkt-motion-designer', firmId: 'kontrapunkt', title: 'Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-05-28' },

  // Kurppa — careers page unreachable; entry carried from previous refresh
  { id: 'j-11', firmId: 'kurppa', title: 'Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-05-13' },

  // London / International — Band A design studios
  { id: 'pentagram-mid-weight-designer', firmId: 'pentagram', title: 'Mid-weight Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-01-26' },
  { id: 'wolff-olins-senior-motion-designer', firmId: 'wolff-olins', title: 'Senior Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-05-28' },
  { id: 'wolff-olins-senior-designer', firmId: 'wolff-olins', title: 'Senior Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-28' },

  // DN&Co — careers page unreachable; entry carried from previous refresh
  { id: 'j-21', firmId: 'dn-co', title: 'Brand Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-05-13' },

  { id: 'moving-brands-brand-designer', firmId: 'moving-brands', title: 'Brand Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-01-06' },
  { id: 'mutabor-ux-designer', firmId: 'mutabor', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-28' },
  { id: 'mutabor-art-director-digital-junior', firmId: 'mutabor', title: 'Art Director Digital', discipline: 'Art Director', seniority: 'Junior', postedAt: '2026-05-28' },
  { id: 'mutabor-executive-creative-director', firmId: 'mutabor', title: 'Executive Creative Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-28' },
  { id: 'edenspiekermann-senior-ui-ux-designer', firmId: 'edenspiekermann', title: 'Senior UI/UX Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-05-28' },
  { id: 'edenspiekermann-senior-designer', firmId: 'edenspiekermann', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-28' },
  { id: 'edenspiekermann-ui-ux-designer-berlin', firmId: 'edenspiekermann', title: 'UI/UX Designer (Berlin)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-28' },
  { id: 'edenspiekermann-ui-ux-designer-leipzig', firmId: 'edenspiekermann', title: 'UI/UX Designer (Leipzig)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-28' },
  { id: 'edenspiekermann-design-director', firmId: 'edenspiekermann', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-28' },
  { id: 'random-studio-creative-lead', firmId: 'random-studio', title: 'Creative Lead', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-05-28' },
  { id: 'random-studio-ux-lead', firmId: 'random-studio', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-05-28' },
  { id: 'random-studio-senior-spatial-designer', firmId: 'random-studio', title: 'Senior Spatial Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-28' },
  { id: 'collins-senior-designer', firmId: 'collins', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-28' },
  { id: 'mother-design-creative-director', firmId: 'mother-design', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-28' },
  { id: 'mother-design-mid-weight-designer', firmId: 'mother-design', title: 'Mid-weight Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-28' },
  { id: 'gretel-mid-level-designer', firmId: 'gretel', title: 'Mid Level Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-28' },
  { id: 'gretel-senior-designer', firmId: 'gretel', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-28' },
  { id: 'instrument-associate-design-director', firmId: 'instrument', title: 'Associate Design Director', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-05-28' },
  { id: 'instrument-associate-creative-director', firmId: 'instrument', title: 'Associate Creative Director', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-05-28' },
  { id: 'instrument-brand-visual-designer', firmId: 'instrument', title: 'Brand/Visual Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-05-28' },
  { id: 'metalab-principal-visual-designer', firmId: 'metalab', title: 'Principal Visual Designer', discipline: 'Visual Designer', seniority: 'Principal', postedAt: '2026-05-28' },
  { id: 'metalab-product-designer', firmId: 'metalab', title: 'Product Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-28' },
  { id: 'metalab-senior-product-designer', firmId: 'metalab', title: 'Senior Product Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-28' },
  { id: 'metalab-principal-product-designer', firmId: 'metalab', title: 'Principal Product Designer', discipline: 'UX Designer', seniority: 'Principal', postedAt: '2026-05-28' },
  { id: 'sid-lee-ui-designer', firmId: 'sid-lee', title: 'UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-28' },
  { id: 'sid-lee-senior-designer', firmId: 'sid-lee', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-28' },
  { id: 'sid-lee-senior-ux-designer', firmId: 'sid-lee', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-28' },
  { id: 'sid-lee-design-director', firmId: 'sid-lee', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-28' },
  { id: 'for-the-people-design-director', firmId: 'for-the-people', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-28' },
  { id: 'frontify-creative-principal-designer-guidelines', firmId: 'frontify-creative', title: 'Principal Product Designer - Group Guidelines & Finder', discipline: 'UX Designer', seniority: 'Principal', postedAt: '2026-05-28' },
  { id: 'frontify-creative-principal-designer-design-systems', firmId: 'frontify-creative', title: 'Principal Product Designer - Design Systems', discipline: 'UX Designer', seniority: 'Principal', postedAt: '2026-05-28' },

  // Character SF — careers page unreachable; entry carried from previous refresh
  { id: 'j-40', firmId: 'character-sf', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-13' },

  // Engineering & IT consultancies — Band C
  { id: 'afry-stockholm-ux-ui-designer', firmId: 'afry-stockholm', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-28' },

  // Afry Gothenburg — no creative listings found for city; entry carried from previous refresh
  { id: 'j-49', firmId: 'afry-gothenburg', title: 'Senior 3D Visualisation Artist', discipline: '3D Artist', seniority: 'Senior', postedAt: '2026-05-13' },

  { id: 'nexer-gothenburg-service-designer', firmId: 'nexer-gothenburg', title: 'Erfaren Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-28' },

  // Nexer Stockholm — no creative listings found for city; entry carried from previous refresh
  { id: 'j-51', firmId: 'nexer-stockholm', title: 'Senior UI Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-05-13' },

  { id: 'knowit-stockholm-service-designer', firmId: 'knowit-stockholm', title: 'Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-28' },
  { id: 'knowit-oslo-ux-designer', firmId: 'knowit-oslo', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-28' },

  // Knowit Helsinki — careers page unreachable; entry carried from previous refresh
  { id: 'j-55', firmId: 'knowit-helsinki', title: 'Brand Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-05-13' },

  { id: 'tietoevry-helsinki-junior-ux-designer', firmId: 'tietoevry-helsinki', title: 'Junior UX Designer', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-05-28' },
  { id: 'tietoevry-stockholm-ux-ui-designer-banktech', firmId: 'tietoevry-stockholm', title: 'UX/UI Designer, Tieto Banktech', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-28' },
  { id: 'tietoevry-stockholm-senior-ux-ui-designer', firmId: 'tietoevry-stockholm', title: 'Senior UX/UI Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-28' },
  { id: 'visma-oslo-product-designer', firmId: 'visma-oslo', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-28' },
  { id: 'cognizant-london-service-designer', firmId: 'cognizant-london', title: 'Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-28' },
  { id: 'cognizant-london-service-design-director', firmId: 'cognizant-london', title: 'Service Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-28' },
  { id: 'cognizant-newyork-ux-designer', firmId: 'cognizant-newyork', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-28' },

  // TCS Interactive London — careers page unreachable; entry carried from previous refresh
  { id: 'j-61', firmId: 'tcs-interactive-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-13' },

  { id: 'infosys-wongdoody-london-creative-director', firmId: 'infosys-wongdoody-london', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-02-23' },
  { id: 'infosys-wongdoody-london-creative-director-visual', firmId: 'infosys-wongdoody-london', title: 'Creative Director, Visual Design', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-02-23' },
  { id: 'infosys-wongdoody-london-ux-director', firmId: 'infosys-wongdoody-london', title: 'UX Director', discipline: 'UX Designer', seniority: 'Head of', postedAt: '2026-01-13' },
  { id: 'infosys-wongdoody-london-senior-ux-designer', firmId: 'infosys-wongdoody-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-28' },

  // Global enterprise consultancies — Band B
  { id: 'accenture-song-london-design-creative-director', firmId: 'accenture-song-london', title: 'Design Creative Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-28' },
  { id: 'accenture-song-london-senior-art-director', firmId: 'accenture-song-london', title: 'Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-05-28' },
  { id: 'accenture-song-dublin-visual-design-lead', firmId: 'accenture-song-dublin', title: 'Visual Design Lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-05-28' },
  { id: 'accenture-song-dublin-interaction-designer', firmId: 'accenture-song-dublin', title: 'Interaction Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-28' },

  // Accenture Song Stockholm — careers page confirmed empty; entry carried from previous refresh
  { id: 'j-66', firmId: 'accenture-song-stockholm', title: 'Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-05-13' },

  { id: 'deloitte-digital-newyork-senior-ux-designer', firmId: 'deloitte-digital-newyork', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-28' },
  { id: 'deloitte-digital-newyork-ui-ux-designer', firmId: 'deloitte-digital-newyork', title: 'UI/UX Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-28' },
  { id: 'deloitte-digital-london-ux-designer-consultant', firmId: 'deloitte-digital-london', title: 'UX Designer - Consultant', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-28' },
  { id: 'deloitte-digital-london-experience-designer-senior', firmId: 'deloitte-digital-london', title: 'Experience Designer / Service Designer - Senior Consultant', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-28' },
  { id: 'deloitte-digital-stockholm-ux-designer', firmId: 'deloitte-digital-stockholm', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-02-20' },
  { id: 'mckinsey-design-newyork-digital-product-designer', firmId: 'mckinsey-design-newyork', title: 'Digital Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-28' },

  // McKinsey Design Stockholm — no listings found; entry carried from previous refresh
  { id: 'j-74', firmId: 'mckinsey-design-stockholm', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-13' },

  // Designit Copenhagen — no listings confirmed; entry carried from previous refresh
  { id: 'j-75', firmId: 'designit-copenhagen', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-13' },

  { id: 'designit-london-ux-designer', firmId: 'designit-london', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-28' },
  { id: 'designit-munich-ui-ux-designer', firmId: 'designit-munich', title: 'UI/UX Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-28' },
  { id: 'designit-munich-service-designer', firmId: 'designit-munich', title: 'Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-28' },
  { id: 'frog-sanfrancisco-senior-service-designer', firmId: 'frog-sanfrancisco', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-04-29' },
  { id: 'frog-london-midweight-product-designer', firmId: 'frog-london', title: 'Midweight Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-28' },
  { id: 'frog-munich-senior-experience-designer', firmId: 'frog-munich', title: 'Senior Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-28' },
  { id: 'ibm-ix-newyork-associate-designer-2026', firmId: 'ibm-ix-newyork', title: 'Associate Designer 2026', discipline: 'UI Designer', seniority: 'Junior', postedAt: '2026-05-28' },
  { id: 'publicis-sapient-newyork-senior-visual-designer', firmId: 'publicis-sapient-newyork', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-28' },
  { id: 'publicis-sapient-london-senior-ux-designer', firmId: 'publicis-sapient-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-28' },
  { id: 'publicis-sapient-london-ux-ui-designer-saas', firmId: 'publicis-sapient-london', title: 'UX/UI Designer - SaaS', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-28' },
  { id: 'ey-doberman-stockholm-ux-designer', firmId: 'ey-doberman-stockholm', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-28' },

  // EY Doberman New York — careers page unreachable; entry carried from previous refresh
  { id: 'j-85', firmId: 'ey-doberman-newyork', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-13' },

  { id: 'capgemini-invent-paris-senior-ux-designer', firmId: 'capgemini-invent-paris', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-28' },
  { id: 'capgemini-invent-paris-experience-designer-ii', firmId: 'capgemini-invent-paris', title: 'Experience Designer II', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-28' },
  { id: 'capgemini-invent-paris-senior-service-designer', firmId: 'capgemini-invent-paris', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-28' },
  { id: 'sopra-steria-paris-ux-ui-designer-confirme', firmId: 'sopra-steria-paris', title: 'UX/UI Designer confirme - SBS', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-05-28' },
  { id: 'sopra-steria-paris-ux-ui-designer-digiboost', firmId: 'sopra-steria-paris', title: 'UX/UI Designer - Digiboost', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-28' },

  // Cinode customer roster
  { id: 'consid-senior-ux-writer', firmId: 'consid', title: 'Senior UX Writer / Content Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-03-31' },
  { id: 'consid-ux-designer', firmId: 'consid', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-28' },
  { id: 'consid-ux-lead', firmId: 'consid', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-05-28' },
  { id: 'hiq-ui-designer', firmId: 'hiq', title: 'UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-28' },
  { id: 'hiq-service-designer', firmId: 'hiq', title: 'Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-28' },
  { id: 'twoday-ux-ui-service-designer', firmId: 'twoday', title: 'UX / UI / Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-28' },
  { id: 'twoday-ux-designer', firmId: 'twoday', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-28' },
  { id: 'nitor-senior-ux-designer', firmId: 'nitor', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-28' },
  { id: 'nitor-senior-digital-designer', firmId: 'nitor', title: 'Senior Digital Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-28' },
  { id: 'telia-ux-designer', firmId: 'telia', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-28' },
  { id: 'telia-ux-designer-halebop', firmId: 'telia', title: 'UX Designer, Halebop', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-28' },
  { id: 'knightec-ux-designer', firmId: 'knightec', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-28' },
  { id: 'knightec-junior-ux-designer', firmId: 'knightec', title: 'Junior UX Designer', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-05-28' },
  { id: 'knightec-ux-ui-designer', firmId: 'knightec', title: 'UX/UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-03-11' },
  { id: 'knightec-service-designer', firmId: 'knightec', title: 'Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-28' },
  { id: 'knightec-senior-interaktionsdesigner', firmId: 'knightec', title: 'Senior Interaktionsdesigner', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-28' },
  { id: 'prevas-ux-designer', firmId: 'prevas', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-28' },
  { id: 'hm-digital-experience-designer', firmId: 'hm', title: 'Digital Experience Designer (UX)', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-28' },
  { id: 'castra-erfaren-ux-designer', firmId: 'castra', title: 'Erfaren UX-designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-28' },
  { id: 'softhouse-ux-ui-designer', firmId: 'softhouse', title: 'UX/UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-28' },
];
