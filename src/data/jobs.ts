import type { Discipline, Seniority } from './taxonomy';

/** ISO date stamped by the jobs-refresher pipeline on each successful run.
 *  Surfaced in the app footer so users can see how fresh the listings are.
 *  Rewritten in-place by the refresh script; do not edit by hand. */
export const JOBS_LAST_UPDATED = '2026-06-24';

export type Job = {
  id: string;
  firmId: string;
  title: string;
  discipline: Discipline;
  seniority: Seniority;
  postedAt: string; // ISO date
  agentFound?: boolean; // surfaced by a background agent this session
};

export const JOBS: Job[] = [
  // ----------------------------------------------------------------
  // Live-scraped — 2026-06-24 refresh
  // ----------------------------------------------------------------

  // BVD (Stockholm)
  { id: 'bvd-3d-motion-designer', firmId: 'bvd', title: '3D & Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-06-24' },
  { id: 'bvd-motion-designer', firmId: 'bvd', title: 'Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-24' },

  // Kurppa Hosk (Stockholm)
  { id: 'kurppa-hosk-junior-brand-designer', firmId: 'kurppa-hosk', title: 'Junior Brand Designer', discipline: 'Brand Designer', seniority: 'Junior', postedAt: '2026-06-10' },
  { id: 'kurppa-hosk-packaging-industrial-designer', firmId: 'kurppa-hosk', title: 'Packaging/Industrial Designer', discipline: 'Industrial Designer', seniority: 'Mid', postedAt: '2026-06-24' },
  { id: 'kurppa-hosk-designer', firmId: 'kurppa-hosk', title: 'Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-06-24' },
  { id: 'kurppa-hosk-motion-designer', firmId: 'kurppa-hosk', title: 'Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-24' },

  // Goodbye Kansas (Stockholm)
  { id: 'goodbye-kansas-creature-artist-lookdev-groom', firmId: 'goodbye-kansas', title: 'Creature Artist (Lookdev & Groom)', discipline: 'CG Generalist', seniority: 'Mid', postedAt: '2026-06-24' },

  // Bakken & Bæck (Oslo)
  { id: 'bakken-baeck-lead-product-designer', firmId: 'bakken-baeck', title: 'Lead Product Designer', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-06-24' },
  { id: 'bakken-baeck-product-designer', firmId: 'bakken-baeck', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-24' },
  { id: 'bakken-baeck-senior-brand-designer', firmId: 'bakken-baeck', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-24' },
  { id: 'bakken-baeck-brand-designer', firmId: 'bakken-baeck', title: 'Brand Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-06-24' },
  { id: 'bakken-baeck-senior-motion-designer', firmId: 'bakken-baeck', title: 'Senior Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-06-24' },
  { id: 'bakken-baeck-digital-design-lead', firmId: 'bakken-baeck', title: 'Digital Design Lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-06-24' },

  // Kontrapunkt (Copenhagen)
  { id: 'kontrapunkt-concept-designer', firmId: 'kontrapunkt', title: 'Concept Designer', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-24' },

  // Wolff Olins (London / New York)
  { id: 'wolff-olins-creative-director', firmId: 'wolff-olins', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-24' },
  { id: 'wolff-olins-design-director', firmId: 'wolff-olins', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-24' },
  { id: 'wolff-olins-senior-designer', firmId: 'wolff-olins', title: 'Senior Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-24' },

  // DN-CO (London)
  { id: 'dn-co-senior-brand-and-motion-designer', firmId: 'dn-co', title: 'Senior Brand and Motion Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-24' },
  { id: 'dn-co-senior-brand-designer', firmId: 'dn-co', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-24' },

  // The Mill / MPC (merged June 2026 — both IDs retained)
  { id: 'the-mill-compositor', firmId: 'the-mill', title: 'Compositor', discipline: 'CG Generalist', seniority: 'Mid', postedAt: '2026-06-24' },
  { id: 'mpc-compositor', firmId: 'mpc', title: 'Compositor', discipline: 'CG Generalist', seniority: 'Mid', postedAt: '2026-06-24' },

  // Mutabor (Hamburg)
  { id: 'mutabor-art-director-design-f-m-d', firmId: 'mutabor', title: 'Art Director Design (f/m/d)', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-24' },
  { id: 'mutabor-junior-art-director-digital-f-m-d', firmId: 'mutabor', title: 'Junior Art Director Digital (f/m/d)', discipline: 'Art Director', seniority: 'Junior', postedAt: '2026-06-24' },
  { id: 'mutabor-senior-motion-designer', firmId: 'mutabor', title: 'Senior Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-06-24' },
  { id: 'mutabor-creative-director-fmcg-focus', firmId: 'mutabor', title: 'Creative Director - FMCG Focus', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-24' },
  { id: 'mutabor-design-director', firmId: 'mutabor', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-24' },

  // Edenspiekermann (Berlin)
  { id: 'edenspiekermann-senior-ui-ux-designer', firmId: 'edenspiekermann', title: 'Senior UI/UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-24' },
  { id: 'edenspiekermann-senior-interaction-designer', firmId: 'edenspiekermann', title: 'Senior Interaction Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-24' },
  { id: 'edenspiekermann-senior-designer', firmId: 'edenspiekermann', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-24' },
  { id: 'edenspiekermann-design-director', firmId: 'edenspiekermann', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-24' },
  { id: 'edenspiekermann-senior-brand-visual-designer', firmId: 'edenspiekermann', title: 'Senior Brand / Visual Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-24' },
  { id: 'edenspiekermann-digital-visual-designer', firmId: 'edenspiekermann', title: 'Digital Visual Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-24' },
  { id: 'edenspiekermann-designer', firmId: 'edenspiekermann', title: 'Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-24' },

  // Random Studio (Amsterdam)
  { id: 'random-studio-creative-lead', firmId: 'random-studio', title: 'Creative Lead', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-06-24' },
  { id: 'random-studio-ux-lead', firmId: 'random-studio', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-24' },

  // Collins (New York / San Francisco)
  { id: 'collins-senior-designer', firmId: 'collins', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-24' },

  // Mother Design (London / New York)
  { id: 'mother-design-creative-director', firmId: 'mother-design', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-24' },
  { id: 'mother-design-senior-branding-designer', firmId: 'mother-design', title: 'Senior Branding Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-24' },

  // Gretel (New York)
  { id: 'gretel-senior-designer', firmId: 'gretel', title: 'Senior Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-24' },

  // Instrument (Portland)
  { id: 'instrument-creative-director', firmId: 'instrument', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-24' },
  { id: 'instrument-senior-designer-web-brand', firmId: 'instrument', title: 'Senior Designer, Web, Brand', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-04-01' },

  // MetaLab (Victoria, Canada)
  { id: 'metalab-ai-native-sr-product-designer', firmId: 'metalab', title: 'AI Native Sr. Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-05-21' },
  { id: 'metalab-principal-product-designer', firmId: 'metalab', title: 'Principal Product Designer', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-06-24' },
  { id: 'metalab-senior-product-designer', firmId: 'metalab', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-24' },
  { id: 'metalab-product-designer', firmId: 'metalab', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-24' },
  { id: 'metalab-principal-brand-designer', firmId: 'metalab', title: 'Principal Brand Designer', discipline: 'Brand Designer', seniority: 'Principal', postedAt: '2026-06-24' },
  { id: 'metalab-senior-brand-designer-marketing', firmId: 'metalab', title: 'Senior Brand Designer (Marketing)', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-24' },
  { id: 'metalab-brand-designer', firmId: 'metalab', title: 'Brand Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-06-24' },
  { id: 'metalab-brand-director', firmId: 'metalab', title: 'Brand Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-24' },

  // Sid Lee (Montreal)
  { id: 'sid-lee-senior-art-director', firmId: 'sid-lee', title: 'Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-04-27' },
  { id: 'sid-lee-graphic-designer', firmId: 'sid-lee', title: 'Graphic Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-03-06' },
  { id: 'sid-lee-ui-designer', firmId: 'sid-lee', title: 'UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-24' },
  { id: 'sid-lee-creative-director-ny', firmId: 'sid-lee', title: 'Creative Director, NY', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-24' },
  { id: 'sid-lee-creative-team', firmId: 'sid-lee', title: 'Creative Team', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-04-13' },

  // Method (San Francisco / London)
  { id: 'method-senior-product-designer', firmId: 'method', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-24' },
  { id: 'method-senior-experience-designer', firmId: 'method', title: 'Senior Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-24' },

  // For The People (Sydney)
  { id: 'for-the-people-design-director', firmId: 'for-the-people', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-24' },

  // Frontify Creative (St. Gallen)
  { id: 'frontify-creative-principal-product-designer-group-guidelines-finder', firmId: 'frontify-creative', title: 'Principal Product Designer - Group Guidelines & Finder', discipline: 'UX Designer', seniority: 'Principal', postedAt: '2026-06-24' },
  { id: 'frontify-creative-principal-product-designer-design-systems', firmId: 'frontify-creative', title: 'Principal Product Designer - Design Systems', discipline: 'UX Designer', seniority: 'Principal', postedAt: '2026-06-24' },
  { id: 'frontify-creative-senior-product-designer', firmId: 'frontify-creative', title: 'Senior Product Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-24' },
  { id: 'frontify-creative-ui-designer-platform', firmId: 'frontify-creative', title: 'UI Designer (Platform)', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-24' },
  { id: 'frontify-creative-senior-designer', firmId: 'frontify-creative', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-24' },

  // HiQ (Sweden)
  { id: 'hiq-ux-designer', firmId: 'hiq', title: 'UX-Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-24' },
  { id: 'hiq-service-designer-till-tv-rfunktionellt-team', firmId: 'hiq', title: 'Service designer till tvärfunktionellt team', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-24' },

  // AFRY (Sweden)
  { id: 'afry-stockholm-ux-ui-designer', firmId: 'afry-stockholm', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-24' },
  { id: 'afry-gothenburg-experienced-visualization-and-graphical-designer-lead', firmId: 'afry-gothenburg', title: 'Experienced Visualization and Graphical Designer Lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-05-22' },

  // Nexer Group (Gothenburg)
  { id: 'nexer-gothenburg-erfaren-service-designer-till-nexer-maverick', firmId: 'nexer-gothenburg', title: 'Erfaren Service Designer till Nexer Maverick', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-04-07' },

  // Knowit (Oslo)
  { id: 'knowit-oslo-senior-ux-designere-til-innovative-og-samfunnsnyttige-losninger', firmId: 'knowit-oslo', title: 'Senior UX-Designere til innovative og samfunnsnyttige losninger', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-24' },
  { id: 'knowit-oslo-engasjerte-ux-designere-til-givende-og-samfunnsnyttige-innovasjonsprosjekter', firmId: 'knowit-oslo', title: 'Engasjerte UX-designere til givende og samfunnsnyttige innovasjonsprosjekter', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-24' },

  // Tietoevry
  { id: 'tietoevry-helsinki-junior-ux-designer-tietoevry-create', firmId: 'tietoevry-helsinki', title: 'Junior UX Designer - Tietoevry Create', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-06-24' },
  { id: 'tietoevry-stockholm-ux-ui-designer-tieto-banktech', firmId: 'tietoevry-stockholm', title: 'UX/UI Designer - Tieto Banktech', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-24' },
  { id: 'tietoevry-stockholm-senior-ux-ui-designer-tietoevry-tech-services-sweden', firmId: 'tietoevry-stockholm', title: 'Senior UX/UI Designer - Tietoevry Tech Services Sweden', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-24' },

  // Visma (Oslo)
  { id: 'visma-oslo-senior-product-designer', firmId: 'visma-oslo', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-24' },

  // Cognizant (London)
  { id: 'cognizant-london-senior-product-designer', firmId: 'cognizant-london', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-24' },

  // Infosys WongDoody (London) — kept from 2026-06-09; site returned 403 on 2026-06-24
  { id: 'infosys-wongdoody-london-ux-lead', firmId: 'infosys-wongdoody-london', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-09' },
  { id: 'infosys-wongdoody-london-design-lead', firmId: 'infosys-wongdoody-london', title: 'Design Lead', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-06-09' },
  { id: 'infosys-wongdoody-london-creative-director-visual-design', firmId: 'infosys-wongdoody-london', title: 'Creative Director - Visual Design', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-02-23' },
  { id: 'infosys-wongdoody-london-product-designer', firmId: 'infosys-wongdoody-london', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Accenture Song (Dublin)
  { id: 'accenture-song-dublin-ux-designer', firmId: 'accenture-song-dublin', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-24' },
  { id: 'accenture-song-dublin-ux-ui-designer', firmId: 'accenture-song-dublin', title: 'UX/UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-24' },
  { id: 'accenture-song-dublin-visual-design-lead', firmId: 'accenture-song-dublin', title: 'Visual Design Lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-06-24' },
  { id: 'accenture-song-dublin-interaction-designer', firmId: 'accenture-song-dublin', title: 'Interaction Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-24' },
  { id: 'accenture-song-dublin-design-lead', firmId: 'accenture-song-dublin', title: 'Design Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-24' },

  // Accenture Song (London)
  { id: 'accenture-song-london-ux-designer', firmId: 'accenture-song-london', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-24' },
  { id: 'accenture-song-london-digital-product-designer', firmId: 'accenture-song-london', title: 'Digital Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-01' },
  { id: 'accenture-song-london-visual-design-associate-manager', firmId: 'accenture-song-london', title: 'Visual Design Associate Manager', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-06-24' },

  // Deloitte Digital — kept from 2026-06-09
  { id: 'deloitte-digital-newyork-senior-ux-designer-nyc', firmId: 'deloitte-digital-newyork', title: 'Senior UX Designer NYC', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'deloitte-digital-london-deloitte-digital-ux-designer-consultant-london', firmId: 'deloitte-digital-london', title: 'Deloitte Digital UX Designer - Consultant, London', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'deloitte-digital-london-ux-designer-consultant-innovation-solutions-risk-advisory-london', firmId: 'deloitte-digital-london', title: 'UX Designer Consultant - Innovation Solutions, Risk Advisory, London', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'deloitte-digital-london-experience-designer-service-designer-defence-and-security-london', firmId: 'deloitte-digital-london', title: 'Experience Designer / Service Designer, Defence and Security, London', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'deloitte-digital-stockholm-ux-designer-to-deloitte-digital', firmId: 'deloitte-digital-stockholm', title: 'UX Designer to Deloitte Digital', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-02-20' },

  // IDEO (Tokyo) — kept from 2026-06-09
  { id: 'ideo-tokyo-interaction-designer', firmId: 'ideo-tokyo', title: 'Interaction Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // McKinsey Design (New York) — kept from 2026-06-09; careers portal returned 403
  { id: 'mckinsey-design-newyork-senior-user-experience-designer', firmId: 'mckinsey-design-newyork', title: 'Senior User Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },

  // Designit (Munich) — kept from 2026-06-09
  { id: 'designit-munich-junior-ui-ux-designer', firmId: 'designit-munich', title: 'Junior UI/UX Designer', discipline: 'UI Designer', seniority: 'Junior', postedAt: '2026-06-09' },

  // Frog Design — kept from 2026-06-09
  { id: 'frog-sanfrancisco-senior-service-designer', firmId: 'frog-sanfrancisco', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'frog-sanfrancisco-sr-design-technologist', firmId: 'frog-sanfrancisco', title: 'Sr. Design Technologist', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'frog-london-creative-director-brand', firmId: 'frog-london', title: 'Creative Director, Brand', discipline: 'Creative Director', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'frog-london-product-design-director', firmId: 'frog-london', title: 'Product Design Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'frog-london-midweight-product-designer', firmId: 'frog-london', title: 'Midweight Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'frog-munich-senior-experience-designer', firmId: 'frog-munich', title: 'Senior Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },

  // IBM iX (New York) — kept from 2026-06-09
  { id: 'ibm-ix-newyork-associate-designer-2026', firmId: 'ibm-ix-newyork', title: 'Associate Designer 2026', discipline: 'UI Designer', seniority: 'Junior', postedAt: '2026-01-10' },

  // EY Doberman New York (EY Studio+)
  { id: 'ey-doberman-newyork-studio-experience-designer-senior-ux-ui-human-ai-experiences', firmId: 'ey-doberman-newyork', title: 'Studio+ Experience Designer, Senior - UX/UI, Human + AI Experiences', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-04-21' },
  { id: 'ey-doberman-newyork-studio-experience-design-director-manager-ux-ui-human-ai-experiences', firmId: 'ey-doberman-newyork', title: 'Studio+ Experience Design Director, Manager - UX/UI, Human + AI Experiences', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-06-24' },
  { id: 'ey-doberman-newyork-studio-product-and-experience-design-senior', firmId: 'ey-doberman-newyork', title: 'Studio+ Product and Experience Design_Senior', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-01-22' },

  // Sopra Steria (Paris) — kept from 2026-06-09
  { id: 'sopra-steria-paris-ux-ui-designer-confirme-e-editeur-de-logiciels-ile-de-france', firmId: 'sopra-steria-paris', title: 'UX/UI Designer confirme/e - Editeur de logiciels - Ile-de-France', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },

  // Twoday (Denmark)
  { id: 'twoday-senior-ux-designer', firmId: 'twoday', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-01-11' },

  // Nitor (Finland)
  { id: 'nitor-senior-ux-designer', firmId: 'nitor', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-24' },
  { id: 'nitor-senior-digital-designer', firmId: 'nitor', title: 'Senior Digital Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-24' },

  // Knightec (Sweden)
  { id: 'knightec-service-designer', firmId: 'knightec', title: 'Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-03-11' },

  // ----------------------------------------------------------------
  // Kept from previous refresh — careers pages unreachable on 2026-06-24
  // ----------------------------------------------------------------

  // snask.com — no careers page found
  { id: 'j-4', firmId: 'snask', title: 'Lead Brand Designer', discipline: 'Brand Designer', seniority: 'Lead', postedAt: '2026-06-09' },

  // kurppa.fi — JS-only site, no listings extractable
  { id: 'j-11', firmId: 'kurppa', title: 'Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-09' },
];
