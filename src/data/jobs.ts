import type { Discipline, Seniority } from './taxonomy';

/** ISO date stamped by the jobs-refresher pipeline on each successful run.
 *  Surfaced in the app footer so users can see how fresh the listings are.
 *  Rewritten in-place by the refresh script; do not edit by hand. */
export const JOBS_LAST_UPDATED = '2026-05-25';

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
  // Stockholm — design studios (live scrape 2026-05-25)
  { id: 'acne-junior-digital-designer', firmId: 'acne', title: 'Junior Digital Designer', discipline: 'Visual Designer', seniority: 'Junior', postedAt: '2026-05-25' },
  { id: 'bvd-3d-motion-designer', firmId: 'bvd', title: '3D & Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-05-25' },
  { id: 'bvd-motion-designer', firmId: 'bvd', title: 'Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-05-25' },
  { id: 'kurppa-hosk-packaging-industrial-designer', firmId: 'kurppa-hosk', title: 'Packaging/Industrial Designer', discipline: 'Industrial Designer', seniority: 'Mid', postedAt: '2026-05-25' },
  { id: 'goodbye-kansas-senior-realtime-tech-artist', firmId: 'goodbye-kansas', title: 'Senior Realtime Tech Artist', discipline: 'CG Generalist', seniority: 'Senior', postedAt: '2026-05-25' },
  { id: 'goodbye-kansas-realtime-fx-artist', firmId: 'goodbye-kansas', title: 'Realtime FX Artist', discipline: 'CG Generalist', seniority: 'Mid', postedAt: '2026-05-25' },

  // Stockholm — careers page unreachable; existing entries preserved
  { id: 'j-4', firmId: 'snask', title: 'Lead Brand Designer', discipline: 'Brand Designer', seniority: 'Lead', postedAt: daysAgo(3) },

  // Helsinki — careers page unreachable; existing entry preserved
  { id: 'j-11', firmId: 'kurppa', title: 'Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: daysAgo(5) },

  // Oslo
  { id: 'bakken-baeck-lead-product-designer', firmId: 'bakken-baeck', title: 'Lead Product Designer', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-05-25' },
  { id: 'bakken-baeck-product-designer', firmId: 'bakken-baeck', title: 'Product Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-25' },
  { id: 'bakken-baeck-senior-brand-designer', firmId: 'bakken-baeck', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-25' },
  { id: 'visma-oslo-ux-intern', firmId: 'visma-oslo', title: 'UX Intern', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-05-25' },

  // Copenhagen — careers page unreachable; existing entry preserved
  { id: 'j-15', firmId: 'e-types', title: 'Type Designer', discipline: 'Type Designer', seniority: 'Senior', postedAt: daysAgo(3) },

  // London — design studios
  { id: 'dn-co-senior-brand-and-motion-designer', firmId: 'dn-co', title: 'Senior Brand and Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-05-25' },
  { id: 'moving-brands-ux-designer', firmId: 'moving-brands', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-25' },
  { id: 'moving-brands-designer', firmId: 'moving-brands', title: 'Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-05-25' },
  { id: 'mother-design-senior-branding-designer', firmId: 'mother-design', title: 'Senior Branding Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-25' },

  // London — enterprise consultancies
  { id: 'accenture-song-london-digital-design-lead', firmId: 'accenture-song-london', title: 'Digital Design Lead – Accenture Song', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-05-25' },
  { id: 'accenture-song-london-junior-product-designer', firmId: 'accenture-song-london', title: 'Brand Campaign Junior Product Designer', discipline: 'UI Designer', seniority: 'Junior', postedAt: '2026-05-25' },
  { id: 'accenture-song-london-midweight-product-designer', firmId: 'accenture-song-london', title: 'Brand Campaign Midweight Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-25' },
  { id: 'deloitte-digital-london-creative-designer', firmId: 'deloitte-digital-london', title: 'Deloitte Digital Creative Designer – Consultant to Manager', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-25' },
  { id: 'deloitte-digital-london-ux-designer', firmId: 'deloitte-digital-london', title: 'Deloitte Digital UX Designer – Consultant', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-25' },
  { id: 'deloitte-digital-london-experience-designer', firmId: 'deloitte-digital-london', title: 'Deloitte Digital Experience Designer / Service Designer – Consultant to Manager', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-25' },
  { id: 'publicis-sapient-london-senior-ux-designer', firmId: 'publicis-sapient-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-25' },
  { id: 'frog-london-creative-director-brand', firmId: 'frog-london', title: 'Creative Director, Brand', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-03-24' },

  // London — unreachable; existing entries preserved
  { id: 'j-59', firmId: 'cognizant-london', title: 'Creative Director, Digital Practice', discipline: 'Creative Director', seniority: 'Head of', postedAt: daysAgo(7) },
  { id: 'j-61', firmId: 'tcs-interactive-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: daysAgo(5) },

  // Ireland
  { id: 'accenture-song-dublin-design-system-specialist', firmId: 'accenture-song-dublin', title: 'Design System Specialist – UX/UI', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-25' },

  // Germany
  { id: 'mutabor-art-copy-team', firmId: 'mutabor', title: 'Art/Copy Team / Advertising', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-05-25' },
  { id: 'mutabor-executive-creative-director', firmId: 'mutabor', title: 'Executive Creative Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-25' },
  { id: 'edenspiekermann-senior-ui-ux-designer', firmId: 'edenspiekermann', title: 'Senior UI/UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-25' },
  { id: 'edenspiekermann-senior-designer', firmId: 'edenspiekermann', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-25' },
  { id: 'edenspiekermann-ui-ux-designer-berlin', firmId: 'edenspiekermann', title: 'UI/UX Designer – Berlin', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-25' },
  { id: 'edenspiekermann-ui-ux-designer-leipzig', firmId: 'edenspiekermann', title: 'UI/UX Designer – Leipzig', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-25' },
  { id: 'edenspiekermann-senior-interaction-designer', firmId: 'edenspiekermann', title: 'Senior Interaction Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-25' },
  { id: 'edenspiekermann-internship-visual-design-brand', firmId: 'edenspiekermann', title: 'Internship: Visual Design & Brand', discipline: 'Visual Designer', seniority: 'Junior', postedAt: '2026-05-25' },
  { id: 'frog-munich-senior-experience-designer', firmId: 'frog-munich', title: 'Senior Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-02-24' },

  // Netherlands
  { id: 'random-studio-medior-graphic-designer', firmId: 'random-studio', title: 'Medior Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-25' },
  { id: 'random-studio-senior-spatial-designer', firmId: 'random-studio', title: 'Senior Spatial Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-25' },

  // United States — New York
  { id: 'collins-senior-designer', firmId: 'collins', title: 'Senior Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-25' },
  { id: 'deloitte-digital-newyork-senior-ux-designer', firmId: 'deloitte-digital-newyork', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-25' },
  { id: 'mckinsey-design-newyork-digital-product-designer', firmId: 'mckinsey-design-newyork', title: 'Digital Product Designer – McKinsey Design', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-25' },
  { id: 'mckinsey-design-newyork-senior-experience-designer', firmId: 'mckinsey-design-newyork', title: 'Senior Experience Designer – McKinsey Digital', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-25' },
  { id: 'mckinsey-design-newyork-junior-experience-designer', firmId: 'mckinsey-design-newyork', title: 'Junior Experience Designer – McKinsey Digital', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-05-25' },
  { id: 'publicis-sapient-newyork-associate-design-director-ui', firmId: 'publicis-sapient-newyork', title: 'Associate Design Director - UI', discipline: 'Art Director', seniority: 'Lead', postedAt: '2026-05-25' },

  // New York — unreachable; existing entry preserved
  { id: 'j-60', firmId: 'cognizant-newyork', title: 'Senior 3D Artist, Immersive', discipline: '3D Artist', seniority: 'Senior', postedAt: daysAgo(3) },

  // United States — San Francisco
  { id: 'ideo-sanfrancisco-senior-visual-communication-designer', firmId: 'ideo-sanfrancisco', title: 'Senior Visual Communication Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-25' },
  { id: 'ideo-sanfrancisco-visual-communication-design-lead', firmId: 'ideo-sanfrancisco', title: 'Visual Communication Design Lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-05-25' },
  { id: 'ideo-sanfrancisco-senior-designer-visual-interaction', firmId: 'ideo-sanfrancisco', title: 'Senior Designer, Visual Interaction Design', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-05-25' },
  { id: 'ideo-sanfrancisco-design-research-lead', firmId: 'ideo-sanfrancisco', title: 'Design Research Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-05-25' },
  { id: 'ideo-sanfrancisco-senior-industrial-designer', firmId: 'ideo-sanfrancisco', title: 'Senior Industrial Designer', discipline: 'Industrial Designer', seniority: 'Senior', postedAt: '2026-05-25' },

  // United States — Portland
  { id: 'instrument-creative-director', firmId: 'instrument', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-05-25' },
  { id: 'instrument-executive-creative-director', firmId: 'instrument', title: 'Executive Creative Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-25' },

  // United States — San Francisco (unreachable; existing entry preserved)
  { id: 'j-40', firmId: 'character-sf', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: daysAgo(4) },

  // Canada
  { id: 'metalab-brand-director', firmId: 'metalab', title: 'Brand Director', discipline: 'Brand Designer', seniority: 'Head of', postedAt: '2026-05-25' },
  { id: 'metalab-design-director', firmId: 'metalab', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-25' },
  { id: 'metalab-design-lead', firmId: 'metalab', title: 'Design Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-05-25' },
  { id: 'metalab-executive-design-director', firmId: 'metalab', title: 'Executive Design Director (Brand & Product)', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-25' },
  { id: 'metalab-motion-design-specialist', firmId: 'metalab', title: 'Motion Design Specialist', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-05-25' },
  { id: 'metalab-principal-brand-designer', firmId: 'metalab', title: 'Principal Brand Designer', discipline: 'Brand Designer', seniority: 'Principal', postedAt: '2026-05-25' },
  { id: 'metalab-principal-product-designer', firmId: 'metalab', title: 'Principal Product Designer', discipline: 'UX Designer', seniority: 'Principal', postedAt: '2026-05-25' },
  { id: 'metalab-senior-brand-designer-marketing', firmId: 'metalab', title: 'Senior Brand Designer (Marketing)', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-25' },
  { id: 'metalab-ai-native-product-designer', firmId: 'metalab', title: 'AI Native Product Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-25' },
  { id: 'sid-lee-art-director', firmId: 'sid-lee', title: 'Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-05-25' },
  { id: 'sid-lee-art-director-montreal', firmId: 'sid-lee', title: 'Art Director (Directeur.trice artistique)', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-05-25' },
  { id: 'sid-lee-ui-designer', firmId: 'sid-lee', title: 'UI Designer (Designer UI)', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-25' },
  { id: 'sid-lee-senior-designer', firmId: 'sid-lee', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-25' },
  { id: 'sid-lee-creative-team', firmId: 'sid-lee', title: 'Creative Team (Art Director + Copywriter pair)', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-04-13' },
  { id: 'sid-lee-design-director-global-task-force', firmId: 'sid-lee', title: 'Design Director - Global Task Force', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-25' },
  { id: 'sid-lee-creative-director-ny', firmId: 'sid-lee', title: 'Creative Director, NY', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-25' },

  // Iceland — careers page unreachable; existing entry preserved
  { id: 'j-45', firmId: 'ueno', title: 'Senior UI Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: daysAgo(6) },

  // Switzerland
  { id: 'frontify-creative-principal-product-designer', firmId: 'frontify-creative', title: 'Principal Product Designer - Design Systems', discipline: 'UX Designer', seniority: 'Principal', postedAt: '2026-05-25' },

  // Sweden — engineering & IT consultancies
  { id: 'afry-stockholm-ux-ui-designer', firmId: 'afry-stockholm', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-25' },
  { id: 'consid-senior-ux-writer', firmId: 'consid', title: 'Senior UX-writer / Content Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-25' },
  { id: 'consid-ux-designer', firmId: 'consid', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-25' },
  { id: 'hiq-ui-designer', firmId: 'hiq', title: 'UI-Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-05-25' },
  { id: 'hiq-ux-designer', firmId: 'hiq', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-25' },
  { id: 'nitor-senior-ux-designer', firmId: 'nitor', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-25' },
  { id: 'nitor-senior-digital-designer', firmId: 'nitor', title: 'Senior Digital Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-25' },
  { id: 'telia-ux-ui-designer', firmId: 'telia', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-25' },
  { id: 'telia-senior-ux-designer', firmId: 'telia', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-25' },
  { id: 'knightec-ux-ui-designer', firmId: 'knightec', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-25' },
  { id: 'knightec-service-designer', firmId: 'knightec', title: 'Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-25' },
  { id: 'knightec-ux-designer', firmId: 'knightec', title: 'UX-Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-25' },
  { id: 'prevas-ux-designer', firmId: 'prevas', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-25' },
  { id: 'hm-digital-product-designer', firmId: 'hm', title: 'Digital Product Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-05' },
  { id: 'softhouse-ux-ui-designer', firmId: 'softhouse', title: 'UX/UI-designer till Softhouse Smaland', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2024-11-25' },
  { id: 'castra-ux-designer-senior', firmId: 'castra', title: 'Vi söker en erfaren UX-designer!', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2025-03-21' },
  { id: 'togethertech-senior-ux-designer', firmId: 'togethertech', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-25' },

  // Sweden — Knowit (all offices unreachable; existing entries preserved)
  { id: 'j-52', firmId: 'knowit-stockholm', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: daysAgo(3) },
  { id: 'j-53', firmId: 'knowit-stockholm', title: 'Art Director, Brand Practice', discipline: 'Art Director', seniority: 'Senior', postedAt: hoursAgo(8) },

  // Norway — Knowit (unreachable; existing entry preserved)
  { id: 'j-54', firmId: 'knowit-oslo', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: daysAgo(6) },

  // Finland — Knowit (unreachable; existing entry preserved)
  { id: 'j-55', firmId: 'knowit-helsinki', title: 'Brand Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: daysAgo(2) },
];
