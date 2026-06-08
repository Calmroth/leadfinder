import type { Discipline, Seniority } from './taxonomy';

/** ISO date stamped by the jobs-refresher pipeline on each successful run.
 *  Surfaced in the app footer so users can see how fresh the listings are.
 *  Rewritten in-place by the refresh script; do not edit by hand. */
export const JOBS_LAST_UPDATED = '2026-06-08';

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
  // Band A -- Scandinavia
  { id: 'goodbye-kansas-realtime-artist-general-application', firmId: 'goodbye-kansas', title: 'Realtime Artist - General Application', discipline: 'CG Generalist', seniority: 'Mid', postedAt: '2026-06-08', agentFound: true },
  { id: 'bakken-baeck-lead-product-designer', firmId: 'bakken-baeck', title: 'Lead Product Designer', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-08', agentFound: true },
  { id: 'bakken-baeck-product-designer', firmId: 'bakken-baeck', title: 'Product Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-08', agentFound: true },
  { id: 'bakken-baeck-senior-brand-designer', firmId: 'bakken-baeck', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-08', agentFound: true },
  // Kept -- careers pages unreachable on this run
  { id: 'j-3', firmId: 'acne', title: 'Visual Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: daysAgo(2) },
  { id: 'j-5', firmId: 'bvd', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: daysAgo(5) },
  { id: 'j-6', firmId: 'kurppa-hosk', title: 'Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: daysAgo(7) },
  { id: 'j-11', firmId: 'kurppa', title: 'Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: daysAgo(5) },

  // Band A -- London / Germany / Netherlands / Italy
  { id: 'dn-co-senior-brand-designer-maternity-cover', firmId: 'dn-co', title: 'Senior Brand Designer (Maternity Cover)', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-08', agentFound: true },
  { id: 'random-studio-medior-graphic-designer', firmId: 'random-studio', title: 'Medior Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-08', agentFound: true },
  // Kept -- careers pages unreachable on this run
  { id: 'j-23', firmId: 'the-mill', title: 'Senior 3D Artist', discipline: '3D Artist', seniority: 'Senior', postedAt: daysAgo(1) },
  { id: 'j-24', firmId: 'the-mill', title: 'CG Lead, Commercials', discipline: 'CG Generalist', seniority: 'Lead', postedAt: daysAgo(8) },
  { id: 'j-32', firmId: 'la-tigre', title: 'Visual Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: daysAgo(4) },

  // Band A -- Americas / Australia / Iceland / Switzerland
  { id: 'instrument-creative-director', firmId: 'instrument', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-08', agentFound: true },
  { id: 'instrument-executive-creative-director', firmId: 'instrument', title: 'Executive Creative Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-08', agentFound: true },
  { id: 'instrument-freelance-product-and-brand-designers', firmId: 'instrument', title: 'Freelance Product and Brand Designers', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-06-08', agentFound: true },
  { id: 'metalab-executive-design-director-brand-product', firmId: 'metalab', title: 'Executive Design Director (Brand & Product)', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-08', agentFound: true },
  { id: 'metalab-design-lead', firmId: 'metalab', title: 'Design Lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-06-08', agentFound: true },
  { id: 'metalab-principal-product-designer', firmId: 'metalab', title: 'Principal Product Designer', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-06-08', agentFound: true },
  { id: 'metalab-brand-director', firmId: 'metalab', title: 'Brand Director', discipline: 'Brand Designer', seniority: 'Head of', postedAt: '2026-06-08', agentFound: true },
  { id: 'metalab-design-director', firmId: 'metalab', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-08', agentFound: true },
  { id: 'metalab-ai-native-product-designer', firmId: 'metalab', title: 'AI Native Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-08', agentFound: true },
  { id: 'metalab-motion-design-specialist', firmId: 'metalab', title: 'Motion Design Specialist', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-08', agentFound: true },
  { id: 'sid-lee-graphic-designer', firmId: 'sid-lee', title: 'Designer Graphique / Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-08', agentFound: true },
  { id: 'sid-lee-art-director', firmId: 'sid-lee', title: 'Directeur.trice Artistique / Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-08', agentFound: true },
  { id: 'sid-lee-senior-art-director', firmId: 'sid-lee', title: 'Directeur.trice Artistique Senior / Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-08', agentFound: true },
  { id: 'sid-lee-production-designer', firmId: 'sid-lee', title: 'Infographiste / Production Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-08', agentFound: true },
  { id: 'sid-lee-intermediate-creative-team', firmId: 'sid-lee', title: 'Equipe Creative Intermediaire / Intermediate Creative Team', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-08', agentFound: true },
  { id: 'sid-lee-junior-creative-team', firmId: 'sid-lee', title: 'Equipe Creative Junior / Jr. Creative Team', discipline: 'Art Director', seniority: 'Junior', postedAt: '2026-06-08', agentFound: true },
  // Kept -- careers pages unreachable on this run
  { id: 'j-33', firmId: 'collins', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: daysAgo(1) },
  { id: 'j-34', firmId: 'collins', title: 'Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: hoursAgo(14), agentFound: true },
  { id: 'j-36', firmId: 'gretel', title: 'Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: daysAgo(6) },
  { id: 'j-40', firmId: 'character-sf', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: daysAgo(4) },

  // Band C -- Nordic engineering consultancies
  { id: 'afry-gothenburg-experienced-visualization-and-graphical-designer-lead', firmId: 'afry-gothenburg', title: 'Experienced Visualization and Graphical Designer Lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-05-22', agentFound: true },
  { id: 'nexer-gothenburg-erfaren-service-designer-till-nexer-maverick', firmId: 'nexer-gothenburg', title: 'Erfaren Service Designer till Nexer Maverick', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-04-07', agentFound: true },
  { id: 'knowit-oslo-senior-ux-designere', firmId: 'knowit-oslo', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-08', agentFound: true },
  { id: 'tietoevry-helsinki-junior-ux-designer-tietoevry-create', firmId: 'tietoevry-helsinki', title: 'Junior UX Designer - Tietoevry Create', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-06-08', agentFound: true },
  { id: 'tietoevry-stockholm-ux-ui-designer-tieto-banktech', firmId: 'tietoevry-stockholm', title: 'UX/UI Designer - Tieto Banktech', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-03-06', agentFound: true },
  { id: 'visma-oslo-head-of-design-and-user-experience', firmId: 'visma-oslo', title: 'Head of Design and User Experience', discipline: 'UX Designer', seniority: 'Head of', postedAt: '2026-06-08', agentFound: true },

  // Band C -- Global IT consultancies
  { id: 'infosys-wongdoody-london-ux-director', firmId: 'infosys-wongdoody-london', title: 'UX Director', discipline: 'UX Designer', seniority: 'Head of', postedAt: '2026-06-08', agentFound: true },

  // Band B -- Global enterprise consultancies
  { id: 'accenture-song-dublin-design-system-specialist-uxui', firmId: 'accenture-song-dublin', title: 'Design System Specialist - UX/UI', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-05-06', agentFound: true },
  { id: 'deloitte-digital-newyork-senior-ux-designer', firmId: 'deloitte-digital-newyork', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-08', agentFound: true },
  { id: 'deloitte-digital-london-ux-designer-consultant', firmId: 'deloitte-digital-london', title: 'UX Designer - Consultant', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-08', agentFound: true },
  { id: 'deloitte-digital-stockholm-ux-designer', firmId: 'deloitte-digital-stockholm', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-02-20', agentFound: true },
  { id: 'ideo-sanfrancisco-senior-visual-communication-designer', firmId: 'ideo-sanfrancisco', title: 'Senior Visual Communication Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-08', agentFound: true },
  { id: 'ideo-sanfrancisco-visual-communication-design-lead', firmId: 'ideo-sanfrancisco', title: 'Visual Communication Design Lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-06-08', agentFound: true },
  { id: 'ideo-tokyo-interaction-designer', firmId: 'ideo-tokyo', title: 'Interaction Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-08', agentFound: true },
  { id: 'frog-london-midweight-product-designer', firmId: 'frog-london', title: 'Midweight Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-07', agentFound: true },
  { id: 'frog-munich-senior-experience-designer', firmId: 'frog-munich', title: 'Senior Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-04-07', agentFound: true },
  { id: 'publicis-sapient-newyork-ui-designer', firmId: 'publicis-sapient-newyork', title: 'UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-08', agentFound: true },
  { id: 'publicis-sapient-newyork-associate-design-director-ui', firmId: 'publicis-sapient-newyork', title: 'Associate Design Director - UI', discipline: 'UI Designer', seniority: 'Head of', postedAt: '2026-06-08', agentFound: true },
  { id: 'publicis-sapient-london-ux-ui-designer-saas', firmId: 'publicis-sapient-london', title: 'UX/UI Designer - SaaS', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-08', agentFound: true },
  { id: 'capgemini-invent-paris-experience-designer', firmId: 'capgemini-invent-paris', title: 'Experience Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-08', agentFound: true },
  { id: 'capgemini-invent-paris-senior-ux-designer', firmId: 'capgemini-invent-paris', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-08', agentFound: true },
  { id: 'sopra-steria-paris-ux-ui-designer-confirme', firmId: 'sopra-steria-paris', title: 'UX/UI Designer confirmé', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-08', agentFound: true },
  { id: 'sopra-steria-paris-designer-direction-artistique', firmId: 'sopra-steria-paris', title: 'Designer - Direction Artistique', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-01', agentFound: true },

  // Cinode customer roster
  { id: 'consid-ux-designer-stockholm', firmId: 'consid', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-08', agentFound: true },
  { id: 'consid-senior-ux-writer-content-designer', firmId: 'consid', title: 'Senior UX-writer / Content Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-08', agentFound: true },
  { id: 'twoday-senior-ux-designer', firmId: 'twoday', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-01-11', agentFound: true },
  { id: 'twoday-ux-designer-norway', firmId: 'twoday', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-08', agentFound: true },
  { id: 'nitor-senior-ux-designer', firmId: 'nitor', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-08', agentFound: true },
  { id: 'nitor-senior-digital-designer', firmId: 'nitor', title: 'Senior Digital Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-08', agentFound: true },
  { id: 'telia-ux-designer', firmId: 'telia', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-08', agentFound: true },
  { id: 'telia-ux-ui-designer-vilnius', firmId: 'telia', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-08', agentFound: true },
  { id: 'knightec-senior-interaktionsdesigner', firmId: 'knightec', title: 'Senior Interaktionsdesigner', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-04-08', agentFound: true },
  { id: 'castra-ux-designer', firmId: 'castra', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2025-03-21', agentFound: true },
];
