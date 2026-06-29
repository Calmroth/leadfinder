import type { Discipline, Seniority } from './taxonomy';

/** ISO date stamped by the jobs-refresher pipeline on each successful run.
 *  Surfaced in the app footer so users can see how fresh the listings are.
 *  Rewritten in-place by the refresh script; do not edit by hand. */
export const JOBS_LAST_UPDATED = '2026-06-29';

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
  // Live-scraped — 2026-06-29 refresh
  // ----------------------------------------------------------------

  // North Kingdom (Stockholm)
  { id: 'north-kingdom-designer', firmId: 'north-kingdom', title: 'Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-29' },

  // BVD (Stockholm)
  { id: 'bvd-3d-motion-designer', firmId: 'bvd', title: '3D & Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-29' },
  { id: 'bvd-motion-designer', firmId: 'bvd', title: 'Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-29' },

  // Kurppa Hosk (Stockholm)
  { id: 'kurppa-hosk-junior-brand-designer', firmId: 'kurppa-hosk', title: 'Junior Brand Designer', discipline: 'Brand Designer', seniority: 'Junior', postedAt: '2026-06-29' },
  { id: 'kurppa-hosk-packaging-industrial-designer', firmId: 'kurppa-hosk', title: 'Packaging/Industrial Designer', discipline: 'Industrial Designer', seniority: 'Mid', postedAt: '2026-06-29' },

  // Bakken & Bæck (Oslo)
  { id: 'bakken-baeck-digital-design-lead', firmId: 'bakken-baeck', title: 'Digital Design Lead', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-06-29' },
  { id: 'bakken-baeck-senior-brand-designer', firmId: 'bakken-baeck', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-29' },
  { id: 'bakken-baeck-creative-lead', firmId: 'bakken-baeck', title: 'Creative Lead', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-29' },
  { id: 'bakken-baeck-lead-product-designer', firmId: 'bakken-baeck', title: 'Lead Product Designer', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-06-29' },
  { id: 'bakken-baeck-brand-designer', firmId: 'bakken-baeck', title: 'Brand Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-06-29' },
  { id: 'bakken-baeck-product-designer', firmId: 'bakken-baeck', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-29' },

  // Kontrapunkt (Copenhagen)
  { id: 'kontrapunkt-concept-designer', firmId: 'kontrapunkt', title: 'Concept Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-29' },

  // Acne (Stockholm)
  { id: 'acne-digital-graphic-designer', firmId: 'acne', title: 'Digital Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-29' },
  { id: 'acne-junior-digital-designer', firmId: 'acne', title: 'Junior Digital Designer', discipline: 'Visual Designer', seniority: 'Junior', postedAt: '2026-06-29' },
  { id: 'acne-art-director', firmId: 'acne', title: 'Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-29' },

  // Kurppa (Helsinki)
  { id: 'kurppa-junior-brand-designer', firmId: 'kurppa', title: 'Junior Brand Designer', discipline: 'Brand Designer', seniority: 'Junior', postedAt: '2026-06-29' },
  { id: 'kurppa-senior-digital-designer', firmId: 'kurppa', title: 'Senior Digital Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-29' },

  // Wolff Olins (London / New York)
  { id: 'wolff-olins-senior-designer', firmId: 'wolff-olins', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-29' },
  { id: 'wolff-olins-design-director', firmId: 'wolff-olins', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-29' },
  { id: 'wolff-olins-creative-director', firmId: 'wolff-olins', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-29' },

  // DN&CO (London)
  { id: 'dn-co-senior-brand-and-motion-designer', firmId: 'dn-co', title: 'Senior Brand and Motion Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-29' },

  // Moving Brands (London)
  { id: 'moving-brands-designer', firmId: 'moving-brands', title: 'Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-29' },

  // The Mill (London)
  { id: 'the-mill-motion-designer', firmId: 'the-mill', title: 'Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-29' },
  { id: 'the-mill-designer-animator-c4d', firmId: 'the-mill', title: 'Designer / Animator (C4D)', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-29' },
  { id: 'the-mill-junior-cg-artist', firmId: 'the-mill', title: 'Junior CG Artist', discipline: 'CG Generalist', seniority: 'Junior', postedAt: '2026-06-29' },

  // MPC (London)
  { id: 'mpc-lead-vfx-concept-artist', firmId: 'mpc', title: 'Lead VFX Concept Artist', discipline: 'Concept Artist', seniority: 'Lead', postedAt: '2026-06-29' },
  { id: 'mpc-concept-artist', firmId: 'mpc', title: 'Concept Artist', discipline: 'Concept Artist', seniority: 'Mid', postedAt: '2026-06-29' },
  { id: 'mpc-cg-look-development-artist', firmId: 'mpc', title: 'CG Look Development Artist', discipline: 'CG Generalist', seniority: 'Mid', postedAt: '2026-06-29' },

  // Mutabor (Hamburg)
  { id: 'mutabor-art-director-design', firmId: 'mutabor', title: 'Art Director Design', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-29' },
  { id: 'mutabor-art-director-interior-design-retail-design', firmId: 'mutabor', title: 'Art Director Interior Design / Retail Design', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-29' },
  { id: 'mutabor-design-director', firmId: 'mutabor', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-29' },
  { id: 'mutabor-creative-director-identity', firmId: 'mutabor', title: 'Creative Director Identity', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-29' },

  // Edenspiekermann (Berlin / Leipzig)
  { id: 'edenspiekermann-senior-ui-ux-designer', firmId: 'edenspiekermann', title: 'Senior UI/UX Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-29' },
  { id: 'edenspiekermann-senior-designer', firmId: 'edenspiekermann', title: 'Senior Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-29' },
  { id: 'edenspiekermann-ui-ux-designer-berlin', firmId: 'edenspiekermann', title: 'UI/UX Designer (Berlin)', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-29' },
  { id: 'edenspiekermann-ui-ux-designer-leipzig', firmId: 'edenspiekermann', title: 'UI/UX Designer (Leipzig)', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-29' },
  { id: 'edenspiekermann-design-director', firmId: 'edenspiekermann', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-29' },

  // Random Studio (Amsterdam)
  { id: 'random-studio-creative-lead', firmId: 'random-studio', title: 'Creative Lead', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-06-29' },
  { id: 'random-studio-medior-graphic-designer', firmId: 'random-studio', title: 'Medior Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-29' },

  // Collins (New York / San Francisco)
  { id: 'collins-senior-designer-ny-sf', firmId: 'collins', title: 'Senior Designer / NY + SF', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-29' },

  // Mother Design (London / New York)
  { id: 'mother-design-creative-director', firmId: 'mother-design', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-29' },
  { id: 'mother-design-senior-branding-designer-london', firmId: 'mother-design', title: 'Senior Branding Designer - London', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-29' },

  // Gretel (New York)
  { id: 'gretel-senior-designer', firmId: 'gretel', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-29' },

  // Instrument (Portland)
  { id: 'instrument-creative-director', firmId: 'instrument', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-29' },
  { id: 'instrument-design-director-product-design', firmId: 'instrument', title: 'Design Director, Product Design', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-29' },
  { id: 'instrument-executive-creative-director', firmId: 'instrument', title: 'Executive Creative Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-29' },
  { id: 'instrument-senior-designer-web-brand-contract', firmId: 'instrument', title: 'Senior Designer, Web + Brand (Contract)', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-29' },
  { id: 'instrument-designer', firmId: 'instrument', title: 'Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-29' },

  // MetaLab (Victoria, Canada)
  { id: 'metalab-ai-native-sr-product-designer', firmId: 'metalab', title: 'AI Native Sr. Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-29' },
  { id: 'metalab-principal-brand-designer', firmId: 'metalab', title: 'Principal Brand Designer', discipline: 'Brand Designer', seniority: 'Principal', postedAt: '2026-06-29' },
  { id: 'metalab-design-director', firmId: 'metalab', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-29' },
  { id: 'metalab-design-lead', firmId: 'metalab', title: 'Design Lead', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-06-29' },
  { id: 'metalab-senior-brand-designer-marketing', firmId: 'metalab', title: 'Senior Brand Designer (Marketing)', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-29' },
  { id: 'metalab-brand-director', firmId: 'metalab', title: 'Brand Director', discipline: 'Brand Designer', seniority: 'Head of', postedAt: '2026-06-29' },
  { id: 'metalab-design-specialist-studio', firmId: 'metalab', title: 'Design Specialist, Studio', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-29' },
  { id: 'metalab-product-designer', firmId: 'metalab', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-29' },

  // Sid Lee (Montreal / New York)
  { id: 'sid-lee-senior-art-director', firmId: 'sid-lee', title: 'Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-04-27' },
  { id: 'sid-lee-graphic-designer', firmId: 'sid-lee', title: 'Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-03' },
  { id: 'sid-lee-ui-designer', firmId: 'sid-lee', title: 'UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-29' },
  { id: 'sid-lee-creative-director-ny', firmId: 'sid-lee', title: 'Creative Director, NY', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-29' },
  { id: 'sid-lee-2d-3d-generalist-digital-kitchen', firmId: 'sid-lee', title: '2D/3D Generalist - Digital Kitchen', discipline: 'CG Generalist', seniority: 'Mid', postedAt: '2026-06-29' },
  { id: 'sid-lee-sr-motion-designer-digital-kitchen', firmId: 'sid-lee', title: 'Sr. Motion Designer - Digital Kitchen', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-06-29' },
  { id: 'sid-lee-design-director-global-task-force', firmId: 'sid-lee', title: 'Design Director - Global Task Force', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-29' },

  // Method (London / New York)
  { id: 'method-senior-experience-designer', firmId: 'method', title: 'Senior Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-29' },

  // For The People (Sydney)
  { id: 'for-the-people-design-director', firmId: 'for-the-people', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-29' },

  // Frontify Creative (St. Gallen)
  { id: 'frontify-creative-principal-product-designer-group-guidelines-finder', firmId: 'frontify-creative', title: 'Principal Product Designer - Group Guidelines & Finder', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-06-29' },
  { id: 'frontify-creative-principal-product-designer-design-systems', firmId: 'frontify-creative', title: 'Principal Product Designer - Design Systems', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-06-29' },
  { id: 'frontify-creative-senior-product-designer', firmId: 'frontify-creative', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-29' },
  { id: 'frontify-creative-senior-designer', firmId: 'frontify-creative', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-29' },

  // AFRY (Sweden)
  { id: 'afry-stockholm-ux-ui-designer', firmId: 'afry-stockholm', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-29' },
  { id: 'afry-gothenburg-experienced-visualization-and-graphical-designer-lead', firmId: 'afry-gothenburg', title: 'Experienced Visualization and Graphical Designer Lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-06-29' },

  // Nexer Group (Gothenburg)
  { id: 'nexer-gothenburg-erfaren-service-designer-till-nexer-maverick', firmId: 'nexer-gothenburg', title: 'Erfaren Service Designer till Nexer Maverick', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-29' },
  { id: 'nexer-gothenburg-senior-ux-ui-designer-med-ad-profil-till-maverick', firmId: 'nexer-gothenburg', title: 'Senior UX/UI Designer med AD-profil till Maverick', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-29' },

  // Knowit (Stockholm)
  { id: 'knowit-stockholm-ux-lead-till-nordens-storsta-digitala-byra', firmId: 'knowit-stockholm', title: 'UX Lead till Nordens största digitala byrå', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-29' },

  // Knowit (Oslo)
  { id: 'knowit-oslo-senior-ux-designere-til-innovative-og-samfunnsnyttige-losninger', firmId: 'knowit-oslo', title: 'Senior UX-Designere til innovative og samfunnsnyttige løsninger', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-29' },
  { id: 'knowit-oslo-ux-og-tjenestedesignere-til-spennende-tverrfaglig-miljo', firmId: 'knowit-oslo', title: 'UX- og tjenestedesignere til spennende tverrfaglig miljø', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-29' },
  { id: 'knowit-oslo-senior-tjenestedesigner', firmId: 'knowit-oslo', title: 'Senior Tjenestedesigner', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-29' },

  // Tietoevry
  { id: 'tietoevry-helsinki-junior-ux-designer-tietoevry-create', firmId: 'tietoevry-helsinki', title: 'Junior UX Designer - Tietoevry Create', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-06-29' },
  { id: 'tietoevry-stockholm-ux-ui-designer-tieto-banktech', firmId: 'tietoevry-stockholm', title: 'UX/UI Designer - Tieto Banktech', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-29' },

  // Visma (Oslo)
  { id: 'visma-oslo-product-designer', firmId: 'visma-oslo', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-29' },

  // Cognizant
  { id: 'cognizant-london-senior-product-designer', firmId: 'cognizant-london', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-29' },
  { id: 'cognizant-newyork-digital-product-designer', firmId: 'cognizant-newyork', title: 'Digital Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-08' },

  // Infosys WongDoody (London)
  { id: 'infosys-wongdoody-london-ux-lead', firmId: 'infosys-wongdoody-london', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-29' },
  { id: 'infosys-wongdoody-london-design-lead', firmId: 'infosys-wongdoody-london', title: 'Design Lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-06-29' },
  { id: 'infosys-wongdoody-london-creative-director-innovation-technology', firmId: 'infosys-wongdoody-london', title: 'Creative Director Innovation & Technology', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-29' },
  { id: 'infosys-wongdoody-london-ux-director', firmId: 'infosys-wongdoody-london', title: 'UX Director', discipline: 'UX Designer', seniority: 'Head of', postedAt: '2026-06-29' },
  { id: 'infosys-wongdoody-london-ux-user-experience-designer-snr', firmId: 'infosys-wongdoody-london', title: '(UX) User Experience Designer, Snr.', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-29' },
  { id: 'infosys-wongdoody-london-service-design-lead', firmId: 'infosys-wongdoody-london', title: 'Service Design Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-29' },

  // Accenture Song
  { id: 'accenture-song-london-junior-product-designer', firmId: 'accenture-song-london', title: 'Junior Product Designer', discipline: 'UI Designer', seniority: 'Junior', postedAt: '2026-05-19' },
  { id: 'accenture-song-london-brand-campaign-midweight-product-designer', firmId: 'accenture-song-london', title: 'Brand Campaign Midweight Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-29' },
  { id: 'accenture-song-dublin-design-system-specialist-ux-ui', firmId: 'accenture-song-dublin', title: 'Design System Specialist UX/UI', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-29' },

  // Deloitte Digital
  { id: 'deloitte-digital-london-ux-designer-consultant', firmId: 'deloitte-digital-london', title: 'UX Designer – Consultant', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-29' },
  { id: 'deloitte-digital-london-experience-designer-service-designer-consultant-to-manager', firmId: 'deloitte-digital-london', title: 'Experience Designer / Service Designer – Consultant to Manager', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-29' },
  { id: 'deloitte-digital-stockholm-ux-designer', firmId: 'deloitte-digital-stockholm', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-02-20' },
  { id: 'deloitte-digital-newyork-product-designer-consultant', firmId: 'deloitte-digital-newyork', title: 'Product Designer (Consultant)', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-29' },
  { id: 'deloitte-digital-newyork-lead-ux-product-designer', firmId: 'deloitte-digital-newyork', title: 'Lead UX Product Designer', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-29' },
  { id: 'deloitte-digital-newyork-lead-ux-visual-designer', firmId: 'deloitte-digital-newyork', title: 'Lead UX Visual Designer', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-06-29' },

  // IDEO
  { id: 'ideo-sanfrancisco-senior-visual-communication-designer', firmId: 'ideo-sanfrancisco', title: 'Senior Visual Communication Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-29' },
  { id: 'ideo-sanfrancisco-industrial-designer', firmId: 'ideo-sanfrancisco', title: 'Industrial Designer', discipline: 'Industrial Designer', seniority: 'Mid', postedAt: '2026-06-29' },
  { id: 'ideo-tokyo-interaction-designer', firmId: 'ideo-tokyo', title: 'Interaction Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-29' },

  // McKinsey Design (New York)
  { id: 'mckinsey-design-newyork-senior-user-experience-designer', firmId: 'mckinsey-design-newyork', title: 'Senior User Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-29' },
  { id: 'mckinsey-design-newyork-design-director', firmId: 'mckinsey-design-newyork', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-29' },

  // Frog Design
  { id: 'frog-sanfrancisco-senior-service-designer', firmId: 'frog-sanfrancisco', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-29' },
  { id: 'frog-sanfrancisco-sr-design-technologist', firmId: 'frog-sanfrancisco', title: 'Sr. Design Technologist', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-29' },
  { id: 'frog-london-creative-director', firmId: 'frog-london', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-05-22' },
  { id: 'frog-london-director-brand-strategy', firmId: 'frog-london', title: 'Director – Brand Strategy', discipline: 'Brand Designer', seniority: 'Head of', postedAt: '2026-06-29' },
  { id: 'frog-london-lead-product-designer', firmId: 'frog-london', title: 'Lead Product Designer', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-06-29' },
  { id: 'frog-london-midweight-product-designer', firmId: 'frog-london', title: 'Midweight Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-29' },
  { id: 'frog-london-midweight-public-sector-service-designer', firmId: 'frog-london', title: 'Midweight Public Sector Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-29' },
  { id: 'frog-munich-senior-experience-designer', firmId: 'frog-munich', title: 'Senior Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-29' },

  // EY Doberman (Stockholm)
  { id: 'ey-doberman-stockholm-ux-designer', firmId: 'ey-doberman-stockholm', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-29' },

  // IBM iX (New York)
  { id: 'ibm-ix-newyork-associate-designer-2026', firmId: 'ibm-ix-newyork', title: 'Associate Designer 2026', discipline: 'UI Designer', seniority: 'Junior', postedAt: '2026-06-29' },
  { id: 'ibm-ix-newyork-senior-ux-designer', firmId: 'ibm-ix-newyork', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-29' },

  // Publicis Sapient
  { id: 'publicis-sapient-newyork-sr-experience-ux-designer', firmId: 'publicis-sapient-newyork', title: 'Sr. Experience (UX) Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-29' },
  { id: 'publicis-sapient-newyork-senior-visual-designer', firmId: 'publicis-sapient-newyork', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-29' },
  { id: 'publicis-sapient-london-senior-ux-designer', firmId: 'publicis-sapient-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-29' },
  { id: 'publicis-sapient-london-senior-ux-designer-saas', firmId: 'publicis-sapient-london', title: 'Senior UX Designer - SaaS', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-29' },

  // Capgemini Invent (Paris)
  { id: 'capgemini-invent-paris-senior-ux-designer', firmId: 'capgemini-invent-paris', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-29' },
  { id: 'capgemini-invent-paris-experience-designer-junior', firmId: 'capgemini-invent-paris', title: 'Experience Designer Junior', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-06-29' },

  // Sopra Steria (Paris)
  { id: 'sopra-steria-paris-ux-ui-designer-confirme-e-editeur-de-logiciels', firmId: 'sopra-steria-paris', title: 'UX/UI Designer confirmé/e – Editeur de logiciels', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-29' },
  { id: 'sopra-steria-paris-lead-ux-ui-designer-aeroline', firmId: 'sopra-steria-paris', title: 'Lead UX/UI Designer – Aeroline', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-06-29' },
  { id: 'sopra-steria-paris-ux-ui-designer-experimente-e-bl-solutions', firmId: 'sopra-steria-paris', title: 'UX/UI Designer expérimenté/e – BL Solutions & Expertises', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-29' },

  // Twoday (Nordic)
  { id: 'twoday-senior-ux-designer', firmId: 'twoday', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-01-11' },

  // Nitor (Helsinki)
  { id: 'nitor-senior-ux-designer', firmId: 'nitor', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-29' },

  // Telia (Sweden)
  { id: 'telia-ux-ui-designer', firmId: 'telia', title: 'UX/UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-29' },
  { id: 'telia-ux-designer', firmId: 'telia', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-29' },
  { id: 'telia-service-designer', firmId: 'telia', title: 'Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-29' },
  { id: 'telia-senior-ux-designer', firmId: 'telia', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2025-08-15' },

  // TechSeed (Sweden)
  { id: 'techseed-ux-designer-pa-techseed', firmId: 'techseed', title: 'UX Designer på TechSeed', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-29' },

  // Castra (Sweden)
  { id: 'castra-vi-soker-en-erfaren-ux-designer', firmId: 'castra', title: 'Vi söker en erfaren UX-designer!', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-29' },
  { id: 'castra-ux-designer-distans-castra-mellansverige', firmId: 'castra', title: 'UX-designer Distans Castra Mellansverige', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-29' },

  // Softhouse (Sweden)
  { id: 'softhouse-ux-ui-designer-till-softhouse-sm-land', firmId: 'softhouse', title: 'UX/UI-designer till Softhouse Småland', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-29' },

  // H&M (Sweden)
  { id: 'hm-senior-product-designer-to-h-m-group', firmId: 'hm', title: 'Senior Product Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-29' },
  { id: 'hm-graphic-designer-to-h-m-home', firmId: 'hm', title: 'Graphic Designer to H&M HOME', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-29' },
  { id: 'hm-digital-experience-designer-ux', firmId: 'hm', title: 'Digital Experience Designer (UX)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-29' },

  // Forefront (Sweden)
  { id: 'forefront-ux-designer', firmId: 'forefront', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-29' },
  { id: 'forefront-tjanstedesigner', firmId: 'forefront', title: 'Tjänstedesigner', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-29' },

  // ----------------------------------------------------------------
  // Kept from previous refresh — careers pages unreachable on 2026-06-29
  // ----------------------------------------------------------------

  // snask.com — no careers page found
  { id: 'j-4', firmId: 'snask', title: 'Lead Brand Designer', discipline: 'Brand Designer', seniority: 'Lead', postedAt: '2026-06-06' },

  // thisisbond.com — no careers/jobs page found
  { id: 'j-9', firmId: 'bond', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'j-10', firmId: 'bond', title: 'Brand Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-06-01' },

  // latigre.net — careers page not found
  { id: 'j-32', firmId: 'la-tigre', title: 'Visual Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-05' },

  // charactersf.com — site not accessible
  { id: 'j-40', firmId: 'character-sf', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-05' },

  // ueno.co — 404 on all careers paths
  { id: 'j-45', firmId: 'ueno', title: 'Senior UI Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-03' },

  // tcs.com — no London creative roles found
  { id: 'j-61', firmId: 'tcs-interactive-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-04' },

  // doberman.co — site not accessible (NY office)
  { id: 'j-85', firmId: 'ey-doberman-newyork', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-05' },

  // knightec.com — Apify limit / proxy blocked
  { id: 'j-95', firmId: 'knightec', title: 'Senior Industrial Designer', discipline: 'Industrial Designer', seniority: 'Senior', postedAt: '2026-06-09' },

  // prevas.se — proxy blocked
  { id: 'j-96', firmId: 'prevas', title: 'Industrial Designer, Embedded', discipline: 'Industrial Designer', seniority: 'Mid', postedAt: '2026-06-02' },

  // b3.se — proxy blocked
  { id: 'j-97', firmId: 'b3', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-06' },

  // omegapoint.se — proxy blocked
  { id: 'j-98', firmId: 'omegapoint', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-04' },

  // advania.com — JS-only site, listings not extractable
  { id: 'j-104', firmId: 'advania-reykjavik', title: 'Senior UI Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-04' },

  // amd.com/silo-ai — no design roles found
  { id: 'j-106', firmId: 'silo-ai', title: 'Visual Designer, ML Tooling', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-06' },

  // itm8.com — no design roles found
  { id: 'j-107', firmId: 'itm8', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-03' },
];
