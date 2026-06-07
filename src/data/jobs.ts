import type { Discipline, Seniority } from './taxonomy';

/** ISO date stamped by the jobs-refresher pipeline on each successful run.
 *  Surfaced in the app footer so users can see how fresh the listings are.
 *  Rewritten in-place by the refresh script; do not edit by hand. */
export const JOBS_LAST_UPDATED = '2026-06-07';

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

// suppress unused-variable warnings for helpers kept for compatibility
void daysAgo; void hoursAgo;

export const JOBS: Job[] = [
  // Stockholm — pure design studios
  { id: 'bvd-motion-designer', firmId: 'bvd', title: 'Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'bvd-3d-motion-designer', firmId: 'bvd', title: '3D & Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'kurppa-hosk-senior-brand-designer', firmId: 'kurppa-hosk', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'kurppa-hosk-junior-brand-designer', firmId: 'kurppa-hosk', title: 'Junior Brand Designer', discipline: 'Brand Designer', seniority: 'Junior', postedAt: '2026-06-07' },

  // Helsinki — kurppa.fi unreachable; entry preserved from previous run
  { id: 'j-11', firmId: 'kurppa', title: 'Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-02' },

  // Oslo
  { id: 'bakken-baeck-lead-product-designer', firmId: 'bakken-baeck', title: 'Lead Product Designer', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-06-07' },
  { id: 'bakken-baeck-senior-brand-designer', firmId: 'bakken-baeck', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'bakken-baeck-product-designer', firmId: 'bakken-baeck', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'bakken-baeck-digital-design-lead', firmId: 'bakken-baeck', title: 'Digital Design Lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-06-07' },

  // Copenhagen
  { id: 'kontrapunkt-concept-designer', firmId: 'kontrapunkt', title: 'Concept Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-07' },

  // London — pure studios
  { id: 'pentagram-mid-weight-designer', firmId: 'pentagram', title: 'Mid-Weight Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-01-26' },
  { id: 'wolff-olins-senior-designer', firmId: 'wolff-olins', title: 'Senior Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'wolff-olins-senior-motion-designer', firmId: 'wolff-olins', title: 'Senior Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'dn-co-senior-brand-and-motion-designer', firmId: 'dn-co', title: 'Senior Brand and Motion Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'moving-brands-designer', firmId: 'moving-brands', title: 'Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'moving-brands-ux-designer', firmId: 'moving-brands', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'moving-brands-freelance-motion-designer', firmId: 'moving-brands', title: 'Freelance Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'the-mill-art-director', firmId: 'the-mill', title: 'Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'the-mill-motion-graphic-artist', firmId: 'the-mill', title: 'Motion Graphic Artist', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'mpc-lead-vfx-concept-artist', firmId: 'mpc', title: 'Lead VFX Concept Artist', discipline: 'Concept Artist', seniority: 'Lead', postedAt: '2026-06-07' },

  // Germany
  { id: 'mutabor-ux-designer', firmId: 'mutabor', title: 'UX Designer (m/w/d)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'mutabor-art-director-interior-design', firmId: 'mutabor', title: 'Art Director Interior Design / Retail Design (f/m/d)', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'mutabor-creative-director-identity', firmId: 'mutabor', title: 'Creative Director Identity (m/w/d)', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-07' },
  { id: 'mutabor-junior-art-director-digital', firmId: 'mutabor', title: 'Junior Art Director Digital (f/m/d)', discipline: 'Art Director', seniority: 'Junior', postedAt: '2026-06-07' },
  { id: 'mutabor-senior-art-director-digital', firmId: 'mutabor', title: 'Senior Art Director Digital (f/m/d)', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'edenspiekermann-senior-ui-ux-designer', firmId: 'edenspiekermann', title: 'Senior UI/UX Designer (m/f/x)', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2025-12-22' },
  { id: 'edenspiekermann-ui-ux-designer', firmId: 'edenspiekermann', title: 'UI/UX Designer (m/f/x)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'edenspiekermann-senior-designer', firmId: 'edenspiekermann', title: 'Senior Designer (m/f/d)', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'edenspiekermann-senior-brand-visual-designer', firmId: 'edenspiekermann', title: 'Senior Brand / Visual Designer (m/f/x)', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'edenspiekermann-design-director', firmId: 'edenspiekermann', title: 'Design Director (all genders)', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-07' },

  // Netherlands
  { id: 'random-studio-medior-graphic-designer', firmId: 'random-studio', title: 'Medior Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'random-studio-creative-lead', firmId: 'random-studio', title: 'Creative Lead', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-06-07' },
  { id: 'random-studio-senior-spatial-designer', firmId: 'random-studio', title: 'Senior Spatial Designer', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-07' },

  // United States — pure studios
  { id: 'collins-senior-designer', firmId: 'collins', title: 'Senior Designer / NY + SF', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'mother-design-senior-branding-designer', firmId: 'mother-design', title: 'Senior Branding Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'gretel-mid-level-designer', firmId: 'gretel', title: 'Mid Level Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'gretel-senior-designer', firmId: 'gretel', title: 'Senior Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'instrument-creative-director', firmId: 'instrument', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-06-07' },
  { id: 'instrument-executive-creative-director', firmId: 'instrument', title: 'Executive Creative Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-07' },

  // Canada
  { id: 'metalab-brand-designer', firmId: 'metalab', title: 'Brand Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'metalab-senior-brand-designer-marketing', firmId: 'metalab', title: 'Senior Brand Designer (Marketing)', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'metalab-principal-brand-designer', firmId: 'metalab', title: 'Principal Brand Designer', discipline: 'Brand Designer', seniority: 'Principal', postedAt: '2026-06-07' },
  { id: 'metalab-product-designer', firmId: 'metalab', title: 'Product Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'metalab-senior-product-designer', firmId: 'metalab', title: 'Senior Product Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'metalab-principal-product-designer', firmId: 'metalab', title: 'Principal Product Designer', discipline: 'UX Designer', seniority: 'Principal', postedAt: '2026-06-07' },
  { id: 'metalab-ai-native-sr-product-designer', firmId: 'metalab', title: 'AI Native Sr. Product Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'sid-lee-sr-designer', firmId: 'sid-lee', title: 'Sr. Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'sid-lee-senior-designer', firmId: 'sid-lee', title: 'Senior Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'sid-lee-ui-designer', firmId: 'sid-lee', title: 'UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'sid-lee-art-director', firmId: 'sid-lee', title: 'Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-07' },

  // Australia, Switzerland
  { id: 'method-senior-experience-designer', firmId: 'method', title: 'Senior Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'method-senior-product-designer', firmId: 'method', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'frontify-creative-principal-product-designer-guidelines', firmId: 'frontify-creative', title: 'Principal Product Designer - Group Guidelines & Finder', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-06-07' },
  { id: 'frontify-creative-principal-product-designer-design-systems', firmId: 'frontify-creative', title: 'Principal Product Designer - Design Systems', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-06-07' },
  { id: 'frontify-creative-senior-product-designer', firmId: 'frontify-creative', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'frontify-creative-senior-designer', firmId: 'frontify-creative', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'frontify-creative-director-product-design', firmId: 'frontify-creative', title: 'Director, Product Design', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-01-04' },

  // Engineering & IT consultancies (Band C)
  { id: 'afry-stockholm-ux-ui-designer', firmId: 'afry-stockholm', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'afry-gothenburg-ux-ui-designer', firmId: 'afry-gothenburg', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'afry-gothenburg-visualization-graphical-designer-lead', firmId: 'afry-gothenburg', title: 'Experienced Visualization and Graphical Designer Lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-05-22' },
  { id: 'nexer-gothenburg-service-designer', firmId: 'nexer-gothenburg', title: 'Erfaren Service Designer till Nexer Maverick', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'nexer-stockholm-ux-designer', firmId: 'nexer-stockholm', title: 'UX Designer till samhällsviktigt inhouse-uppdrag', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'nexer-stockholm-senior-ux-designer', firmId: 'nexer-stockholm', title: 'Senior UX Designer till Nexer Maverick', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'knowit-stockholm-service-designer', firmId: 'knowit-stockholm', title: 'Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'knowit-oslo-ux-designere', firmId: 'knowit-oslo', title: 'UX-designere til samfunnsnyttige prosjekter', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'knowit-oslo-senior-ux-designere', firmId: 'knowit-oslo', title: 'Senior UX-designere til innovative løsninger', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'knowit-oslo-senior-ux-interaksjonsdesigner', firmId: 'knowit-oslo', title: 'Senior UX- og Interaksjonsdesigner', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'tietoevry-stockholm-ux-ui-designer-banktech', firmId: 'tietoevry-stockholm', title: 'UX/UI Designer - Tieto Banktech', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-03-06' },
  { id: 'tietoevry-stockholm-senior-ux-ui-designer', firmId: 'tietoevry-stockholm', title: 'Senior UX/UI Designer - Tietoevry Tech Services Sweden', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'visma-oslo-product-designer', firmId: 'visma-oslo', title: 'Product Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'visma-oslo-ux-ui-designer', firmId: 'visma-oslo', title: 'UX/UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'cognizant-london-senior-product-designer', firmId: 'cognizant-london', title: 'Senior Product Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'infosys-wongdoody-london-senior-ux-designer', firmId: 'infosys-wongdoody-london', title: '(UX) User Experience Designer, Snr.', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'infosys-wongdoody-london-ux-lead', firmId: 'infosys-wongdoody-london', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-07' },
  { id: 'infosys-wongdoody-london-ux-director', firmId: 'infosys-wongdoody-london', title: 'UX Director', discipline: 'UX Designer', seniority: 'Head of', postedAt: '2026-01-13' },
  { id: 'infosys-wongdoody-london-associate-ux-director', firmId: 'infosys-wongdoody-london', title: 'Associate User Experience Director', discipline: 'UX Designer', seniority: 'Head of', postedAt: '2026-02-25' },
  { id: 'infosys-wongdoody-london-creative-director-visual-design', firmId: 'infosys-wongdoody-london', title: 'Creative Director - Visual Design', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-02-23' },
  { id: 'infosys-wongdoody-london-service-design-lead', firmId: 'infosys-wongdoody-london', title: 'Service Design Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-07' },

  // Global enterprise consultancies (Band B)
  { id: 'accenture-song-london-droga5-senior-art-director', firmId: 'accenture-song-london', title: 'Droga5 Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'accenture-song-london-junior-product-designer', firmId: 'accenture-song-london', title: 'Junior Product Designer', discipline: 'UI Designer', seniority: 'Junior', postedAt: '2026-06-07' },
  { id: 'accenture-song-london-brand-campaign-midweight-product-designer', firmId: 'accenture-song-london', title: 'Brand Campaign Midweight Product Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'accenture-song-dublin-droga5-senior-art-director', firmId: 'accenture-song-dublin', title: 'Droga5 Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'deloitte-digital-newyork-senior-ux-designer', firmId: 'deloitte-digital-newyork', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'deloitte-digital-newyork-lead-ux-visual-designer', firmId: 'deloitte-digital-newyork', title: 'Lead UX Visual Designer', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-06-07' },
  { id: 'deloitte-digital-london-ux-designer-consultant', firmId: 'deloitte-digital-london', title: 'Deloitte Digital UX Designer - Consultant', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'deloitte-digital-stockholm-ux-designer', firmId: 'deloitte-digital-stockholm', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-02-01' },
  { id: 'ideo-sanfrancisco-industrial-designer', firmId: 'ideo-sanfrancisco', title: 'Industrial Designer', discipline: 'Industrial Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'ideo-sanfrancisco-senior-industrial-designer', firmId: 'ideo-sanfrancisco', title: 'Senior Industrial Designer', discipline: 'Industrial Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'ideo-london-interaction-designer', firmId: 'ideo-london', title: 'Interaction Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'ideo-london-interaction-design-lead', firmId: 'ideo-london', title: 'Interaction Design Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-07' },
  { id: 'ideo-tokyo-interaction-designer', firmId: 'ideo-tokyo', title: 'Interaction Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'ideo-tokyo-visual-interaction-designer', firmId: 'ideo-tokyo', title: 'Visual Interaction Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'mckinsey-design-newyork-junior-experience-designer', firmId: 'mckinsey-design-newyork', title: 'Junior Experience Designer - McKinsey Digital', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-06-07' },
  { id: 'mckinsey-design-newyork-senior-experience-designer', firmId: 'mckinsey-design-newyork', title: 'Senior Experience Designer - McKinsey Digital', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'mckinsey-design-stockholm-junior-experience-designer', firmId: 'mckinsey-design-stockholm', title: 'Junior Experience Designer - McKinsey Digital', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-06-07' },
  { id: 'mckinsey-design-stockholm-senior-experience-designer', firmId: 'mckinsey-design-stockholm', title: 'Senior Experience Designer - McKinsey Digital', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'mckinsey-design-stockholm-senior-designer-veryday', firmId: 'mckinsey-design-stockholm', title: 'Senior Designer - McKinsey Design, Veryday', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'frog-sanfrancisco-senior-service-designer', firmId: 'frog-sanfrancisco', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-04-29' },
  { id: 'frog-munich-experience-designer', firmId: 'frog-munich', title: 'Experience Designer (m/w/d)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'ibm-ix-newyork-senior-ux-designer', firmId: 'ibm-ix-newyork', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'ibm-ix-newyork-associate-designer-2026', firmId: 'ibm-ix-newyork', title: 'Associate Designer 2026', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-06-07' },
  { id: 'publicis-sapient-newyork-associate-design-director-ui', firmId: 'publicis-sapient-newyork', title: 'Associate Design Director - UI', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-06-07' },
  { id: 'publicis-sapient-newyork-associate-creative-director', firmId: 'publicis-sapient-newyork', title: 'Associate Creative Director - Experience', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-06-07' },
  { id: 'publicis-sapient-london-senior-ux-designer', firmId: 'publicis-sapient-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-14' },
  { id: 'publicis-sapient-london-senior-motion-designer', firmId: 'publicis-sapient-london', title: 'Senior Motion Designer (Animation)', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'publicis-sapient-london-ux-ui-visual-design-working-student', firmId: 'publicis-sapient-london', title: 'UX UI Visual Design - Working Student', discipline: 'Visual Designer', seniority: 'Junior', postedAt: '2026-06-07' },
  { id: 'ey-doberman-stockholm-ux-designer', firmId: 'ey-doberman-stockholm', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'sopra-steria-paris-designer-direction-artistique', firmId: 'sopra-steria-paris', title: 'Designer - Direction Artistique', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-02' },
  { id: 'sopra-steria-paris-ux-ui-designer-confirme', firmId: 'sopra-steria-paris', title: 'UX/UI Designer confirmé', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'sopra-steria-paris-ux-ui-designer-digiboost', firmId: 'sopra-steria-paris', title: 'UX/UI Designer - Digiboost', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-07' },

  // Cinode customer roster
  { id: 'consid-ux-designer-stockholm', firmId: 'consid', title: 'UX Designer (Stockholm)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'consid-ux-designer-halmstad', firmId: 'consid', title: 'UX Designer (Halmstad/Varberg/Ljungby)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'hiq-ux-ui-designers', firmId: 'hiq', title: 'UX/UI Designers', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'vincit-senior-ui-ux-designer', firmId: 'vincit', title: 'Senior UI/UX Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'twoday-senior-ux-designer', firmId: 'twoday', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-01-11' },
  { id: 'twoday-ux-ui-service-designer', firmId: 'twoday', title: 'UX / UI / Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'nitor-senior-ux-designer', firmId: 'nitor', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'telia-ux-designer', firmId: 'telia', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'telia-ux-ui-designer', firmId: 'telia', title: 'UX/UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'telia-senior-ux-designer-tallinn', firmId: 'telia', title: 'Senior UX Designer (Tallinn)', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'knightec-ux-ui-designer', firmId: 'knightec', title: 'UX/UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'knightec-senior-interaktionsdesigner', firmId: 'knightec', title: 'Senior Interaktionsdesigner', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'knightec-service-designer', firmId: 'knightec', title: 'Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'fujitsu-tokyo-visual-designer', firmId: 'fujitsu-tokyo', title: 'Visual Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'prevas-ux-designer', firmId: 'prevas', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'hm-art-director-brand-development', firmId: 'hm', title: 'Art Director to H&M Brand Development', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'hm-junior-womenswear-designer', firmId: 'hm', title: 'Junior Womenswear Designer', discipline: 'Visual Designer', seniority: 'Junior', postedAt: '2026-03-23' },
  { id: 'forefront-ux-designer', firmId: 'forefront', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-07' },
  { id: 'castra-ux-ui-designer', firmId: 'castra', title: 'UX/UI Designer - Konsult till bankkund', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-25' },
  { id: 'softhouse-ux-ui-designer', firmId: 'softhouse', title: 'UX/UI Designer till Softhouse Småland', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2024-11-25' },
];
