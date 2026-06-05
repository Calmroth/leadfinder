import type { Discipline, Seniority } from './taxonomy';

/** ISO date stamped by the jobs-refresher pipeline on each successful run.
 *  Surfaced in the app footer so users can see how fresh the listings are.
 *  Rewritten in-place by the refresh script; do not edit by hand. */
export const JOBS_LAST_UPDATED = '2026-06-05';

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
export const daysAgo = (n: number) => {
  const d = new Date(today);
  d.setDate(d.getDate() - n);
  return d.toISOString();
};
export const hoursAgo = (n: number) => {
  const d = new Date(today);
  d.setHours(d.getHours() - n);
  return d.toISOString();
};

export const JOBS: Job[] = [
  // Stockholm -- BVD
  { id: 'bvd-motion-designer', firmId: 'bvd', title: 'Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-05' },

  // Stockholm -- Kurppa Hosk
  { id: 'kurppa-hosk-senior-brand-designer', firmId: 'kurppa-hosk', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-05' },
  { id: 'kurppa-hosk-junior-brand-designer', firmId: 'kurppa-hosk', title: 'Junior Brand Designer', discipline: 'Brand Designer', seniority: 'Junior', postedAt: '2026-06-05' },

  // Oslo -- Bakken & Bæck
  { id: 'bakken-baeck-lead-product-designer', firmId: 'bakken-baeck', title: 'Lead Product Designer', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-05' },
  { id: 'bakken-baeck-product-designer', firmId: 'bakken-baeck', title: 'Product Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-05' },
  { id: 'bakken-baeck-senior-brand-designer', firmId: 'bakken-baeck', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-05' },
  { id: 'bakken-baeck-freelance-senior-art-director', firmId: 'bakken-baeck', title: 'Freelance Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-05' },
  { id: 'bakken-baeck-freelance-senior-digital-designer', firmId: 'bakken-baeck', title: 'Freelance Senior Digital Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-05' },
  { id: 'bakken-baeck-freelance-senior-motion-designer', firmId: 'bakken-baeck', title: 'Freelance Senior Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-06-05' },

  // London -- Pentagram
  { id: 'pentagram-mid-weight-designer-brand-systems', firmId: 'pentagram', title: 'Mid-weight Designer – Brand & Systems', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-01-26' },

  // London -- Wolff Olins
  { id: 'wolff-olins-senior-designer', firmId: 'wolff-olins', title: 'Senior Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-05' },
  { id: 'wolff-olins-associate-creative-director', firmId: 'wolff-olins', title: 'Associate Creative Director', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-06-05' },

  // London -- DN&Co
  { id: 'dn-co-senior-brand-designer-maternity-cover', firmId: 'dn-co', title: 'Senior Brand Designer (Maternity Cover)', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-05' },

  // London -- The Mill
  { id: 'the-mill-designer-animator', firmId: 'the-mill', title: 'Designer/Animator', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-05' },
  { id: 'the-mill-art-director', firmId: 'the-mill', title: 'Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-05' },

  // London -- MPC
  { id: 'mpc-lead-vfx-concept-artist', firmId: 'mpc', title: 'Lead VFX Concept Artist', discipline: 'Concept Artist', seniority: 'Lead', postedAt: '2026-06-05' },
  { id: 'mpc-previs-generalist', firmId: 'mpc', title: 'Previs Generalist', discipline: 'CG Generalist', seniority: 'Mid', postedAt: '2026-06-05' },

  // Hamburg -- Mutabor
  { id: 'mutabor-junior-art-director-digital', firmId: 'mutabor', title: 'Junior Art Director Digital', discipline: 'Art Director', seniority: 'Junior', postedAt: '2026-06-05' },
  { id: 'mutabor-art-director-design', firmId: 'mutabor', title: 'Art Director Design', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-05' },
  { id: 'mutabor-art-director-corporate-identity', firmId: 'mutabor', title: 'Art Director – Corporate Identity', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-05' },
  { id: 'mutabor-design-director', firmId: 'mutabor', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-05' },
  { id: 'mutabor-creative-director-fmcg', firmId: 'mutabor', title: 'Creative Director – FMCG', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-05' },
  { id: 'mutabor-senior-motion-designer', firmId: 'mutabor', title: 'Senior Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-06-05' },

  // Berlin -- Edenspiekermann
  { id: 'edenspiekermann-senior-ui-ux-designer', firmId: 'edenspiekermann', title: 'Senior UI/UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-05' },
  { id: 'edenspiekermann-senior-designer', firmId: 'edenspiekermann', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-05' },
  { id: 'edenspiekermann-ui-ux-designer-berlin', firmId: 'edenspiekermann', title: 'UI/UX Designer – Berlin', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-05' },
  { id: 'edenspiekermann-ui-ux-designer-leipzig', firmId: 'edenspiekermann', title: 'UI/UX Designer – Leipzig', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-05' },
  { id: 'edenspiekermann-design-director', firmId: 'edenspiekermann', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-05' },

  // Amsterdam -- Random Studio
  { id: 'random-studio-creative-lead', firmId: 'random-studio', title: 'Creative Lead', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-06-05' },
  { id: 'random-studio-senior-creative-lead', firmId: 'random-studio', title: 'Senior Creative Lead', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-05' },
  { id: 'random-studio-medior-graphic-designer', firmId: 'random-studio', title: 'Medior Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-05' },

  // New York -- Collins
  { id: 'collins-senior-designer', firmId: 'collins', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-05' },

  // New York -- Gretel
  { id: 'gretel-mid-level-designer', firmId: 'gretel', title: 'Mid Level Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-05' },
  { id: 'gretel-senior-designer', firmId: 'gretel', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-05' },

  // Portland -- Instrument
  { id: 'instrument-brand-visual-designer-freelance-roster', firmId: 'instrument', title: 'Brand/Visual Designer (Freelance Roster)', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-06-05' },

  // Victoria -- MetaLab
  { id: 'metalab-product-designer', firmId: 'metalab', title: 'Product Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-05' },
  { id: 'metalab-senior-product-designer', firmId: 'metalab', title: 'Senior Product Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-05' },
  { id: 'metalab-ai-native-sr-product-designer', firmId: 'metalab', title: 'AI Native Sr. Product Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-05' },
  { id: 'metalab-design-lead', firmId: 'metalab', title: 'Design Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-05' },
  { id: 'metalab-principal-product-designer', firmId: 'metalab', title: 'Principal Product Designer', discipline: 'UX Designer', seniority: 'Principal', postedAt: '2026-06-05' },
  { id: 'metalab-brand-designer', firmId: 'metalab', title: 'Brand Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-06-05' },
  { id: 'metalab-principal-brand-designer', firmId: 'metalab', title: 'Principal Brand Designer', discipline: 'Brand Designer', seniority: 'Principal', postedAt: '2026-06-05' },
  { id: 'metalab-brand-director', firmId: 'metalab', title: 'Brand Director', discipline: 'Brand Designer', seniority: 'Head of', postedAt: '2026-06-05' },
  { id: 'metalab-design-director', firmId: 'metalab', title: 'Design Director', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-06-05' },
  { id: 'metalab-executive-design-director', firmId: 'metalab', title: 'Executive Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-05' },

  // Montreal -- Sid Lee
  { id: 'sid-lee-art-director', firmId: 'sid-lee', title: 'Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-05' },
  { id: 'sid-lee-senior-designer', firmId: 'sid-lee', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-05' },
  { id: 'sid-lee-sr-motion-designer', firmId: 'sid-lee', title: 'Sr. Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-06-05' },
  { id: 'sid-lee-design-director-global-task-force', firmId: 'sid-lee', title: 'Design Director – Global Task Force', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-06-05' },
  { id: 'sid-lee-creative-director-design', firmId: 'sid-lee', title: 'Creative Director, Design', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-06-05' },

  // Sydney -- Method
  { id: 'method-senior-product-designer', firmId: 'method', title: 'Senior Product Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-05' },

  // Sydney -- For The People
  { id: 'for-the-people-design-director', firmId: 'for-the-people', title: 'Design Director', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-06-05' },

  // Zurich -- Frontify Studio
  { id: 'frontify-creative-senior-product-designer', firmId: 'frontify-creative', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-05' },
  { id: 'frontify-creative-principal-product-designer-group-guidelines-finder', firmId: 'frontify-creative', title: 'Principal Product Designer – Group Guidelines & Finder', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-06-05' },
  { id: 'frontify-creative-principal-product-designer-design-systems', firmId: 'frontify-creative', title: 'Principal Product Designer – Design Systems', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-06-05' },
  { id: 'frontify-creative-senior-designer', firmId: 'frontify-creative', title: 'Senior Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-05' },
  { id: 'frontify-creative-director-product-design', firmId: 'frontify-creative', title: 'Director, Product Design', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-05' },

  // Engineering & IT consultancies (Band C)
  { id: 'afry-stockholm-ux-ui-designer', firmId: 'afry-stockholm', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-05' },
  { id: 'afry-gothenburg-experienced-visualization-and-graphical-designer-lead', firmId: 'afry-gothenburg', title: 'Experienced Visualization and Graphical Designer Lead', discipline: 'Art Director', seniority: 'Lead', postedAt: '2026-05-22' },
  { id: 'nexer-gothenburg-erfaren-service-designer-till-nexer-maverick', firmId: 'nexer-gothenburg', title: 'Erfaren Service Designer till Nexer Maverick', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-05' },
  { id: 'tietoevry-stockholm-ux-ui-designer-tieto-banktech', firmId: 'tietoevry-stockholm', title: 'UX/UI Designer - Tieto Banktech', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-03-06' },
  { id: 'tietoevry-stockholm-senior-ux-ui-designer-tietoevry-tech-services-sweden', firmId: 'tietoevry-stockholm', title: 'Senior UX/UI Designer - Tietoevry Tech Services Sweden', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-05' },
  { id: 'cognizant-london-service-designer', firmId: 'cognizant-london', title: 'Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-05' },
  { id: 'cognizant-london-senior-product-designer', firmId: 'cognizant-london', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-05' },
  { id: 'cognizant-newyork-ux-designer', firmId: 'cognizant-newyork', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-05' },
  { id: 'infosys-wongdoody-london-creative-director-visual-design', firmId: 'infosys-wongdoody-london', title: 'Creative Director - Visual Design', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-05' },
  { id: 'infosys-wongdoody-london-ux-lead', firmId: 'infosys-wongdoody-london', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-05' },
  { id: 'infosys-wongdoody-london-associate-user-experience-director', firmId: 'infosys-wongdoody-london', title: 'Associate User Experience Director', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-05' },

  // Global enterprise consultancies (Band B)
  { id: 'accenture-song-dublin-design-system-specialist-ux-ui', firmId: 'accenture-song-dublin', title: 'Design System Specialist – UX/UI', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-05' },
  { id: 'deloitte-digital-newyork-senior-ux-designer', firmId: 'deloitte-digital-newyork', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-05' },
  { id: 'deloitte-digital-london-deloitte-digital-ux-designer-consultant', firmId: 'deloitte-digital-london', title: 'Deloitte Digital UX Designer – Consultant', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-05' },
  { id: 'deloitte-digital-london-consultant-consulting-ux-designer', firmId: 'deloitte-digital-london', title: 'Consultant, Consulting UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-05' },
  { id: 'deloitte-digital-stockholm-ux-designer-to-deloitte-digital', firmId: 'deloitte-digital-stockholm', title: 'UX Designer to Deloitte Digital', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-02-01' },
  { id: 'ideo-sanfrancisco-senior-visual-communication-designer', firmId: 'ideo-sanfrancisco', title: 'Senior Visual Communication Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-05' },
  { id: 'ideo-sanfrancisco-organizational-design-lead', firmId: 'ideo-sanfrancisco', title: 'Organizational Design Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-05' },
  { id: 'mckinsey-design-newyork-visual-designer', firmId: 'mckinsey-design-newyork', title: 'Visual Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-09' },
  { id: 'mckinsey-design-stockholm-senior-designer', firmId: 'mckinsey-design-stockholm', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-10' },
  { id: 'frog-sanfrancisco-senior-service-designer', firmId: 'frog-sanfrancisco', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-05' },
  { id: 'frog-london-creative-director-brand', firmId: 'frog-london', title: 'Creative Director, Brand', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-05' },
  { id: 'frog-london-product-design-director', firmId: 'frog-london', title: 'Product Design Director', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-05' },
  { id: 'frog-london-midweight-product-designer', firmId: 'frog-london', title: 'Midweight Product Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-05' },
  { id: 'frog-munich-senior-experience-designer', firmId: 'frog-munich', title: 'Senior Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-05' },
  { id: 'ibm-ix-newyork-senior-ux-designer', firmId: 'ibm-ix-newyork', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-05' },
  { id: 'publicis-sapient-newyork-sr-experience-ux-designer', firmId: 'publicis-sapient-newyork', title: 'Sr. Experience (UX) Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-05' },
  { id: 'publicis-sapient-newyork-senior-visual-designer', firmId: 'publicis-sapient-newyork', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-05' },
  { id: 'publicis-sapient-london-senior-ux-designer', firmId: 'publicis-sapient-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-05' },
  { id: 'publicis-sapient-london-associate-creative-director-visual-design', firmId: 'publicis-sapient-london', title: 'Associate Creative Director, Visual Design', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-06-05' },
  { id: 'sopra-steria-paris-designer-direction-artistique', firmId: 'sopra-steria-paris', title: 'Designer – Direction Artistique', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-02' },

  // Cinode customer roster
  { id: 'telia-ux-designer', firmId: 'telia', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-05' },
  { id: 'telia-ux-designer-temporary-position', firmId: 'telia', title: 'UX Designer (temporary position)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-05' },
  { id: 'hm-fashion-designer-open-application', firmId: 'hm', title: 'Fashion Designer – Open Application', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-05' },
  { id: 'hm-junior-womenswear-designer-temporary-position', firmId: 'hm', title: 'Junior Womenswear Designer - Temporary Position', discipline: 'Visual Designer', seniority: 'Junior', postedAt: '2026-06-05' },

  // Preserved from prior run -- careers pages unreachable; entries kept per refresh policy
  { id: 'j-11', firmId: 'kurppa', title: 'Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-05-08' },
  { id: 'j-29', firmId: 'hort', title: 'Junior Visual Designer', discipline: 'Visual Designer', seniority: 'Junior', postedAt: '2026-05-07' },
  { id: 'j-102', firmId: 'tretton37', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-09' },
  { id: 'j-104', firmId: 'advania-reykjavik', title: 'Senior UI Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-05-08' },
];
