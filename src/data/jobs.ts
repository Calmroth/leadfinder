import type { Discipline, Seniority } from './taxonomy';

/** ISO date stamped by the jobs-refresher pipeline on each successful run.
 *  Surfaced in the app footer so users can see how fresh the listings are.
 *  Rewritten in-place by the refresh script; do not edit by hand. */
export const JOBS_LAST_UPDATED = '2026-05-23';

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
  // Stockholm — BVD (live)
  { id: 'bvd-3d-motion-designer', firmId: 'bvd', title: '3D & Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-05-23' },
  { id: 'bvd-motion-designer', firmId: 'bvd', title: 'Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-05-23' },

  // Stockholm — Kurppa Hosk (live)
  { id: 'kurppa-hosk-junior-digital-designer', firmId: 'kurppa-hosk', title: 'Junior Digital Designer', discipline: 'Visual Designer', seniority: 'Junior', postedAt: '2026-05-23' },
  { id: 'kurppa-hosk-senior-digital-designer', firmId: 'kurppa-hosk', title: 'Senior Digital Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-23' },

  // Helsinki — Kurppa (careers page unreachable; entry preserved from prior run)
  { id: 'j-11', firmId: 'kurppa', title: 'Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: daysAgo(5) },

  // Oslo — Bakken & Baeck (live)
  { id: 'bakken-baeck-lead-product-designer', firmId: 'bakken-baeck', title: 'Lead Product Designer', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-05-23' },
  { id: 'bakken-baeck-product-designer', firmId: 'bakken-baeck', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-23' },
  { id: 'bakken-baeck-senior-brand-designer', firmId: 'bakken-baeck', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-23' },

  // Copenhagen — Kontrapunkt (live)
  { id: 'kontrapunkt-designer', firmId: 'kontrapunkt', title: 'Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-05-23' },

  // London — DN&Co (careers page unreachable; entry preserved from prior run)
  { id: 'j-21', firmId: 'dn-co', title: 'Brand Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: daysAgo(7) },

  // Munich — Mutabor (live)
  { id: 'mutabor-art-copy-team-advertising', firmId: 'mutabor', title: 'Art/Copy Team / Advertising', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-05-23' },
  { id: 'mutabor-executive-creative-director-kommunikationsdesign', firmId: 'mutabor', title: 'Executive Creative Director (f/m/d) – Kommunikationsdesign & Kommunikation im Raum', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-23' },

  // Berlin — HORT (careers page unreachable; entry preserved from prior run)
  { id: 'j-29', firmId: 'hort', title: 'Junior Visual Designer', discipline: 'Visual Designer', seniority: 'Junior', postedAt: daysAgo(6) },

  // Rotterdam — Studio Dumbar (careers page unreachable; entry preserved from prior run)
  { id: 'j-30', firmId: 'studio-dumbar', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: daysAgo(2) },

  // Amsterdam — Random Studio (careers page unreachable; entry preserved from prior run)
  { id: 'j-31', firmId: 'random-studio', title: 'Creative Technologist', discipline: 'Motion Designer', seniority: 'Senior', postedAt: hoursAgo(20), agentFound: true },

  // Milan — La Tigre (careers page unreachable; entry preserved from prior run)
  { id: 'j-32', firmId: 'la-tigre', title: 'Visual Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: daysAgo(4) },

  // Portland — Instrument (live)
  { id: 'instrument-creative-director', firmId: 'instrument', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-05-23' },
  { id: 'instrument-executive-creative-director', firmId: 'instrument', title: 'Executive Creative Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-23' },

  // New York — Mother Design (careers page unreachable; entry preserved from prior run)
  { id: 'j-35', firmId: 'mother-design', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: daysAgo(3) },

  // Victoria, Canada — MetaLab (live)
  { id: 'metalab-executive-design-director-brand-product', firmId: 'metalab', title: 'Executive Design Director (Brand & Product)', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-23' },
  { id: 'metalab-design-lead', firmId: 'metalab', title: 'Design Lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-05-23' },
  { id: 'metalab-principal-product-designer', firmId: 'metalab', title: 'Principal Product Designer', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-05-23' },
  { id: 'metalab-brand-director', firmId: 'metalab', title: 'Brand Director', discipline: 'Brand Designer', seniority: 'Head of', postedAt: '2026-05-23' },
  { id: 'metalab-senior-designer-brand-marketing', firmId: 'metalab', title: 'Senior Designer (Brand & Marketing)', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-23' },
  { id: 'metalab-principal-brand-designer', firmId: 'metalab', title: 'Principal Brand Designer', discipline: 'Brand Designer', seniority: 'Principal', postedAt: '2026-05-23' },
  { id: 'metalab-design-director', firmId: 'metalab', title: 'Design Director', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-05-23' },
  { id: 'metalab-ai-native-product-designer', firmId: 'metalab', title: 'AI Native Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-23' },
  { id: 'metalab-motion-design-specialist', firmId: 'metalab', title: 'Motion Design Specialist', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-05-23' },

  // Montreal — Sid Lee (live)
  { id: 'sid-lee-directeur-trice-artistique-art-director', firmId: 'sid-lee', title: 'Directeur.trice Artistique - Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-05-23' },
  { id: 'sid-lee-directeur-trice-artistique-senior-senior-art-director', firmId: 'sid-lee', title: 'Directeur.trice Artistique Senior - Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-05-23' },
  { id: 'sid-lee-directeur-trice-artistique-contenu-art-director-content', firmId: 'sid-lee', title: 'Directeur.trice artistique, contenu - Art Director, Content', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-05-23' },
  { id: 'sid-lee-equipe-creative-intermediaire-intermediate-creative-team', firmId: 'sid-lee', title: 'Équipe Créative Intermédiaire - Intermediate Creative Team', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-05-23' },
  { id: 'sid-lee-equipe-creative-junior-jr-creative-team', firmId: 'sid-lee', title: 'Équipe Créative Junior - Jr. Creative Team', discipline: 'Art Director', seniority: 'Junior', postedAt: '2026-05-23' },
  { id: 'sid-lee-equipe-creative-senior-dca-senior-acd-team', firmId: 'sid-lee', title: 'Équipe créative senior (DCA) - Senior/ACD Team', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-05-23' },
  { id: 'sid-lee-infographiste-production-designer', firmId: 'sid-lee', title: 'Infographiste - Production Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-23' },
  { id: 'sid-lee-creative-team', firmId: 'sid-lee', title: 'Creative Team', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-05-23' },

  // San Francisco — Character (careers page unreachable; entry preserved from prior run)
  { id: 'j-40', firmId: 'character-sf', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: daysAgo(4) },

  // Sydney — For The People (careers page unreachable; entry preserved from prior run)
  { id: 'j-44', firmId: 'for-the-people', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: daysAgo(5) },

  // Zurich — Frontify Studio (live)
  { id: 'frontify-creative-principal-product-designer-design-systems', firmId: 'frontify-creative', title: 'Principal Product Designer - Design Systems', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-05-23' },

  // Engineering & IT consultancies (Band C)
  { id: 'afry-stockholm-ux-ui-designer', firmId: 'afry-stockholm', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-23' },
  { id: 'afry-gothenburg-experienced-visualization-and-graphical-designer-lead', firmId: 'afry-gothenburg', title: 'Experienced Visualization and Graphical Designer Lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-05-22' },
  { id: 'nexer-gothenburg-erfaren-service-designer-till-nexer-maverick', firmId: 'nexer-gothenburg', title: 'Erfaren Service Designer till Nexer Maverick', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-23' },
  { id: 'knowit-stockholm-ux-designer', firmId: 'knowit-stockholm', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-23' },
  { id: 'knowit-oslo-ux-designer', firmId: 'knowit-oslo', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-23' },
  { id: 'knowit-oslo-senior-ux-designer', firmId: 'knowit-oslo', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-23' },
  { id: 'tietoevry-helsinki-junior-ux-designer-tietoevry-create', firmId: 'tietoevry-helsinki', title: 'Junior UX Designer - Tietoevry Create', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-05-23' },
  { id: 'tietoevry-stockholm-ux-ui-designer-tieto-banktech', firmId: 'tietoevry-stockholm', title: 'UX/UI Designer - Tieto Banktech', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-23' },
  { id: 'tietoevry-stockholm-senior-ux-ui-designer-tietoevry-tech-services-sweden', firmId: 'tietoevry-stockholm', title: 'Senior UX/UI Designer - Tietoevry Tech Services Sweden', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-05-23' },
  { id: 'cognizant-london-senior-product-designer', firmId: 'cognizant-london', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-05-23' },
  { id: 'infosys-wongdoody-london-senior-ux-designer', firmId: 'infosys-wongdoody-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-23' },
  { id: 'infosys-wongdoody-london-ux-lead', firmId: 'infosys-wongdoody-london', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-05-23' },
  { id: 'infosys-wongdoody-london-ux-director', firmId: 'infosys-wongdoody-london', title: 'UX Director', discipline: 'UX Designer', seniority: 'Head of', postedAt: '2026-05-23' },
  { id: 'infosys-wongdoody-london-creative-director-visual-design', firmId: 'infosys-wongdoody-london', title: 'Creative Director - Visual Design', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-23' },
  { id: 'infosys-wongdoody-london-design-lead', firmId: 'infosys-wongdoody-london', title: 'Design Lead', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-05-23' },
  { id: 'infosys-wongdoody-london-service-design-lead', firmId: 'infosys-wongdoody-london', title: 'Service Design Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-05-23' },

  // Global enterprise consultancies (Band B)
  { id: 'accenture-song-london-brand-campaign-junior-product-designer', firmId: 'accenture-song-london', title: 'Brand Campaign Junior Product Designer', discipline: 'UI Designer', seniority: 'Junior', postedAt: '2026-05-23' },
  { id: 'accenture-song-london-brand-campaign-midweight-product-designer', firmId: 'accenture-song-london', title: 'Brand Campaign Midweight Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-23' },
  { id: 'accenture-song-london-senior-art-director', firmId: 'accenture-song-london', title: 'Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-05-23' },
  { id: 'accenture-song-dublin-design-system-specialist-ux-ui', firmId: 'accenture-song-dublin', title: 'Design System Specialist - UX/UI', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-23' },
  { id: 'deloitte-digital-newyork-senior-ux-designer', firmId: 'deloitte-digital-newyork', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-23' },
  { id: 'deloitte-digital-newyork-product-designer-consultant', firmId: 'deloitte-digital-newyork', title: 'Product Designer (Consultant)', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-23' },
  { id: 'deloitte-digital-london-ux-designer-consultant', firmId: 'deloitte-digital-london', title: 'Deloitte Digital UX Designer - Consultant', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-23' },
  { id: 'deloitte-digital-london-senior-consultant-experience-designer', firmId: 'deloitte-digital-london', title: 'Senior Consultant - Experience Designer / Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-23' },
  { id: 'ideo-sanfrancisco-industrial-designer', firmId: 'ideo-sanfrancisco', title: 'Industrial Designer', discipline: 'Industrial Designer', seniority: 'Mid', postedAt: '2026-05-23' },
  { id: 'ideo-sanfrancisco-senior-visual-communication-designer', firmId: 'ideo-sanfrancisco', title: 'Senior Visual Communication Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-23' },
  { id: 'ideo-london-interaction-designer', firmId: 'ideo-london', title: 'Interaction Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-23' },
  { id: 'ideo-tokyo-visual-interaction-designer', firmId: 'ideo-tokyo', title: 'Visual Interaction Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-23' },
  { id: 'mckinsey-design-newyork-senior-service-designer', firmId: 'mckinsey-design-newyork', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-23' },
  { id: 'mckinsey-design-stockholm-senior-designer', firmId: 'mckinsey-design-stockholm', title: 'Senior Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-23' },
  { id: 'frog-sanfrancisco-senior-service-designer', firmId: 'frog-sanfrancisco', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-23' },
  { id: 'ibm-ix-newyork-senior-ux-designer', firmId: 'ibm-ix-newyork', title: 'Senior UX Designer - IBM iX', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-23' },
  { id: 'ibm-ix-newyork-visual-designer', firmId: 'ibm-ix-newyork', title: 'Visual Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-23' },
  { id: 'publicis-sapient-newyork-sr-experience-ux-designer', firmId: 'publicis-sapient-newyork', title: 'Sr. Experience (UX) Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-23' },
  { id: 'publicis-sapient-newyork-associate-design-director-ui', firmId: 'publicis-sapient-newyork', title: 'Associate Design Director - UI', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-05-23' },
  { id: 'publicis-sapient-london-senior-ux-designer', firmId: 'publicis-sapient-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-23' },
  { id: 'ey-doberman-newyork-studio-experience-designer-senior-ux-ui', firmId: 'ey-doberman-newyork', title: 'Studio+ Experience Designer, Senior - UX/UI, Human + AI Experiences', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-23' },
  { id: 'ey-doberman-newyork-studio-experience-design-director-manager-ux-ui', firmId: 'ey-doberman-newyork', title: 'Studio+ Experience Design Director, Manager - UX/UI', discipline: 'UX Designer', seniority: 'Head of', postedAt: '2026-05-23' },
  { id: 'capgemini-invent-paris-frog-senior-ux-designer', firmId: 'capgemini-invent-paris', title: 'frog - Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-23' },
  { id: 'capgemini-invent-paris-frog-experience-designer', firmId: 'capgemini-invent-paris', title: 'frog - Experience Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-23' },
  { id: 'sopra-steria-paris-ux-ui-designer-digiboost', firmId: 'sopra-steria-paris', title: 'UX/UI Designer - Digiboost', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-23' },
  { id: 'sopra-steria-paris-ux-ui-designer-confirme-sbs', firmId: 'sopra-steria-paris', title: 'UX/UI Designer Confirmé - SBS', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-05-23' },

  // Cinode customer roster — live openings
  { id: 'telia-ux-designer', firmId: 'telia', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-23' },
  { id: 'telia-ux-designer-halebop', firmId: 'telia', title: 'UX Designer - Halebop', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-23' },
  { id: 'knightec-senior-service-designer', firmId: 'knightec', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-11' },
  { id: 'prevas-ux-designer', firmId: 'prevas', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-23' },
  { id: 'hm-digital-experience-designer-ux', firmId: 'hm', title: 'Digital Experience Designer (UX)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-23' },
  { id: 'softhouse-ux-ui-designer', firmId: 'softhouse', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-23' },
  { id: 'consid-senior-ux-writer-content-designer', firmId: 'consid', title: 'Senior UX-writer / Content Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-23' },
  { id: 'hiq-ux-designer', firmId: 'hiq', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-23' },
];
