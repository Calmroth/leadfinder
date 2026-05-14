import type { Discipline, Seniority } from './taxonomy';

/** ISO date stamped by the jobs-refresher pipeline on each successful run.
 *  Surfaced in the app footer so users can see how fresh the listings are.
 *  Rewritten in-place by the refresh script; do not edit by hand. */
export const JOBS_LAST_UPDATED = '2026-05-14';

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
  // Stockholm — BVD
  { id: 'bvd-3d-motion-designer', firmId: 'bvd', title: '3D & Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-05-14' },
  { id: 'bvd-motion-designer', firmId: 'bvd', title: 'Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-05-14' },

  // Stockholm — Kurppa Hosk
  { id: 'kurppa-hosk-junior-digital-designer', firmId: 'kurppa-hosk', title: 'Junior Digital Designer', discipline: 'UI Designer', seniority: 'Junior', postedAt: '2026-05-14' },
  { id: 'kurppa-hosk-senior-digital-designer', firmId: 'kurppa-hosk', title: 'Senior Digital Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-05-14' },

  // Stockholm — ACNE Studios
  { id: 'acne-digital-designer', firmId: 'acne', title: 'Digital Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-14' },
  { id: 'acne-junior-digital-designer', firmId: 'acne', title: 'Junior Digital Designer', discipline: 'Visual Designer', seniority: 'Junior', postedAt: '2026-05-14' },

  // Helsinki — Kurppa Studio (unreachable — preserved from previous run)
  { id: 'j-11', firmId: 'kurppa', title: 'Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: daysAgo(5) },

  // Oslo — Bakken & Baeck
  { id: 'bakken-baeck-design-director-digital', firmId: 'bakken-baeck', title: 'Design Director, Digital', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-14' },
  { id: 'bakken-baeck-lead-product-designer', firmId: 'bakken-baeck', title: 'Lead Product Designer', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-05-14' },
  { id: 'bakken-baeck-product-designer', firmId: 'bakken-baeck', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-14' },
  { id: 'bakken-baeck-senior-brand-designer', firmId: 'bakken-baeck', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-14' },

  // Copenhagen — Kontrapunkt
  { id: 'kontrapunkt-concept-designer', firmId: 'kontrapunkt', title: 'Concept Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-05-14' },

  // London — Wolff Olins
  { id: 'wolff-olins-senior-designer', firmId: 'wolff-olins', title: 'Senior Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-14' },
  { id: 'wolff-olins-senior-motion-designer', firmId: 'wolff-olins', title: 'Senior Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-05-14' },
  { id: 'wolff-olins-associate-creative-director', firmId: 'wolff-olins', title: 'Associate Creative Director', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-05-14' },

  // London — DN&Co
  { id: 'dn-co-senior-brand-and-motion-designer', firmId: 'dn-co', title: 'Senior Brand and Motion Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-14' },

  // London — Moving Brands
  { id: 'moving-brands-senior-designer', firmId: 'moving-brands', title: 'Senior Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-14' },
  { id: 'moving-brands-designer', firmId: 'moving-brands', title: 'Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-14' },

  // London — MPC
  { id: 'mpc-3d-generalist', firmId: 'mpc', title: '3D Generalist', discipline: 'CG Generalist', seniority: 'Mid', postedAt: '2026-05-14' },
  { id: 'mpc-compositor', firmId: 'mpc', title: 'Compositor', discipline: 'CG Generalist', seniority: 'Mid', postedAt: '2026-05-14' },

  // Hamburg — Mutabor
  { id: 'mutabor-junior-art-director-digital', firmId: 'mutabor', title: 'Junior Art Director Digital', discipline: 'Art Director', seniority: 'Junior', postedAt: '2026-05-14' },
  { id: 'mutabor-creative-director-fmcg', firmId: 'mutabor', title: 'Creative Director, FMCG', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-14' },
  { id: 'mutabor-ux-designer', firmId: 'mutabor', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-14' },

  // Berlin — Edenspiekermann
  { id: 'edenspiekermann-ux-ui-design-intern', firmId: 'edenspiekermann', title: 'UX/UI Design Intern', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-05-14' },
  { id: 'edenspiekermann-visual-design-brand-intern', firmId: 'edenspiekermann', title: 'Visual Design & Brand Intern', discipline: 'Visual Designer', seniority: 'Junior', postedAt: '2026-05-14' },
  { id: 'edenspiekermann-senior-designer', firmId: 'edenspiekermann', title: 'Senior Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-05-14' },
  { id: 'edenspiekermann-senior-ui-ux-designer', firmId: 'edenspiekermann', title: 'Senior UI/UX Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-05-14' },
  { id: 'edenspiekermann-senior-brand-designer', firmId: 'edenspiekermann', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-14' },
  { id: 'edenspiekermann-ui-ux-designer', firmId: 'edenspiekermann', title: 'UI/UX Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-14' },

  // Amsterdam — Random Studio
  { id: 'random-studio-medior-graphic-designer', firmId: 'random-studio', title: 'Medior Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-14' },
  { id: 'random-studio-senior-spatial-designer', firmId: 'random-studio', title: 'Senior Spatial Designer', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-05-14' },

  // New York — Collins
  { id: 'collins-senior-designer', firmId: 'collins', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-14' },

  // New York / London — Mother Design
  { id: 'mother-design-senior-branding-designer', firmId: 'mother-design', title: 'Senior Branding Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-14' },
  { id: 'mother-design-creative-director', firmId: 'mother-design', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-14' },

  // New York — Gretel
  { id: 'gretel-mid-level-designer', firmId: 'gretel', title: 'Mid Level Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-14' },
  { id: 'gretel-senior-designer', firmId: 'gretel', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-14' },

  // Portland — Instrument
  { id: 'instrument-creative-director', firmId: 'instrument', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-14' },
  { id: 'instrument-senior-designer-generalist', firmId: 'instrument', title: 'Senior Designer, Generalist', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-14' },

  // Victoria — MetaLab
  { id: 'metalab-executive-design-director', firmId: 'metalab', title: 'Executive Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-14' },
  { id: 'metalab-design-lead', firmId: 'metalab', title: 'Design Lead', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-05-14' },
  { id: 'metalab-principal-product-designer', firmId: 'metalab', title: 'Principal Product Designer', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-05-14' },
  { id: 'metalab-brand-director', firmId: 'metalab', title: 'Brand Director', discipline: 'Brand Designer', seniority: 'Head of', postedAt: '2026-05-14' },
  { id: 'metalab-senior-brand-designer', firmId: 'metalab', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-14' },
  { id: 'metalab-principal-brand-designer', firmId: 'metalab', title: 'Principal Brand Designer', discipline: 'Brand Designer', seniority: 'Principal', postedAt: '2026-05-14' },

  // Montreal — Sid Lee
  { id: 'sid-lee-art-director', firmId: 'sid-lee', title: 'Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-05-14' },
  { id: 'sid-lee-senior-art-director', firmId: 'sid-lee', title: 'Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-05-14' },
  { id: 'sid-lee-ui-designer', firmId: 'sid-lee', title: 'UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-14' },
  { id: 'sid-lee-senior-designer', firmId: 'sid-lee', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-14' },

  // Sydney — Method
  { id: 'method-senior-product-designer', firmId: 'method', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-05-14' },

  // Sydney — For The People
  { id: 'for-the-people-design-director', firmId: 'for-the-people', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-14' },

  // Reykjavik — Ueno (unreachable — acquired by X/Twitter, site inactive)
  { id: 'j-45', firmId: 'ueno', title: 'Senior UI Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: daysAgo(6) },

  // Zurich — Frontify Studio
  { id: 'frontify-creative-senior-designer', firmId: 'frontify-creative', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-14' },
  { id: 'frontify-creative-senior-product-designer', firmId: 'frontify-creative', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-05-14' },

  // Engineering & IT consultancies (Band C)
  { id: 'afry-stockholm-ux-ui-designer', firmId: 'afry-stockholm', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-14' },
  { id: 'nexer-gothenburg-experienced-service-designer', firmId: 'nexer-gothenburg', title: 'Experienced Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-14' },
  { id: 'knowit-oslo-senior-ux-designer', firmId: 'knowit-oslo', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-14' },
  { id: 'tietoevry-helsinki-junior-ux-designer', firmId: 'tietoevry-helsinki', title: 'Junior UX Designer', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-05-14' },
  { id: 'tietoevry-stockholm-ux-ui-designer', firmId: 'tietoevry-stockholm', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-03-06' },
  { id: 'tietoevry-stockholm-senior-ux-ui-designer', firmId: 'tietoevry-stockholm', title: 'Senior UX/UI Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-14' },
  { id: 'visma-oslo-ux-intern', firmId: 'visma-oslo', title: 'UX Intern', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-05-14' },
  { id: 'cognizant-london-senior-product-designer', firmId: 'cognizant-london', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-05-14' },
  { id: 'cognizant-london-service-designer', firmId: 'cognizant-london', title: 'Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-14' },
  { id: 'infosys-wongdoody-london-ux-director', firmId: 'infosys-wongdoody-london', title: 'UX Director', discipline: 'UX Designer', seniority: 'Head of', postedAt: '2026-05-14' },
  { id: 'infosys-wongdoody-london-ux-lead', firmId: 'infosys-wongdoody-london', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2025-08-22' },

  // Global enterprise consultancies (Band B)
  { id: 'accenture-song-london-junior-product-designer', firmId: 'accenture-song-london', title: 'Junior Product Designer', discipline: 'UI Designer', seniority: 'Junior', postedAt: '2026-05-14' },
  { id: 'accenture-song-london-ux-designer', firmId: 'accenture-song-london', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-14' },
  { id: 'accenture-song-london-genai-creative-technologist', firmId: 'accenture-song-london', title: 'GenAI Creative Technologist', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-14' },
  { id: 'accenture-song-london-group-creative-director', firmId: 'accenture-song-london', title: 'Group Creative Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-14' },
  { id: 'accenture-song-dublin-interaction-designer', firmId: 'accenture-song-dublin', title: 'Interaction Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-14' },
  { id: 'accenture-song-stockholm-experience-designer', firmId: 'accenture-song-stockholm', title: 'Experience Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-14' },
  { id: 'deloitte-digital-newyork-senior-ux-designer', firmId: 'deloitte-digital-newyork', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-14' },
  { id: 'deloitte-digital-newyork-creative-director-ux', firmId: 'deloitte-digital-newyork', title: 'Creative Director, UX', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-14' },
  { id: 'deloitte-digital-london-creative-designer', firmId: 'deloitte-digital-london', title: 'Creative Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-14' },
  { id: 'deloitte-digital-london-ux-designer', firmId: 'deloitte-digital-london', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-14' },
  { id: 'deloitte-digital-london-product-designer', firmId: 'deloitte-digital-london', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-14' },
  { id: 'ideo-sanfrancisco-industrial-designer', firmId: 'ideo-sanfrancisco', title: 'Industrial Designer', discipline: 'Industrial Designer', seniority: 'Senior', postedAt: '2026-05-14' },
  { id: 'ideo-sanfrancisco-senior-visual-communication-designer', firmId: 'ideo-sanfrancisco', title: 'Senior Visual Communication Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-02-05' },
  { id: 'ideo-sanfrancisco-design-research-lead', firmId: 'ideo-sanfrancisco', title: 'Design Research Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-02-09' },
  { id: 'ideo-tokyo-interaction-designer', firmId: 'ideo-tokyo', title: 'Interaction Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-14' },
  { id: 'mckinsey-design-newyork-ux-designer', firmId: 'mckinsey-design-newyork', title: 'UX Designer, Experience Design', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-14' },
  { id: 'mckinsey-design-newyork-junior-experience-designer', firmId: 'mckinsey-design-newyork', title: 'Junior Experience Designer', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-05-14' },
  { id: 'mckinsey-design-stockholm-senior-designer', firmId: 'mckinsey-design-stockholm', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-14' },
  { id: 'frog-london-senior-ux-designer', firmId: 'frog-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-14' },
  { id: 'frog-munich-experience-designer', firmId: 'frog-munich', title: 'Experience Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-14' },
  { id: 'ibm-ix-newyork-senior-ux-designer', firmId: 'ibm-ix-newyork', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-14' },
  { id: 'ibm-ix-newyork-entry-level-designer', firmId: 'ibm-ix-newyork', title: 'Entry Level Designer', discipline: 'Visual Designer', seniority: 'Junior', postedAt: '2026-05-14' },
  { id: 'publicis-sapient-london-senior-ux-designer', firmId: 'publicis-sapient-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-14' },
  { id: 'publicis-sapient-london-ux-ui-designer', firmId: 'publicis-sapient-london', title: 'UX/UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-14' },
  { id: 'ey-doberman-stockholm-ux-designer', firmId: 'ey-doberman-stockholm', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-14' },
  { id: 'capgemini-invent-paris-experience-designer', firmId: 'capgemini-invent-paris', title: 'Experience Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-14' },
  { id: 'capgemini-invent-paris-senior-ux-designer', firmId: 'capgemini-invent-paris', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-14' },
  { id: 'capgemini-invent-paris-motion-designer', firmId: 'capgemini-invent-paris', title: 'Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-05-14' },
  { id: 'sopra-steria-paris-ux-ui-designer-sbs', firmId: 'sopra-steria-paris', title: 'UX/UI Designer, SBS', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-05-14' },
  { id: 'sopra-steria-paris-ux-ui-designer-bl-solutions', firmId: 'sopra-steria-paris', title: 'UX/UI Designer, BL Solutions', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-14' },
  { id: 'sopra-steria-paris-ux-designer-defense', firmId: 'sopra-steria-paris', title: 'UX Designer, Defense & Security', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-14' },

  // Cinode customer roster
  { id: 'consid-senior-ux-writer', firmId: 'consid', title: 'Senior UX Writer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-14' },
  { id: 'consid-ux-designer', firmId: 'consid', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-14' },
  { id: 'hiq-ux-designer', firmId: 'hiq', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-14' },
  { id: 'telia-ux-designer', firmId: 'telia', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-14' },

  // Cinode roster — scraping agent failed; preserved from previous run
  { id: 'j-96', firmId: 'prevas', title: 'Industrial Designer, Embedded', discipline: 'Industrial Designer', seniority: 'Mid', postedAt: daysAgo(7) },
  { id: 'j-97', firmId: 'b3', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: daysAgo(3) },
  { id: 'j-98', firmId: 'omegapoint', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: daysAgo(5) },
  { id: 'j-99', firmId: 'forefront', title: 'Lead UX Designer', discipline: 'UX Designer', seniority: 'Lead', postedAt: daysAgo(2) },
  { id: 'j-100', firmId: 'centigo', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: daysAgo(6) },
  { id: 'j-101', firmId: 'bybrick', title: 'Senior UI Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: hoursAgo(7), agentFound: true },
  { id: 'j-102', firmId: 'tretton37', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: daysAgo(4) },
  { id: 'j-103', firmId: 'plantvision', title: 'Industrial Designer, Pharma', discipline: 'Industrial Designer', seniority: 'Senior', postedAt: daysAgo(9) },
  { id: 'j-104', firmId: 'advania-reykjavik', title: 'Senior UI Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: daysAgo(5) },
  { id: 'j-105', firmId: 'softhouse', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: daysAgo(2) },
];
