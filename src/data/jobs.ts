import type { Discipline, Seniority } from './taxonomy';

/** ISO date stamped by the jobs-refresher pipeline on each successful run.
 *  Surfaced in the app footer so users can see how fresh the listings are.
 *  Rewritten in-place by the refresh script; do not edit by hand. */
export const JOBS_LAST_UPDATED = '2026-06-04';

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
// retain helpers for downstream scripts that import this module
void today, daysAgo, hoursAgo;

export const JOBS: Job[] = [
  // Scandinavia — creative studios
  { id: 'kurppa-hosk-senior-brand-designer', firmId: 'kurppa-hosk', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-04' },
  { id: 'kurppa-hosk-junior-brand-designer', firmId: 'kurppa-hosk', title: 'Junior Brand Designer', discipline: 'Brand Designer', seniority: 'Junior', postedAt: '2026-06-04' },
  { id: 'goodbye-kansas-senior-realtime-tech-artist', firmId: 'goodbye-kansas', title: 'Senior Realtime Tech Artist', discipline: '3D Artist', seniority: 'Senior', postedAt: '2026-06-04' },
  { id: 'goodbye-kansas-realtime-fx-artist', firmId: 'goodbye-kansas', title: 'Realtime FX Artist', discipline: '3D Artist', seniority: 'Mid', postedAt: '2026-06-04' },
  { id: 'bakken-baeck-freelance-senior-motion-designer', firmId: 'bakken-baeck', title: 'Freelance — Senior Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-06-04' },
  { id: 'bakken-baeck-freelance-senior-digital-designer', firmId: 'bakken-baeck', title: 'Freelance — Senior Digital Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-04' },
  { id: 'bakken-baeck-freelance-senior-art-director', firmId: 'bakken-baeck', title: 'Freelance — Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-04' },
  { id: 'bakken-baeck-lead-product-designer', firmId: 'bakken-baeck', title: 'Lead Product Designer', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-06-04' },
  { id: 'bakken-baeck-senior-brand-designer', firmId: 'bakken-baeck', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-04' },

  // UK — creative studios
  { id: 'pentagram-senior-graphic-designer', firmId: 'pentagram', title: 'Senior Graphic Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2025-12-23' },
  { id: 'pentagram-midweight-designer-brand-systems', firmId: 'pentagram', title: 'Midweight Designer — Brand & Systems', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-01-21' },
  { id: 'wolff-olins-design-director', firmId: 'wolff-olins', title: 'Design Director', discipline: 'Art Director', seniority: 'Lead', postedAt: '2026-06-04' },
  { id: 'wolff-olins-senior-designer', firmId: 'wolff-olins', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-04' },
  { id: 'wolff-olins-senior-motion-designer', firmId: 'wolff-olins', title: 'Senior Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-06-04' },
  { id: 'dn-co-senior-brand-and-motion-designer', firmId: 'dn-co', title: 'Senior Brand and Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-06-04' },
  { id: 'moving-brands-ux-designer', firmId: 'moving-brands', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-04' },
  { id: 'moving-brands-freelance-motion-designer', firmId: 'moving-brands', title: 'Freelance Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-04' },
  { id: 'the-mill-motion-designer', firmId: 'the-mill', title: 'Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-04' },
  { id: 'the-mill-motion-design-lead', firmId: 'the-mill', title: 'Motion Design Lead', discipline: 'Motion Designer', seniority: 'Lead', postedAt: '2026-06-04' },
  { id: 'the-mill-art-director', firmId: 'the-mill', title: 'Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-04' },

  // Germany
  { id: 'mutabor-junior-art-director-digital', firmId: 'mutabor', title: 'Junior Art Director Digital', discipline: 'Art Director', seniority: 'Junior', postedAt: '2026-06-04' },
  { id: 'mutabor-art-director-corporate-identity', firmId: 'mutabor', title: 'Art Director – Corporate Identity', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-04' },
  { id: 'mutabor-senior-motion-designer', firmId: 'mutabor', title: 'Senior Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-06-04' },
  { id: 'edenspiekermann-senior-ui-ux-designer', firmId: 'edenspiekermann', title: 'Senior UI/UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2025-12-22' },
  { id: 'edenspiekermann-ui-ux-designer-berlin', firmId: 'edenspiekermann', title: 'UI/UX Designer – Berlin', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-04' },
  { id: 'edenspiekermann-ui-ux-designer-leipzig', firmId: 'edenspiekermann', title: 'UI/UX Designer – Leipzig', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-04' },
  { id: 'edenspiekermann-senior-designer', firmId: 'edenspiekermann', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-04' },
  { id: 'edenspiekermann-design-director', firmId: 'edenspiekermann', title: 'Design Director', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-06-04' },

  // Netherlands
  { id: 'random-studio-ux-lead', firmId: 'random-studio', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-04' },

  // Americas — creative studios
  { id: 'gretel-senior-designer', firmId: 'gretel', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-04' },
  { id: 'gretel-mid-level-designer', firmId: 'gretel', title: 'Mid Level Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-04' },
  { id: 'instrument-creative-director', firmId: 'instrument', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-04' },
  { id: 'instrument-executive-creative-director', firmId: 'instrument', title: 'Executive Creative Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-04' },
  { id: 'metalab-brand-director', firmId: 'metalab', title: 'Brand Director', discipline: 'Brand Designer', seniority: 'Head of', postedAt: '2026-06-04' },
  { id: 'metalab-principal-product-designer', firmId: 'metalab', title: 'Principal Product Designer', discipline: 'UX Designer', seniority: 'Principal', postedAt: '2026-06-04' },
  { id: 'sid-lee-graphic-designer', firmId: 'sid-lee', title: 'Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-03' },
  { id: 'sid-lee-art-director', firmId: 'sid-lee', title: 'Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-04' },
  { id: 'sid-lee-senior-art-director', firmId: 'sid-lee', title: 'Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-04' },
  { id: 'sid-lee-art-director-content', firmId: 'sid-lee', title: 'Art Director, Content', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-04' },

  // Kept: careers page unreachable on 2026-06-04 — existence not verified
  { id: 'j-32', firmId: 'la-tigre', title: 'Visual Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-09' },
  { id: 'j-40', firmId: 'character-sf', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-09' },
  { id: 'j-44', firmId: 'for-the-people', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-08' },
  { id: 'j-45', firmId: 'ueno', title: 'Senior UI Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-05-07' },
  { id: 'j-102', firmId: 'tretton37', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-09' },

  // Band C — Engineering / IT consultancies
  { id: 'afry-stockholm-ux-ui-designer', firmId: 'afry-stockholm', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-04' },
  { id: 'afry-gothenburg-ux-ui-designer', firmId: 'afry-gothenburg', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-04' },
  { id: 'nexer-gothenburg-erfaren-service-designer', firmId: 'nexer-gothenburg', title: 'Erfaren Service Designer till Nexer Maverick', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-04-07' },
  { id: 'nexer-gothenburg-design-system-ux-ui-designer', firmId: 'nexer-gothenburg', title: 'Design System UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2025-08-15' },
  { id: 'nexer-stockholm-senior-ux-designer', firmId: 'nexer-stockholm', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-02-06' },
  { id: 'nexer-stockholm-design-system-ux-ui-designer', firmId: 'nexer-stockholm', title: 'Design System UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2025-08-15' },
  { id: 'knowit-stockholm-senior-ux-designer', firmId: 'knowit-stockholm', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-04' },
  { id: 'tietoevry-helsinki-senior-ux-ui-designer', firmId: 'tietoevry-helsinki', title: 'Senior UX/UI Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-04' },
  { id: 'tietoevry-stockholm-senior-ux-ui-designer', firmId: 'tietoevry-stockholm', title: 'Senior UX/UI Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-04' },
  { id: 'tietoevry-stockholm-ux-ui-designer-banktech', firmId: 'tietoevry-stockholm', title: 'UX/UI Designer — Tieto Banktech', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-03-06' },
  { id: 'visma-oslo-ux-designer', firmId: 'visma-oslo', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-04' },
  { id: 'cognizant-london-senior-product-designer', firmId: 'cognizant-london', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2025-11-01' },
  { id: 'cognizant-newyork-entry-level-ui-ux-experience-designer', firmId: 'cognizant-newyork', title: 'Entry-level Moment UI/UX Experience Designer', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-03-01' },
  { id: 'cognizant-newyork-ux-designer', firmId: 'cognizant-newyork', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-04' },
  { id: 'cognizant-newyork-lead-ux-designer', firmId: 'cognizant-newyork', title: 'Lead UX Designer', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-04' },
  { id: 'cognizant-newyork-senior-ux-designer', firmId: 'cognizant-newyork', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-04' },
  { id: 'infosys-wongdoody-london-creative-director-visual-design', firmId: 'infosys-wongdoody-london', title: 'Creative Director — Visual Design', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-02-23' },
  { id: 'infosys-wongdoody-london-ux-director', firmId: 'infosys-wongdoody-london', title: 'UX Director', discipline: 'UX Designer', seniority: 'Head of', postedAt: '2026-06-04' },
  { id: 'infosys-wongdoody-london-ux-lead', firmId: 'infosys-wongdoody-london', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-04' },

  // Band B — Global enterprise consultancies
  { id: 'accenture-song-dublin-design-system-specialist', firmId: 'accenture-song-dublin', title: 'Design System Specialist — UX/UI', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-04' },
  { id: 'deloitte-digital-newyork-lead-ux-product-designer', firmId: 'deloitte-digital-newyork', title: 'Lead, UX Product Designer', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-04' },
  { id: 'deloitte-digital-newyork-manager-ux-product-design', firmId: 'deloitte-digital-newyork', title: 'Manager, UX Product Design', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-04' },
  { id: 'deloitte-digital-newyork-senior-designer-ux-research', firmId: 'deloitte-digital-newyork', title: 'Senior Designer, UX Research', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-04' },
  { id: 'mckinsey-design-newyork-senior-experience-designer', firmId: 'mckinsey-design-newyork', title: 'Senior Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-04' },
  { id: 'mckinsey-design-newyork-design-director', firmId: 'mckinsey-design-newyork', title: 'Design Director', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-06-04' },
  { id: 'mckinsey-design-stockholm-senior-experience-designer', firmId: 'mckinsey-design-stockholm', title: 'Senior Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-04' },
  { id: 'frog-sanfrancisco-senior-service-designer', firmId: 'frog-sanfrancisco', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-04' },
  { id: 'frog-london-creative-director-brand', firmId: 'frog-london', title: 'Creative Director, Brand', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-04' },
  { id: 'frog-london-product-design-director', firmId: 'frog-london', title: 'Product Design Director', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-06-04' },
  { id: 'frog-london-midweight-product-designer', firmId: 'frog-london', title: 'Midweight Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-04' },
  { id: 'frog-munich-senior-experience-designer', firmId: 'frog-munich', title: 'Senior Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-04' },
  { id: 'ibm-ix-newyork-associate-designer-2026', firmId: 'ibm-ix-newyork', title: 'Associate Designer 2026', discipline: 'Visual Designer', seniority: 'Junior', postedAt: '2026-06-04' },
  { id: 'capgemini-invent-paris-creative-director-brand', firmId: 'capgemini-invent-paris', title: 'Creative Director, Brand', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-04' },
  { id: 'capgemini-invent-paris-product-design-director', firmId: 'capgemini-invent-paris', title: 'Product Design Director', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-06-04' },
  { id: 'capgemini-invent-paris-senior-experience-designer', firmId: 'capgemini-invent-paris', title: 'Senior Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-04' },
  { id: 'sopra-steria-paris-ux-ui-designer', firmId: 'sopra-steria-paris', title: 'UX/UI Designer expérimenté(e)', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-04' },

  // Cinode / Nordic consultancy roster
  { id: 'consid-senior-ux-writer-content-designer', firmId: 'consid', title: 'Senior UX-writer / Content Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-04' },
  { id: 'consid-ux-designer', firmId: 'consid', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-04' },
  { id: 'telia-ux-ui-designer-temporary', firmId: 'telia', title: 'UX/UI Designer (temporary position)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-04' },
  { id: 'telia-ux-designer-temporary', firmId: 'telia', title: 'UX Designer (temporary position)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-04' },
  { id: 'telia-senior-ux-designer', firmId: 'telia', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-04' },
  { id: 'prevas-ux-designer', firmId: 'prevas', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-04' },
  { id: 'prevas-ux-visual-designer', firmId: 'prevas', title: 'UX / Visual Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-04' },
  { id: 'hm-art-director', firmId: 'hm', title: 'Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-04' },
  { id: 'forefront-tjanstedesigner', firmId: 'forefront', title: 'Tjänstedesigner', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-04' },
  { id: 'techseed-ux-designer', firmId: 'techseed', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-04' },
  { id: 'techseed-head-of-design', firmId: 'techseed', title: 'Head of Design', discipline: 'UX Designer', seniority: 'Head of', postedAt: '2026-06-04' },
];
