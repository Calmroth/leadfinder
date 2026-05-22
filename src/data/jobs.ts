import type { Discipline, Seniority } from './taxonomy';

/** ISO date stamped by the jobs-refresher pipeline on each successful run.
 *  Surfaced in the app footer so users can see how fresh the listings are.
 *  Rewritten in-place by the refresh script; do not edit by hand. */
export const JOBS_LAST_UPDATED = '2026-05-22';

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
  // Stockholm -- live
  { id: 'bvd-3d-motion-designer', firmId: 'bvd', title: '3D & Motion Designer', discipline: '3D Artist', seniority: 'Mid', postedAt: '2026-05-22' },
  { id: 'bvd-motion-designer', firmId: 'bvd', title: 'Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-05-22' },
  { id: 'kurppa-hosk-junior-digital-designer', firmId: 'kurppa-hosk', title: 'Junior Digital Designer', discipline: 'Visual Designer', seniority: 'Junior', postedAt: '2026-05-22' },
  { id: 'kurppa-hosk-senior-digital-designer', firmId: 'kurppa-hosk', title: 'Senior Digital Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-22' },
  { id: 'goodbye-kansas-senior-realtime-tech-artist', firmId: 'goodbye-kansas', title: 'Senior Realtime Tech Artist', discipline: '3D Artist', seniority: 'Senior', postedAt: '2026-05-22' },
  { id: 'goodbye-kansas-realtime-fx-artist', firmId: 'goodbye-kansas', title: 'Realtime FX Artist', discipline: '3D Artist', seniority: 'Mid', postedAt: '2026-05-22' },
  { id: 'nexer-stockholm-service-designer', firmId: 'nexer-stockholm', title: 'Erfaren Service Designer till Nexer Maverick', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-04-07' },
  { id: 'knowit-stockholm-service-designer', firmId: 'knowit-stockholm', title: 'Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-03-31' },
  { id: 'tietoevry-stockholm-senior-ux-ui-designer', firmId: 'tietoevry-stockholm', title: 'Senior UX/UI Designer - Tietoevry Tech Services Sweden', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-22' },
  { id: 'consid-senior-ux-writer', firmId: 'consid', title: 'Senior UX-writer / Content Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-22' },
  { id: 'telia-ux-designer', firmId: 'telia', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-22' },
  { id: 'telia-senior-ux-designer', firmId: 'telia', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2025-08-15' },
  { id: 'prevas-ux-designer', firmId: 'prevas', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-22' },
  { id: 'accenture-song-stockholm-art-director', firmId: 'accenture-song-stockholm', title: 'Droga5 Associate Creative Director, Art', discipline: 'Art Director', seniority: 'Lead', postedAt: '2026-03-18' },
  { id: 'accenture-song-stockholm-senior-art-director', firmId: 'accenture-song-stockholm', title: 'Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-02-04' },
  { id: 'accenture-song-stockholm-creative-agency-art-director', firmId: 'accenture-song-stockholm', title: 'Creative Agency Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-05-22' },
  { id: 'accenture-song-stockholm-associate-creative-director', firmId: 'accenture-song-stockholm', title: 'Associate Creative Director (Copy)', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-02-04' },
  { id: 'accenture-song-stockholm-droga5-senior-designer', firmId: 'accenture-song-stockholm', title: 'Droga5 Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-02-06' },
  { id: 'accenture-song-stockholm-creative-agency-senior-designer', firmId: 'accenture-song-stockholm', title: 'Creative Agency Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-03-31' },
  { id: 'accenture-song-stockholm-interaction-designer', firmId: 'accenture-song-stockholm', title: 'Interaction Designer UX & UI', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-22' },
  { id: 'deloitte-digital-stockholm-ux-designer', firmId: 'deloitte-digital-stockholm', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-02-20' },
  { id: 'mckinsey-design-stockholm-digital-product-designer', firmId: 'mckinsey-design-stockholm', title: 'Digital Product Designer - McKinsey Design', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-22' },
  { id: 'nexer-gothenburg-service-designer', firmId: 'nexer-gothenburg', title: 'Erfaren Service Designer till Nexer Maverick', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-04-07' },
  { id: 'digitalent-creative-lead', firmId: 'digitalent', title: 'Creative Lead till MaxGaming', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-05-22' },

  // Stockholm -- kept (careers page unreachable)
  { id: 'j-4', firmId: 'snask', title: 'Lead Brand Designer', discipline: 'Brand Designer', seniority: 'Lead', postedAt: '2026-05-19' },
  { id: 'j-98', firmId: 'omegapoint', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-17' },
  { id: 'j-99', firmId: 'forefront', title: 'Lead UX Designer', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-05-20' },
  { id: 'j-100', firmId: 'centigo', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-16' },
  { id: 'j-101', firmId: 'bybrick', title: 'Senior UI Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-05-22' },
  { id: 'j-102', firmId: 'tretton37', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-18' },
  { id: 'j-106', firmId: 'silo-ai', title: 'Visual Designer, ML Tooling', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-19' },
  { id: 'j-107', firmId: 'itm8', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-16' },

  // Helsinki -- live
  { id: 'tietoevry-helsinki-junior-ux-designer', firmId: 'tietoevry-helsinki', title: 'Junior UX Designer - Tietoevry Create', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-05-22' },

  // Helsinki -- kept
  { id: 'j-11', firmId: 'kurppa', title: 'Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-05-17' },

  // Oslo -- live
  { id: 'bakken-baeck-lead-product-designer', firmId: 'bakken-baeck', title: 'Lead Product Designer', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-05-22' },
  { id: 'bakken-baeck-product-designer', firmId: 'bakken-baeck', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-22' },
  { id: 'bakken-baeck-senior-brand-designer', firmId: 'bakken-baeck', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-22' },

  // Oslo -- kept
  { id: 'j-14', firmId: 'heydays', title: 'Brand Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-05-16' },

  // London -- live
  { id: 'wolff-olins-senior-designer', firmId: 'wolff-olins', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-22' },
  { id: 'wolff-olins-design-director-ny', firmId: 'wolff-olins', title: 'Design Director (NY)', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-22' },
  { id: 'wolff-olins-creative-director-ny', firmId: 'wolff-olins', title: 'Creative Director (NY)', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-22' },
  { id: 'dn-co-senior-brand-designer', firmId: 'dn-co', title: 'Senior Brand Designer (Maternity Cover)', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-22' },
  { id: 'cognizant-london-senior-product-designer', firmId: 'cognizant-london', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-05-22' },
  { id: 'infosys-wongdoody-london-creative-director', firmId: 'infosys-wongdoody-london', title: 'Creative Director - Visual Design', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-05-22' },
  { id: 'infosys-wongdoody-london-ux-lead', firmId: 'infosys-wongdoody-london', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-05-22' },
  { id: 'infosys-wongdoody-london-associate-ux-director', firmId: 'infosys-wongdoody-london', title: 'Associate User Experience Director', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-22' },
  { id: 'accenture-song-london-art-director', firmId: 'accenture-song-london', title: 'Droga5 Associate Creative Director, Art', discipline: 'Art Director', seniority: 'Lead', postedAt: '2026-03-18' },
  { id: 'accenture-song-london-senior-art-director', firmId: 'accenture-song-london', title: 'Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-02-04' },
  { id: 'accenture-song-london-creative-agency-art-director', firmId: 'accenture-song-london', title: 'Creative Agency Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-05-22' },
  { id: 'accenture-song-london-associate-creative-director', firmId: 'accenture-song-london', title: 'Associate Creative Director (Copy)', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-02-04' },
  { id: 'accenture-song-london-droga5-senior-designer', firmId: 'accenture-song-london', title: 'Droga5 Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-02-06' },
  { id: 'accenture-song-london-creative-agency-senior-designer', firmId: 'accenture-song-london', title: 'Creative Agency Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-03-31' },
  { id: 'accenture-song-london-interaction-designer', firmId: 'accenture-song-london', title: 'Interaction Designer UX & UI', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-22' },
  { id: 'deloitte-digital-london-ux-designer-consultant', firmId: 'deloitte-digital-london', title: 'Deloitte Digital UX Designer - Consultant', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-22' },
  { id: 'deloitte-digital-london-ux-designer-consultant-innovation', firmId: 'deloitte-digital-london', title: 'UX Designer Consultant, Innovation Solutions', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-22' },
  { id: 'ideo-london-senior-visual-communication-designer', firmId: 'ideo-london', title: 'Senior Visual Communication Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-02-05' },
  { id: 'ideo-london-design-research-lead', firmId: 'ideo-london', title: 'Design Research Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-02-09' },
  { id: 'ideo-london-senior-designer-visual-interaction', firmId: 'ideo-london', title: 'Senior Designer, Visual Interaction Design', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-02-13' },
  { id: 'ideo-london-visual-communication-design-lead', firmId: 'ideo-london', title: 'Visual Communication Design Lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-02-13' },
  { id: 'ideo-london-interaction-design-lead', firmId: 'ideo-london', title: 'Interaction Design Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-05-22' },
  { id: 'ideo-london-communication-design-lead', firmId: 'ideo-london', title: 'Communication Design Lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-05-22' },
  { id: 'ideo-london-senior-industrial-designer', firmId: 'ideo-london', title: 'Senior Industrial Designer', discipline: 'Industrial Designer', seniority: 'Senior', postedAt: '2026-05-22' },
  { id: 'ideo-london-senior-business-designer', firmId: 'ideo-london', title: 'Senior Business Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-22' },
  { id: 'frog-london-creative-director-brand', firmId: 'frog-london', title: 'Creative Director, Brand', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-05-22' },
  { id: 'frog-london-product-design-director', firmId: 'frog-london', title: 'Product Design Director', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-05-22' },
  { id: 'frog-london-senior-service-designer', firmId: 'frog-london', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-22' },
  { id: 'frog-london-senior-experience-designer', firmId: 'frog-london', title: 'Senior Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-22' },
  { id: 'publicis-sapient-london-senior-ux-designer-saas', firmId: 'publicis-sapient-london', title: 'Senior UX Designer - SaaS', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-22' },
  { id: 'publicis-sapient-london-senior-visual-designer', firmId: 'publicis-sapient-london', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-22' },

  // London -- kept
  { id: 'j-22', firmId: 'moving-brands', title: 'Lead UX Designer', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-05-19' },
  { id: 'j-23', firmId: 'the-mill', title: 'Senior 3D Artist', discipline: '3D Artist', seniority: 'Senior', postedAt: '2026-05-21' },
  { id: 'j-24', firmId: 'the-mill', title: 'CG Lead, Commercials', discipline: 'CG Generalist', seniority: 'Lead', postedAt: '2026-05-14' },
  { id: 'j-25', firmId: 'mpc', title: 'Concept Artist', discipline: 'Concept Artist', seniority: 'Senior', postedAt: '2026-05-20' },

  // Germany -- live
  { id: 'mutabor-executive-creative-director', firmId: 'mutabor', title: 'Executive Creative Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-22' },
  { id: 'edenspiekermann-ui-ux-designer-berlin', firmId: 'edenspiekermann', title: 'UI/UX Designer (m/f/x) - Berlin', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-22' },
  { id: 'edenspiekermann-ui-ux-designer-leipzig', firmId: 'edenspiekermann', title: 'UI/UX Designer (m/f/x) - Leipzig', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-22' },
  { id: 'edenspiekermann-senior-ui-ux-designer', firmId: 'edenspiekermann', title: 'Senior UI/UX Designer (m/f/x)', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-22' },
  { id: 'frog-munich-creative-director-brand', firmId: 'frog-munich', title: 'Creative Director, Brand', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-05-22' },
  { id: 'frog-munich-product-design-director', firmId: 'frog-munich', title: 'Product Design Director', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-05-22' },
  { id: 'frog-munich-senior-service-designer', firmId: 'frog-munich', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-22' },
  { id: 'frog-munich-senior-experience-designer', firmId: 'frog-munich', title: 'Senior Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-22' },

  // Netherlands -- live
  { id: 'random-studio-medior-graphic-designer', firmId: 'random-studio', title: 'Medior Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-22' },
  { id: 'random-studio-senior-spatial-designer', firmId: 'random-studio', title: 'Senior Spatial Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-22' },

  // Italy -- kept
  { id: 'j-32', firmId: 'la-tigre', title: 'Visual Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-18' },

  // France -- live
  { id: 'sopra-steria-paris-ux-ui-designer', firmId: 'sopra-steria-paris', title: 'UX/UI Designer experimente(e)', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-22' },

  // Ireland -- live
  { id: 'accenture-song-dublin-art-director', firmId: 'accenture-song-dublin', title: 'Droga5 Associate Creative Director, Art', discipline: 'Art Director', seniority: 'Lead', postedAt: '2026-03-18' },
  { id: 'accenture-song-dublin-senior-art-director', firmId: 'accenture-song-dublin', title: 'Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-02-04' },
  { id: 'accenture-song-dublin-creative-agency-art-director', firmId: 'accenture-song-dublin', title: 'Creative Agency Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-05-22' },
  { id: 'accenture-song-dublin-associate-creative-director', firmId: 'accenture-song-dublin', title: 'Associate Creative Director (Copy)', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-02-04' },
  { id: 'accenture-song-dublin-droga5-senior-designer', firmId: 'accenture-song-dublin', title: 'Droga5 Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-02-06' },
  { id: 'accenture-song-dublin-creative-agency-senior-designer', firmId: 'accenture-song-dublin', title: 'Creative Agency Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-03-31' },
  { id: 'accenture-song-dublin-interaction-designer', firmId: 'accenture-song-dublin', title: 'Interaction Designer UX & UI', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-22' },

  // United States -- live
  { id: 'cognizant-newyork-senior-product-designer', firmId: 'cognizant-newyork', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-05-22' },
  { id: 'collins-senior-designer', firmId: 'collins', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-22' },
  { id: 'gretel-senior-designer', firmId: 'gretel', title: 'Senior Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-22' },
  { id: 'instrument-creative-director', firmId: 'instrument', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-05-22' },
  { id: 'instrument-executive-creative-director', firmId: 'instrument', title: 'Executive Creative Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-22' },
  { id: 'metalab-executive-design-director', firmId: 'metalab', title: 'Executive Design Director (Brand & Product)', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-22' },
  { id: 'metalab-design-lead', firmId: 'metalab', title: 'Design Lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-05-22' },
  { id: 'metalab-principal-product-designer', firmId: 'metalab', title: 'Principal Product Designer', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-05-22' },
  { id: 'metalab-brand-director', firmId: 'metalab', title: 'Brand Director', discipline: 'Brand Designer', seniority: 'Head of', postedAt: '2026-05-22' },
  { id: 'metalab-senior-designer-brand-marketing', firmId: 'metalab', title: 'Senior Designer (Brand & Marketing)', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-22' },
  { id: 'metalab-principal-brand-designer', firmId: 'metalab', title: 'Principal Brand Designer', discipline: 'Brand Designer', seniority: 'Principal', postedAt: '2026-05-22' },
  { id: 'metalab-design-director', firmId: 'metalab', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-22' },
  { id: 'ideo-sanfrancisco-senior-visual-communication-designer', firmId: 'ideo-sanfrancisco', title: 'Senior Visual Communication Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-02-05' },
  { id: 'ideo-sanfrancisco-design-research-lead', firmId: 'ideo-sanfrancisco', title: 'Design Research Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-02-09' },
  { id: 'ideo-sanfrancisco-senior-designer-visual-interaction', firmId: 'ideo-sanfrancisco', title: 'Senior Designer, Visual Interaction Design', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-02-13' },
  { id: 'ideo-sanfrancisco-visual-communication-design-lead', firmId: 'ideo-sanfrancisco', title: 'Visual Communication Design Lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-02-13' },
  { id: 'ideo-sanfrancisco-interaction-design-lead', firmId: 'ideo-sanfrancisco', title: 'Interaction Design Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-05-22' },
  { id: 'ideo-sanfrancisco-communication-design-lead', firmId: 'ideo-sanfrancisco', title: 'Communication Design Lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-05-22' },
  { id: 'ideo-sanfrancisco-senior-industrial-designer', firmId: 'ideo-sanfrancisco', title: 'Senior Industrial Designer', discipline: 'Industrial Designer', seniority: 'Senior', postedAt: '2026-05-22' },
  { id: 'ideo-sanfrancisco-senior-business-designer', firmId: 'ideo-sanfrancisco', title: 'Senior Business Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-22' },
  { id: 'frog-sanfrancisco-creative-director-brand', firmId: 'frog-sanfrancisco', title: 'Creative Director, Brand', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-05-22' },
  { id: 'frog-sanfrancisco-product-design-director', firmId: 'frog-sanfrancisco', title: 'Product Design Director', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-05-22' },
  { id: 'frog-sanfrancisco-senior-service-designer', firmId: 'frog-sanfrancisco', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-22' },
  { id: 'frog-sanfrancisco-senior-experience-designer', firmId: 'frog-sanfrancisco', title: 'Senior Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-22' },
  { id: 'publicis-sapient-newyork-senior-ux-designer-saas', firmId: 'publicis-sapient-newyork', title: 'Senior UX Designer - SaaS', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-22' },
  { id: 'publicis-sapient-newyork-senior-visual-designer', firmId: 'publicis-sapient-newyork', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-22' },
  { id: 'deloitte-digital-newyork-senior-ux-designer-nyc', firmId: 'deloitte-digital-newyork', title: 'Senior UX Designer - NYC', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-22' },
  { id: 'deloitte-digital-newyork-lead-ux-product-designer', firmId: 'deloitte-digital-newyork', title: 'Lead UX Product Designer', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-05-22' },
  { id: 'deloitte-digital-newyork-lead-ux-visual-designer', firmId: 'deloitte-digital-newyork', title: 'Lead UX Visual Designer', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-02-07' },
  { id: 'deloitte-digital-newyork-manager-ux-product-design', firmId: 'deloitte-digital-newyork', title: 'Manager, UX Product Design', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-05-22' },
  { id: 'mckinsey-design-newyork-digital-product-designer', firmId: 'mckinsey-design-newyork', title: 'Digital Product Designer - McKinsey Design', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-22' },

  // United States -- kept
  { id: 'j-40', firmId: 'character-sf', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-18' },

  // Canada -- live
  { id: 'sid-lee-art-director', firmId: 'sid-lee', title: 'Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-05-22' },
  { id: 'sid-lee-senior-art-director', firmId: 'sid-lee', title: 'Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-05-22' },
  { id: 'sid-lee-art-director-content', firmId: 'sid-lee', title: 'Art Director, Content', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-05-22' },
  { id: 'sid-lee-production-designer', firmId: 'sid-lee', title: 'Production Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-22' },

  // Australia -- kept
  { id: 'j-44', firmId: 'for-the-people', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-17' },

  // Japan -- live (global IDEO board, shared with SF/London)
  { id: 'ideo-tokyo-senior-visual-communication-designer', firmId: 'ideo-tokyo', title: 'Senior Visual Communication Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-02-05' },
  { id: 'ideo-tokyo-design-research-lead', firmId: 'ideo-tokyo', title: 'Design Research Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-02-09' },
  { id: 'ideo-tokyo-senior-designer-visual-interaction', firmId: 'ideo-tokyo', title: 'Senior Designer, Visual Interaction Design', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-02-13' },
  { id: 'ideo-tokyo-visual-communication-design-lead', firmId: 'ideo-tokyo', title: 'Visual Communication Design Lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-02-13' },
  { id: 'ideo-tokyo-interaction-design-lead', firmId: 'ideo-tokyo', title: 'Interaction Design Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-05-22' },
  { id: 'ideo-tokyo-communication-design-lead', firmId: 'ideo-tokyo', title: 'Communication Design Lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-05-22' },
  { id: 'ideo-tokyo-senior-industrial-designer', firmId: 'ideo-tokyo', title: 'Senior Industrial Designer', discipline: 'Industrial Designer', seniority: 'Senior', postedAt: '2026-05-22' },
  { id: 'ideo-tokyo-senior-business-designer', firmId: 'ideo-tokyo', title: 'Senior Business Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-22' },

  // Iceland -- kept
  { id: 'j-104', firmId: 'advania-reykjavik', title: 'Senior UI Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-05-17' },

  // Switzerland -- live
  { id: 'frontify-creative-principal-product-designer', firmId: 'frontify-creative', title: 'Principal Product Designer - Design Systems', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-05-22' },
];
