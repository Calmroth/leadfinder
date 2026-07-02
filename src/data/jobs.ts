import type { Discipline, Seniority } from './taxonomy';

/** ISO date stamped by the jobs-refresher pipeline on each successful run.
 *  Surfaced in the app footer so users can see how fresh the listings are.
 *  Rewritten in-place by the refresh script; do not edit by hand. */
export const JOBS_LAST_UPDATED = '2026-07-02';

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
export const JOBS: Job[] = [
  // ----------------------------------------------------------------
  // Live-scraped — 2026-07-02 refresh
  // ----------------------------------------------------------------

  // Pentagram (New York)
  { id: 'pentagram-design-intern', firmId: 'pentagram', title: 'Design Intern', discipline: 'Visual Designer', seniority: 'Junior', postedAt: '2026-07-02' },

  // Wolff-Olins (London)
  { id: 'wolff-olins-senior-designer', firmId: 'wolff-olins', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-07-02' },

  // DN-CO (London)
  { id: 'dn-co-senior-brand-designer-maternity-cover', firmId: 'dn-co', title: 'Senior Brand Designer (Maternity Cover)', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-07-02' },

  // Moving Brands (London)
  { id: 'moving-brands-designer', firmId: 'moving-brands', title: 'Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-07-02' },
  { id: 'moving-brands-ux-designer', firmId: 'moving-brands', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-02' },
  { id: 'moving-brands-designer-for-labs', firmId: 'moving-brands', title: 'Designer for Labs', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-07-02' },
  { id: 'moving-brands-freelance-motion-designer', firmId: 'moving-brands', title: 'Freelance Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-07-02' },

  // The Mill (Chicago)
  { id: 'the-mill-designer-animator', firmId: 'the-mill', title: 'Designer/Animator', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-07-02' },

  // Mutabor (Hamburg)
  { id: 'mutabor-junior-art-director-digital-f-m-d', firmId: 'mutabor', title: 'Junior Art Director Digital (f/m/d)', discipline: 'Art Director', seniority: 'Junior', postedAt: '2026-07-02' },
  { id: 'mutabor-art-director-design-f-m-d', firmId: 'mutabor', title: 'Art Director Design (f/m/d)', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-07-02' },
  { id: 'mutabor-art-director-interior-design-retail-design-f-m-d', firmId: 'mutabor', title: 'Art Director Interior Design / Retail Design (f/m/d)', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-07-02' },
  { id: 'mutabor-art-director-corporate-identity-f-m-d', firmId: 'mutabor', title: 'Art Director - Corporate Identity (f/m/d)', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-07-02' },
  { id: 'mutabor-ux-designer-m-w-d', firmId: 'mutabor', title: 'UX Designer (m/w/d)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-02' },

  // Edenspiekermann (Berlin / Amsterdam / Los Angeles)
  { id: 'edenspiekermann-senior-designer-m-f-d', firmId: 'edenspiekermann', title: 'Senior Designer (m/f/d)', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'edenspiekermann-senior-ui-ux-designer-m-f-x', firmId: 'edenspiekermann', title: 'Senior UI/UX Designer (m/f/x)', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'edenspiekermann-senior-brand-visual-designer-m-f-x', firmId: 'edenspiekermann', title: 'Senior Brand / Visual Designer (m/f/x)', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'edenspiekermann-ui-ux-designer-m-f-x-berlin', firmId: 'edenspiekermann', title: 'UI/UX Designer (m/f/x) - Berlin', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-07-02' },
  { id: 'edenspiekermann-ui-ux-designer-m-f-x-leipzig', firmId: 'edenspiekermann', title: 'UI/UX Designer (m/f/x) - Leipzig', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-07-02' },
  { id: 'edenspiekermann-digital-visual-designer', firmId: 'edenspiekermann', title: 'Digital Visual Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-07-02' },
  { id: 'edenspiekermann-designer', firmId: 'edenspiekermann', title: 'Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-07-02' },

  // Random Studio (Amsterdam / Paris)
  { id: 'random-studio-design-intern-paris', firmId: 'random-studio', title: 'Design Intern - Paris', discipline: 'Visual Designer', seniority: 'Junior', postedAt: '2026-07-02' },
  { id: 'random-studio-senior-spatial-designer-freelance-or-full-time', firmId: 'random-studio', title: 'Senior Spatial Designer (Freelance or Full-Time)', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'random-studio-medior-graphic-designer', firmId: 'random-studio', title: 'Medior Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-07-02' },
  { id: 'random-studio-ux-lead', firmId: 'random-studio', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-07-02' },
  { id: 'random-studio-creative-lead', firmId: 'random-studio', title: 'Creative Lead', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-07-02' },

  // Collins (New York)
  { id: 'collins-senior-designer', firmId: 'collins', title: 'Senior Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-07-02' },

  // Gretel (New York)
  { id: 'gretel-senior-designer', firmId: 'gretel', title: 'Senior Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-07-02' },

  // Instrument (Portland)
  { id: 'instrument-design-director-product-design', firmId: 'instrument', title: 'Design Director, Product Design', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-07-02' },

  // MetaLab (Victoria, Canada)
  { id: 'metalab-executive-design-director-brand-product', firmId: 'metalab', title: 'Executive Design Director (Brand & Product)', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-07-02' },
  { id: 'metalab-design-lead', firmId: 'metalab', title: 'Design Lead', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-07-02' },
  { id: 'metalab-principal-product-designer', firmId: 'metalab', title: 'Principal Product Designer', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-07-02' },
  { id: 'metalab-brand-director', firmId: 'metalab', title: 'Brand Director', discipline: 'Brand Designer', seniority: 'Head of', postedAt: '2026-07-02' },
  { id: 'metalab-design-director', firmId: 'metalab', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-07-02' },
  { id: 'metalab-ai-native-product-designer', firmId: 'metalab', title: 'AI Native Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-07-02' },
  { id: 'metalab-motion-design-specialist', firmId: 'metalab', title: 'Motion Design Specialist', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-07-02' },

  // Sid Lee (Montreal)
  { id: 'sid-lee-designer-graphique-graphic-designer', firmId: 'sid-lee', title: 'Designer Graphique - Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-07-02' },
  { id: 'sid-lee-directeur-trice-artistique-senior-senior-art-director', firmId: 'sid-lee', title: 'Directeur.trice Artistique Senior - Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'sid-lee-directeur-trice-artistique-contenu-art-director-content', firmId: 'sid-lee', title: 'Directeur.trice artistique, contenu - Art Director, Content', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-07-02' },

  // For The People (Sydney)
  { id: 'for-the-people-design-director', firmId: 'for-the-people', title: 'Design Director', discipline: 'Art Director', seniority: 'Head of', postedAt: '2026-07-02' },

  // Kurppa Hosk (Stockholm)
  { id: 'kurppa-hosk-senior-brand-designer', firmId: 'kurppa-hosk', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'kurppa-hosk-junior-brand-designer', firmId: 'kurppa-hosk', title: 'Junior Brand Designer', discipline: 'Brand Designer', seniority: 'Junior', postedAt: '2026-07-02' },

  // Goodbye Kansas (London / Stockholm)
  { id: 'goodbye-kansas-realtime-artist-general-application', firmId: 'goodbye-kansas', title: 'Realtime Artist - General Application', discipline: 'CG Generalist', seniority: 'Mid', postedAt: '2026-07-02' },
  { id: 'goodbye-kansas-crowd-fx-artist', firmId: 'goodbye-kansas', title: 'Crowd FX Artist', discipline: 'CG Generalist', seniority: 'Mid', postedAt: '2026-07-02' },
  { id: 'goodbye-kansas-senior-character-creature-artist', firmId: 'goodbye-kansas', title: 'Senior Character & Creature Artist', discipline: '3D Artist', seniority: 'Senior', postedAt: '2026-07-02' },

  // Bond (Helsinki)
  { id: 'bond-freelancer', firmId: 'bond', title: 'Freelancer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-07-02' },

  // Bakken & Bæck (Oslo)
  { id: 'bakken-baeck-lead-product-designer', firmId: 'bakken-baeck', title: 'Lead Product Designer', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-07-02' },
  { id: 'bakken-baeck-product-designer', firmId: 'bakken-baeck', title: 'Product Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-02' },
  { id: 'bakken-baeck-senior-brand-designer', firmId: 'bakken-baeck', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'bakken-baeck-freelance-senior-art-director', firmId: 'bakken-baeck', title: 'Freelance — Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'bakken-baeck-freelance-senior-digital-designer', firmId: 'bakken-baeck', title: 'Freelance — Senior Digital Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'bakken-baeck-freelance-senior-motion-designer', firmId: 'bakken-baeck', title: 'Freelance — Senior Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'bakken-baeck-freelance-product-designers', firmId: 'bakken-baeck', title: 'Freelance — Product Designers', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-02' },

  // Frontify Creative (St. Gallen, Switzerland)
  { id: 'frontify-creative-senior-designer', firmId: 'frontify-creative', title: 'Senior Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'frontify-creative-senior-product-designer', firmId: 'frontify-creative', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'frontify-creative-principal-product-designer-group-guidelines-finder', firmId: 'frontify-creative', title: 'Principal Product Designer - Group Guidelines & Finder', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-07-02' },
  { id: 'frontify-creative-principal-product-designer-design-systems', firmId: 'frontify-creative', title: 'Principal Product Designer - Design Systems', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-07-02' },
  { id: 'frontify-creative-director-product-design', firmId: 'frontify-creative', title: 'Director, Product Design', discipline: 'UI Designer', seniority: 'Head of', postedAt: '2026-07-02' },

  // Kontrapunkt (Tokyo)
  { id: 'kontrapunkt-design-intern', firmId: 'kontrapunkt', title: 'Design Intern', discipline: 'Visual Designer', seniority: 'Junior', postedAt: '2026-07-02' },

  // ----------------------------------------------------------------
  // Design consultancies
  // ----------------------------------------------------------------

  // IDEO (San Francisco)
  { id: 'ideo-sanfrancisco-senior-visual-communication-designer', firmId: 'ideo-sanfrancisco', title: 'Senior Visual Communication Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-02-05' },
  { id: 'ideo-sanfrancisco-senior-designer-visual-interaction-design', firmId: 'ideo-sanfrancisco', title: 'Senior Designer, Visual Interaction Design', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-02-13' },
  { id: 'ideo-sanfrancisco-visual-communication-design-lead', firmId: 'ideo-sanfrancisco', title: 'Visual Communication Design Lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-02-13' },
  { id: 'ideo-sanfrancisco-interaction-designer', firmId: 'ideo-sanfrancisco', title: 'Interaction Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-03-25' },
  { id: 'ideo-sanfrancisco-industrial-designer', firmId: 'ideo-sanfrancisco', title: 'Industrial Designer', discipline: 'Industrial Designer', seniority: 'Mid', postedAt: '2026-07-02' },
  { id: 'ideo-sanfrancisco-senior-industrial-designer', firmId: 'ideo-sanfrancisco', title: 'Senior Industrial Designer', discipline: 'Industrial Designer', seniority: 'Senior', postedAt: '2026-03-25' },
  { id: 'ideo-sanfrancisco-design-research-lead', firmId: 'ideo-sanfrancisco', title: 'Design Research Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-07-02' },

  // IDEO (London)
  { id: 'ideo-london-senior-visual-communication-designer', firmId: 'ideo-london', title: 'Senior Visual Communication Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-02-05' },
  { id: 'ideo-london-senior-designer-visual-interaction-design', firmId: 'ideo-london', title: 'Senior Designer, Visual Interaction Design', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-02-13' },
  { id: 'ideo-london-visual-communication-design-lead', firmId: 'ideo-london', title: 'Visual Communication Design Lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-02-13' },
  { id: 'ideo-london-interaction-designer', firmId: 'ideo-london', title: 'Interaction Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-03-25' },
  { id: 'ideo-london-industrial-designer', firmId: 'ideo-london', title: 'Industrial Designer', discipline: 'Industrial Designer', seniority: 'Mid', postedAt: '2026-07-02' },
  { id: 'ideo-london-senior-industrial-designer', firmId: 'ideo-london', title: 'Senior Industrial Designer', discipline: 'Industrial Designer', seniority: 'Senior', postedAt: '2026-03-25' },
  { id: 'ideo-london-design-research-lead', firmId: 'ideo-london', title: 'Design Research Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-07-02' },

  // IDEO (Tokyo)
  { id: 'ideo-tokyo-senior-visual-communication-designer', firmId: 'ideo-tokyo', title: 'Senior Visual Communication Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-02-05' },
  { id: 'ideo-tokyo-senior-designer-visual-interaction-design', firmId: 'ideo-tokyo', title: 'Senior Designer, Visual Interaction Design', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-02-13' },
  { id: 'ideo-tokyo-visual-communication-design-lead', firmId: 'ideo-tokyo', title: 'Visual Communication Design Lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-02-13' },
  { id: 'ideo-tokyo-interaction-designer', firmId: 'ideo-tokyo', title: 'Interaction Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-03-25' },
  { id: 'ideo-tokyo-industrial-designer', firmId: 'ideo-tokyo', title: 'Industrial Designer', discipline: 'Industrial Designer', seniority: 'Mid', postedAt: '2026-07-02' },
  { id: 'ideo-tokyo-senior-industrial-designer', firmId: 'ideo-tokyo', title: 'Senior Industrial Designer', discipline: 'Industrial Designer', seniority: 'Senior', postedAt: '2026-03-25' },
  { id: 'ideo-tokyo-design-research-lead', firmId: 'ideo-tokyo', title: 'Design Research Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-07-02' },

  // McKinsey Design (New York)
  { id: 'mckinsey-design-newyork-ux-designer-experience-design', firmId: 'mckinsey-design-newyork', title: 'UX Designer - Experience Design', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-02' },
  { id: 'mckinsey-design-newyork-senior-user-experience-designer', firmId: 'mckinsey-design-newyork', title: 'Senior User Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'mckinsey-design-newyork-senior-designer', firmId: 'mckinsey-design-newyork', title: 'Senior Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-18' },
  { id: 'mckinsey-design-newyork-digital-designer-ux-ui-buildbymckinsey', firmId: 'mckinsey-design-newyork', title: 'Digital Designer UX/UI - BuildByMcKinsey', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-07-02' },
  { id: 'mckinsey-design-newyork-senior-experience-designer-mckinsey-digital', firmId: 'mckinsey-design-newyork', title: 'Senior Experience Designer - McKinsey Digital', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-02' },

  // McKinsey Design (Stockholm)
  { id: 'mckinsey-design-stockholm-ux-designer-experience-design', firmId: 'mckinsey-design-stockholm', title: 'UX Designer - Experience Design', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-02' },
  { id: 'mckinsey-design-stockholm-senior-user-experience-designer', firmId: 'mckinsey-design-stockholm', title: 'Senior User Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'mckinsey-design-stockholm-senior-designer', firmId: 'mckinsey-design-stockholm', title: 'Senior Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-18' },
  { id: 'mckinsey-design-stockholm-digital-designer-ux-ui-buildbymckinsey', firmId: 'mckinsey-design-stockholm', title: 'Digital Designer UX/UI - BuildByMcKinsey', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-07-02' },
  { id: 'mckinsey-design-stockholm-senior-experience-designer-mckinsey-digital', firmId: 'mckinsey-design-stockholm', title: 'Senior Experience Designer - McKinsey Digital', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-02' },

  // Designit (Copenhagen)
  { id: 'designit-copenhagen-senior-ux-designer', firmId: 'designit-copenhagen', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'designit-copenhagen-senior-service-designer', firmId: 'designit-copenhagen', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-11' },

  // Designit (London)
  { id: 'designit-london-senior-ux-designer', firmId: 'designit-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'designit-london-senior-service-designer', firmId: 'designit-london', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-11' },

  // Designit (Munich)
  { id: 'designit-munich-senior-ux-designer', firmId: 'designit-munich', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'designit-munich-senior-service-designer', firmId: 'designit-munich', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-11' },

  // Frog Design (San Francisco)
  { id: 'frog-sanfrancisco-senior-visual-designer', firmId: 'frog-sanfrancisco', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'frog-sanfrancisco-senior-ux-designer', firmId: 'frog-sanfrancisco', title: 'Senior / UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'frog-sanfrancisco-lead-product-designer', firmId: 'frog-sanfrancisco', title: 'Lead Product Designer', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-07-02' },
  { id: 'frog-sanfrancisco-senior-product-designer', firmId: 'frog-sanfrancisco', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'frog-sanfrancisco-senior-service-designer', firmId: 'frog-sanfrancisco', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'frog-sanfrancisco-senior-experience-designer', firmId: 'frog-sanfrancisco', title: 'Senior Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-04-07' },

  // Frog Design (London)
  { id: 'frog-london-senior-visual-designer', firmId: 'frog-london', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'frog-london-senior-ux-designer', firmId: 'frog-london', title: 'Senior / UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'frog-london-lead-product-designer', firmId: 'frog-london', title: 'Lead Product Designer', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-07-02' },
  { id: 'frog-london-senior-product-designer', firmId: 'frog-london', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'frog-london-senior-service-designer', firmId: 'frog-london', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'frog-london-senior-experience-designer', firmId: 'frog-london', title: 'Senior Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-04-07' },

  // Frog Design (Munich)
  { id: 'frog-munich-senior-visual-designer', firmId: 'frog-munich', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'frog-munich-senior-ux-designer', firmId: 'frog-munich', title: 'Senior / UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'frog-munich-lead-product-designer', firmId: 'frog-munich', title: 'Lead Product Designer', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-07-02' },
  { id: 'frog-munich-senior-product-designer', firmId: 'frog-munich', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'frog-munich-senior-service-designer', firmId: 'frog-munich', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'frog-munich-senior-experience-designer', firmId: 'frog-munich', title: 'Senior Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-04-07' },

  // IBM iX (New York)
  { id: 'ibm-ix-newyork-senior-ux-designer-ibm-ix', firmId: 'ibm-ix-newyork', title: 'Senior UX Designer IBM iX', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'ibm-ix-newyork-entry-level-designer-2026', firmId: 'ibm-ix-newyork', title: 'Entry Level Designer 2026', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-07-02' },

  // ----------------------------------------------------------------
  // Enterprise consultancies
  // ----------------------------------------------------------------

  // Cognizant (London)
  { id: 'cognizant-london-digital-product-designer', firmId: 'cognizant-london', title: 'Digital Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-07-02' },
  { id: 'cognizant-london-ux-designer', firmId: 'cognizant-london', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-02' },
  { id: 'cognizant-london-entry-level-moment-ui-ux-experience-designer', firmId: 'cognizant-london', title: 'Entry-Level Moment UI/UX Experience Designer', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-07-02' },
  { id: 'cognizant-london-sr-ux-designer', firmId: 'cognizant-london', title: 'Sr UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'cognizant-london-lead-ux-designer', firmId: 'cognizant-london', title: 'Lead UX Designer', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-07-02' },

  // Cognizant (New York)
  { id: 'cognizant-newyork-digital-product-designer', firmId: 'cognizant-newyork', title: 'Digital Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-07-02' },
  { id: 'cognizant-newyork-ux-designer', firmId: 'cognizant-newyork', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-02' },
  { id: 'cognizant-newyork-entry-level-moment-ui-ux-experience-designer', firmId: 'cognizant-newyork', title: 'Entry-Level Moment UI/UX Experience Designer', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-07-02' },
  { id: 'cognizant-newyork-sr-ux-designer', firmId: 'cognizant-newyork', title: 'Sr UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'cognizant-newyork-lead-ux-designer', firmId: 'cognizant-newyork', title: 'Lead UX Designer', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-07-02' },

  // Infosys WongDoody (London)
  { id: 'infosys-wongdoody-london-ux-user-experience-designer-snr', firmId: 'infosys-wongdoody-london', title: '(UX) User Experience Designer, Snr.', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'infosys-wongdoody-london-xd-experience-designer-snr', firmId: 'infosys-wongdoody-london', title: '(XD) Experience Designer, Snr.', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'infosys-wongdoody-london-creative-director-design-for-dm-drogerie-markt', firmId: 'infosys-wongdoody-london', title: 'Creative Director Design - for dm-drogerie markt', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-07-02' },
  { id: 'infosys-wongdoody-london-product-designer', firmId: 'infosys-wongdoody-london', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-07-02' },
  { id: 'infosys-wongdoody-london-service-design-lead', firmId: 'infosys-wongdoody-london', title: 'Service Design Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-07-02' },

  // Accenture Song (London)
  { id: 'accenture-song-london-creative-agency-senior-designer', firmId: 'accenture-song-london', title: 'Creative Agency Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'accenture-song-london-droga5-associate-creative-director-art', firmId: 'accenture-song-london', title: 'Droga5 Associate Creative Director, Art', discipline: 'Art Director', seniority: 'Head of', postedAt: '2026-07-02' },
  { id: 'accenture-song-london-droga5-senior-art-director', firmId: 'accenture-song-london', title: 'Droga5 Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'accenture-song-london-design-system-specialist-ux-ui', firmId: 'accenture-song-london', title: 'Design System Specialist - UX/UI', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-07-02' },
  { id: 'accenture-song-london-droga5-senior-designer', firmId: 'accenture-song-london', title: 'Droga5 Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-07-02' },

  // Accenture Song (Dublin)
  { id: 'accenture-song-dublin-creative-agency-senior-designer', firmId: 'accenture-song-dublin', title: 'Creative Agency Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'accenture-song-dublin-droga5-associate-creative-director-art', firmId: 'accenture-song-dublin', title: 'Droga5 Associate Creative Director, Art', discipline: 'Art Director', seniority: 'Head of', postedAt: '2026-07-02' },
  { id: 'accenture-song-dublin-droga5-senior-art-director', firmId: 'accenture-song-dublin', title: 'Droga5 Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'accenture-song-dublin-design-system-specialist-ux-ui', firmId: 'accenture-song-dublin', title: 'Design System Specialist - UX/UI', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-07-02' },
  { id: 'accenture-song-dublin-droga5-senior-designer', firmId: 'accenture-song-dublin', title: 'Droga5 Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-07-02' },

  // Accenture Song (Stockholm)
  { id: 'accenture-song-stockholm-creative-agency-senior-designer', firmId: 'accenture-song-stockholm', title: 'Creative Agency Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'accenture-song-stockholm-droga5-associate-creative-director-art', firmId: 'accenture-song-stockholm', title: 'Droga5 Associate Creative Director, Art', discipline: 'Art Director', seniority: 'Head of', postedAt: '2026-07-02' },
  { id: 'accenture-song-stockholm-droga5-senior-art-director', firmId: 'accenture-song-stockholm', title: 'Droga5 Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'accenture-song-stockholm-design-system-specialist-ux-ui', firmId: 'accenture-song-stockholm', title: 'Design System Specialist - UX/UI', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-07-02' },
  { id: 'accenture-song-stockholm-droga5-senior-designer', firmId: 'accenture-song-stockholm', title: 'Droga5 Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-07-02' },

  // Deloitte Digital (New York)
  { id: 'deloitte-digital-newyork-lead-ux-product-designer', firmId: 'deloitte-digital-newyork', title: 'Lead UX Product Designer', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-07-02' },
  { id: 'deloitte-digital-newyork-manager-ux-product-design', firmId: 'deloitte-digital-newyork', title: 'Manager, UX Product Design', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'deloitte-digital-newyork-creative-director-ux', firmId: 'deloitte-digital-newyork', title: 'Creative Director, UX', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-07-02' },
  { id: 'deloitte-digital-newyork-group-creative-director-ux-ui', firmId: 'deloitte-digital-newyork', title: 'Group Creative Director, UX/UI', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-07-02' },

  // Deloitte Digital (London)
  { id: 'deloitte-digital-london-lead-ux-product-designer', firmId: 'deloitte-digital-london', title: 'Lead UX Product Designer', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-07-02' },
  { id: 'deloitte-digital-london-manager-ux-product-design', firmId: 'deloitte-digital-london', title: 'Manager, UX Product Design', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'deloitte-digital-london-creative-director-ux', firmId: 'deloitte-digital-london', title: 'Creative Director, UX', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-07-02' },
  { id: 'deloitte-digital-london-group-creative-director-ux-ui', firmId: 'deloitte-digital-london', title: 'Group Creative Director, UX/UI', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-07-02' },

  // Deloitte Digital (Stockholm)
  { id: 'deloitte-digital-stockholm-lead-ux-product-designer', firmId: 'deloitte-digital-stockholm', title: 'Lead UX Product Designer', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-07-02' },
  { id: 'deloitte-digital-stockholm-manager-ux-product-design', firmId: 'deloitte-digital-stockholm', title: 'Manager, UX Product Design', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'deloitte-digital-stockholm-creative-director-ux', firmId: 'deloitte-digital-stockholm', title: 'Creative Director, UX', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-07-02' },
  { id: 'deloitte-digital-stockholm-group-creative-director-ux-ui', firmId: 'deloitte-digital-stockholm', title: 'Group Creative Director, UX/UI', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-07-02' },

  // Sopra Steria (Paris)
  { id: 'sopra-steria-paris-ux-ui-designer-confirm-e-editeur-de-logiciels-ile-de-france', firmId: 'sopra-steria-paris', title: 'UX/UI Designer confirmé/e – Editeur de logiciels – Ile-de-France', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-02' },

  // ----------------------------------------------------------------
  // Nordic IT consultancies
  // ----------------------------------------------------------------

  // Nitor (Helsinki)
  { id: 'nitor-senior-ux-designer', firmId: 'nitor', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'nitor-senior-digital-designer', firmId: 'nitor', title: 'Senior Digital Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-07-02' },

  // Telia (Vilnius / Tallinn)
  { id: 'telia-ux-ui-designer', firmId: 'telia', title: 'UX/UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-07-02' },
  { id: 'telia-senior-ux-designer', firmId: 'telia', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-02' },

  // Prevas (Stockholm)
  { id: 'prevas-ux-designer', firmId: 'prevas', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-02' },

  // Digitalent (Stockholm)
  { id: 'digitalent-experience-designer', firmId: 'digitalent', title: 'Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-02' },
  { id: 'digitalent-ux-designer-to-consultant-assignment', firmId: 'digitalent', title: 'UX Designer to Consultant Assignment', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-02' },

  // ----------------------------------------------------------------
  // Kept from previous refresh — careers pages unreachable on 2026-07-02
  // ----------------------------------------------------------------

  // snask.com — 403 on all paths; no careers page found
  { id: 'j-4', firmId: 'snask', title: 'Lead Brand Designer', discipline: 'Brand Designer', seniority: 'Lead', postedAt: daysAgo(3) },

  // kurppa.fi — JS-only site, no listings extractable
  { id: 'j-11', firmId: 'kurppa', title: 'Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: daysAgo(5) },

  // latigre.net — careers page not found
  { id: 'j-32', firmId: 'la-tigre', title: 'Visual Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: daysAgo(4) },
];
