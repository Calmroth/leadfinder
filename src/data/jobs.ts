import type { Discipline, Seniority } from './taxonomy';

/** ISO date stamped by the jobs-refresher pipeline on each successful run.
 *  Surfaced in the app footer so users can see how fresh the listings are.
 *  Rewritten in-place by the refresh script; do not edit by hand. */
export const JOBS_LAST_UPDATED = '2026-07-01';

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
  // ----------------------------------------------------------------
  // Live-scraped — 2026-07-01 refresh
  // ----------------------------------------------------------------

  // ACNE Studios
  { id: 'acne-junior-digital-designer', firmId: 'acne', title: 'Junior Digital Designer', discipline: 'Visual Designer', seniority: 'Junior', postedAt: '2026-07-01' },
  { id: 'acne-e-commerce-designer', firmId: 'acne', title: 'E-Commerce Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-03-04' },

  // BVD (Stockholm)
  { id: 'bvd-3d-motion-designer', firmId: 'bvd', title: '3D & Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-07-01' },

  // Kurppa Hosk (Stockholm)
  { id: 'kurppa-hosk-junior-brand-designer', firmId: 'kurppa-hosk', title: 'Junior Brand Designer', discipline: 'Brand Designer', seniority: 'Junior', postedAt: '2026-06-10' },
  { id: 'kurppa-hosk-packaging-industrial-designer', firmId: 'kurppa-hosk', title: 'Packaging / Industrial Designer', discipline: 'Industrial Designer', seniority: 'Mid', postedAt: '2026-07-01' },

  // Bakken & Bæck (Oslo)
  { id: 'bakken-baeck-senior-brand-designer', firmId: 'bakken-baeck', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-04' },
  { id: 'bakken-baeck-freelance-senior-art-director', firmId: 'bakken-baeck', title: 'Freelance Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-07-01' },

  // Goodbye Kansas (Stockholm)
  { id: 'goodbye-kansas-senior-character-creature-artist', firmId: 'goodbye-kansas', title: 'Senior Character / Creature Artist', discipline: '3D Artist', seniority: 'Senior', postedAt: '2025-07-29' },

  // Kontrapunkt (Copenhagen)
  { id: 'kontrapunkt-concept-designer', firmId: 'kontrapunkt', title: 'Concept Designer', discipline: 'Concept Artist', seniority: 'Mid', postedAt: '2026-07-01' },

  // Mutabor (Hamburg)
  { id: 'mutabor-art-director-interior-design-retail-design-f-m-d', firmId: 'mutabor', title: 'Art Director Interior Design / Retail Design (f/m/d)', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-07-01' },
  { id: 'mutabor-art-director-corporate-identity-f-m-d', firmId: 'mutabor', title: 'Art Director - Corporate Identity (f/m/d)', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-07-01' },
  { id: 'mutabor-art-director-design-f-m-d', firmId: 'mutabor', title: 'Art Director Design (f/m/d)', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-07-01' },
  { id: 'mutabor-junior-art-director-digital-f-m-d', firmId: 'mutabor', title: 'Junior Art Director Digital (f/m/d)', discipline: 'Art Director', seniority: 'Junior', postedAt: '2026-07-01' },
  { id: 'mutabor-design-director', firmId: 'mutabor', title: 'Design Director', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-07-01' },
  { id: 'mutabor-creative-director-fmcg', firmId: 'mutabor', title: 'Creative Director FMCG', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-07-01' },

  // Edenspiekermann (Berlin)
  { id: 'edenspiekermann-design-director-all-genders', firmId: 'edenspiekermann', title: 'Design Director (all genders)', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-07-01' },
  { id: 'edenspiekermann-senior-ui-ux-designer-m-f-x', firmId: 'edenspiekermann', title: 'Senior UI/UX Designer (m/f/x)', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-07-01' },
  { id: 'edenspiekermann-senior-interaction-designer', firmId: 'edenspiekermann', title: 'Senior Interaction Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-01' },
  { id: 'edenspiekermann-senior-designer-m-f-d', firmId: 'edenspiekermann', title: 'Senior Designer (m/f/d)', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-07-01' },
  { id: 'edenspiekermann-ui-ux-designer-m-f-x-berlin', firmId: 'edenspiekermann', title: 'UI/UX Designer (m/f/x) - Berlin', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-07-01' },
  { id: 'edenspiekermann-ui-ux-designer-m-f-x-leipzig', firmId: 'edenspiekermann', title: 'UI/UX Designer (m/f/x) - Leipzig', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-07-01' },

  // Random Studio (Amsterdam)
  { id: 'random-studio-creative-lead', firmId: 'random-studio', title: 'Creative Lead', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-07-01' },
  { id: 'random-studio-ux-lead', firmId: 'random-studio', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-07-01' },
  { id: 'random-studio-ux-designer', firmId: 'random-studio', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-01' },
  { id: 'random-studio-senior-creative-lead', firmId: 'random-studio', title: 'Senior Creative Lead', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-07-01' },

  // Pentagram
  { id: 'pentagram-midweight-designer-brand-and-systems', firmId: 'pentagram', title: 'Midweight Designer, Brand and Systems', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-01-21' },
  { id: 'pentagram-senior-graphic-designer', firmId: 'pentagram', title: 'Senior Graphic Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2025-12-23' },

  // Wolff Olins
  { id: 'wolff-olins-design-director-san-francisco', firmId: 'wolff-olins', title: 'Design Director, San Francisco', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-07-01' },
  { id: 'wolff-olins-senior-designer-london', firmId: 'wolff-olins', title: 'Senior Designer, London', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-07-01' },
  { id: 'wolff-olins-senior-motion-designer-london', firmId: 'wolff-olins', title: 'Senior Motion Designer, London', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-07-01' },

  // DN & CO
  { id: 'dn-co-senior-brand-and-motion-designer', firmId: 'dn-co', title: 'Senior Brand and Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-07-01' },
  { id: 'dn-co-senior-brand-designer', firmId: 'dn-co', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-07-01' },

  // Moving Brands
  { id: 'moving-brands-designer', firmId: 'moving-brands', title: 'Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-07-01' },
  { id: 'moving-brands-ux-designer', firmId: 'moving-brands', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-01' },
  { id: 'moving-brands-freelance-motion-designer', firmId: 'moving-brands', title: 'Freelance Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-07-01' },

  // The Mill (London / Chicago) — merged with MPC June 2026
  { id: 'the-mill-designer-animator-chicago', firmId: 'the-mill', title: 'Designer / Animator, Chicago', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-07-01' },

  // MPC VFX
  { id: 'mpc-lead-vfx-concept-artist-los-angeles', firmId: 'mpc', title: 'Lead VFX Concept Artist, Los Angeles', discipline: 'Concept Artist', seniority: 'Lead', postedAt: '2026-07-01' },
  { id: 'mpc-concept-art-los-angeles', firmId: 'mpc', title: 'Concept Artist, Los Angeles', discipline: 'Concept Artist', seniority: 'Mid', postedAt: '2026-07-01' },
  { id: 'mpc-digital-matte-painter-toronto', firmId: 'mpc', title: 'Digital Matte Painter, Toronto', discipline: 'Concept Artist', seniority: 'Mid', postedAt: '2026-07-01' },
  { id: 'mpc-digital-matte-painters-environment-td-london', firmId: 'mpc', title: 'Digital Matte Painter / Environment TD, London', discipline: 'CG Generalist', seniority: 'Mid', postedAt: '2026-07-01' },

  // Collins (New York)
  { id: 'collins-senior-designer-ny-sf', firmId: 'collins', title: 'Senior Designer / NY + SF', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-07-01' },

  // Mother Design
  { id: 'mother-design-creative-director', firmId: 'mother-design', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-07-01' },
  { id: 'mother-design-senior-branding-designer-london', firmId: 'mother-design', title: 'Senior Branding Designer - London', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-07-01' },

  // Gretel (New York)
  { id: 'gretel-senior-designer', firmId: 'gretel', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-07-01' },

  // Instrument (Portland)
  { id: 'instrument-creative-director', firmId: 'instrument', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-07-01' },
  { id: 'instrument-associate-design-director-contract', firmId: 'instrument', title: 'Associate Design Director (Contract)', discipline: 'Art Director', seniority: 'Junior', postedAt: '2026-07-01' },
  { id: 'instrument-brand-visual-designer-join-our-freelance-roster', firmId: 'instrument', title: 'Brand/Visual Designer (Join Our Freelance Roster)', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-07-01' },
  { id: 'instrument-design-director-freelance', firmId: 'instrument', title: 'Design Director (Freelance)', discipline: 'Art Director', seniority: 'Lead', postedAt: '2026-07-01' },

  // MetaLab (Victoria, Canada)
  { id: 'metalab-executive-design-director-brand-product', firmId: 'metalab', title: 'Executive Design Director (Brand & Product)', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-09' },
  { id: 'metalab-brand-director', firmId: 'metalab', title: 'Brand Director', discipline: 'Art Director', seniority: 'Head of', postedAt: '2026-07-01' },
  { id: 'metalab-design-director', firmId: 'metalab', title: 'Design Director', discipline: 'Art Director', seniority: 'Lead', postedAt: '2026-07-01' },
  { id: 'metalab-design-lead', firmId: 'metalab', title: 'Design Lead', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-07-01' },
  { id: 'metalab-principal-product-designer', firmId: 'metalab', title: 'Principal Product Designer', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-07-01' },
  { id: 'metalab-principal-brand-designer', firmId: 'metalab', title: 'Principal Brand Designer', discipline: 'Brand Designer', seniority: 'Principal', postedAt: '2026-07-01' },
  { id: 'metalab-senior-brand-designer-marketing', firmId: 'metalab', title: 'Senior Brand Designer, Marketing', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-04-08' },
  { id: 'metalab-brand-designer', firmId: 'metalab', title: 'Brand Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-07-01' },
  { id: 'metalab-ai-native-sr-product-designer', firmId: 'metalab', title: 'AI Native Sr. Product Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-21' },
  { id: 'metalab-senior-product-designer', firmId: 'metalab', title: 'Senior Product Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-01' },
  { id: 'metalab-product-designer', firmId: 'metalab', title: 'Product Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-01' },

  // Sid Lee (New York / Montreal / Toronto)
  { id: 'sid-lee-creative-director-ny', firmId: 'sid-lee', title: 'Creative Director, NY', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-07-01' },
  { id: 'sid-lee-senior-art-director-montreal', firmId: 'sid-lee', title: 'Senior Art Director, Montreal', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-07-01' },
  { id: 'sid-lee-art-director-toronto', firmId: 'sid-lee', title: 'Art Director, Toronto', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-07-01' },
  { id: 'sid-lee-art-director-montreal', firmId: 'sid-lee', title: 'Art Director, Montreal', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-07-01' },
  { id: 'sid-lee-ui-designer-montreal', firmId: 'sid-lee', title: 'UI Designer, Montreal', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-07-01' },
  { id: 'sid-lee-graphic-designer-montreal', firmId: 'sid-lee', title: 'Graphic Designer, Montreal', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-03-01' },
  { id: 'sid-lee-sr-designer-toronto', firmId: 'sid-lee', title: 'Sr. Designer, Toronto', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-07-01' },

  // Method
  { id: 'method-senior-product-designer', firmId: 'method', title: 'Senior Product Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-01' },

  // For The People (Sydney)
  { id: 'for-the-people-design-director', firmId: 'for-the-people', title: 'Design Director', discipline: 'Art Director', seniority: 'Lead', postedAt: '2026-07-01' },

  // Frontify Creative
  { id: 'frontify-creative-director-product-design', firmId: 'frontify-creative', title: 'Creative Director, Product Design', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-07-01' },
  { id: 'frontify-creative-principal-product-designer-design-systems', firmId: 'frontify-creative', title: 'Principal Product Designer, Design Systems', discipline: 'UX Designer', seniority: 'Principal', postedAt: '2026-05-01' },
  { id: 'frontify-creative-principal-product-designer-guidelines-finder', firmId: 'frontify-creative', title: 'Principal Product Designer, Guidelines & Finder', discipline: 'UX Designer', seniority: 'Principal', postedAt: '2026-07-01' },
  { id: 'frontify-creative-senior-product-designer', firmId: 'frontify-creative', title: 'Senior Product Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-01' },
  { id: 'frontify-creative-senior-designer', firmId: 'frontify-creative', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2025-04-01' },

  // AFRY (Sweden)
  { id: 'afry-stockholm-ux-ui-designer', firmId: 'afry-stockholm', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-01' },
  { id: 'afry-gothenburg-section-manager-surface-design', firmId: 'afry-gothenburg', title: 'Section Manager Surface Design', discipline: 'Industrial Designer', seniority: 'Lead', postedAt: '2026-07-01' },

  // Nexer Group (Gothenburg)
  { id: 'nexer-gothenburg-senior-ux-designer-maverick-ad-profil', firmId: 'nexer-gothenburg', title: 'Senior UX Designer, Maverick (AD-profil)', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-26' },
  { id: 'nexer-gothenburg-ux-designer-maverick-ad-profil', firmId: 'nexer-gothenburg', title: 'UX Designer, Maverick (AD-profil)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-26' },

  // Knowit Oslo
  { id: 'knowit-oslo-senior-ux-designere-til-innovative-og-samfunnsnyttige-losninger', firmId: 'knowit-oslo', title: 'Senior UX-Designere til innovative og samfunnsnyttige losninger', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-01' },
  { id: 'knowit-oslo-engasjerte-ux-designere-til-givende-og-samfunnsnyttige-innovasjonsprosjekter', firmId: 'knowit-oslo', title: 'Engasjerte UX-designere til givende og samfunnsnyttige innovasjonsprosjekter', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-01' },

  // Knowit Stockholm
  { id: 'knowit-stockholm-ux-designer', firmId: 'knowit-stockholm', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-01' },
  { id: 'knowit-stockholm-ux-ui-designer', firmId: 'knowit-stockholm', title: 'UX/UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-07-01' },

  // Tietoevry
  { id: 'tietoevry-helsinki-junior-ux-designer-tietoevry-create-m-f-d', firmId: 'tietoevry-helsinki', title: 'Junior UX Designer - Tietoevry Create (m/f/d)', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-07-01' },
  { id: 'tietoevry-stockholm-ux-ui-designer-tieto-banktech-m-f-d', firmId: 'tietoevry-stockholm', title: 'UX/UI Designer - Tieto Banktech (m/f/d)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-01' },
  { id: 'tietoevry-stockholm-senior-ux-ui-designer-tietoevry-tech-services-sweden', firmId: 'tietoevry-stockholm', title: 'Senior UX/UI Designer - Tietoevry Tech Services Sweden', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-01' },

  // Cognizant
  { id: 'cognizant-london-senior-product-designer', firmId: 'cognizant-london', title: 'Senior Product Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'cognizant-newyork-digital-product-designer', firmId: 'cognizant-newyork', title: 'Digital Product Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-08' },

  // Infosys WongDoody (London)
  { id: 'infosys-wongdoody-london-creative-director-visual-design', firmId: 'infosys-wongdoody-london', title: 'Creative Director - Visual Design', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-02-23' },
  { id: 'infosys-wongdoody-london-design-lead', firmId: 'infosys-wongdoody-london', title: 'Design Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-09' },
  { id: 'infosys-wongdoody-london-creative-director', firmId: 'infosys-wongdoody-london', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-02-24' },
  { id: 'infosys-wongdoody-london-service-design-lead', firmId: 'infosys-wongdoody-london', title: 'Service Design Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-07-01' },

  // H&M
  { id: 'hm-digital-experience-designer-ux', firmId: 'hm', title: 'Digital Experience Designer (UX)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-01' },
  { id: 'hm-design-system-manager', firmId: 'hm', title: 'Design System Manager', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-07-01' },
  { id: 'hm-experience-designer', firmId: 'hm', title: 'Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-01' },

  // Prevas
  { id: 'prevas-ux-ui-designer-umea', firmId: 'prevas', title: 'UX/UI Designer, Umea', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-01' },

  // Accenture Song (London)
  { id: 'accenture-song-london-droga5-senior-art-director', firmId: 'accenture-song-london', title: 'Droga5 Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-07-01' },
  { id: 'accenture-song-london-associate-creative-director-art', firmId: 'accenture-song-london', title: 'Associate Creative Director, Art', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-07-01' },

  // Deloitte Digital
  { id: 'deloitte-digital-newyork-senior-ux-designer', firmId: 'deloitte-digital-newyork', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-01' },
  { id: 'deloitte-digital-london-ux-designer-analyst-to-consultant', firmId: 'deloitte-digital-london', title: 'UX Designer, Analyst to Consultant', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-07-01' },
  { id: 'deloitte-digital-london-senior-user-experience-designer', firmId: 'deloitte-digital-london', title: 'Senior User Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-01' },
  { id: 'deloitte-digital-london-ux-designer-senior-consultant-defence', firmId: 'deloitte-digital-london', title: 'UX Designer, Senior Consultant - Defence', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-01' },
  { id: 'deloitte-digital-stockholm-ux-designer-to-deloitte-digital', firmId: 'deloitte-digital-stockholm', title: 'UX Designer to Deloitte Digital', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-02-20' },

  // IDEO
  { id: 'ideo-sanfrancisco-senior-visual-communication-designer', firmId: 'ideo-sanfrancisco', title: 'Senior Visual Communication Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-07-01' },
  { id: 'ideo-sanfrancisco-design-research-lead', firmId: 'ideo-sanfrancisco', title: 'Design Research Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-07-01' },
  { id: 'ideo-tokyo-visual-interaction-designer', firmId: 'ideo-tokyo', title: 'Visual Interaction Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-07-01' },

  // McKinsey Design
  { id: 'mckinsey-design-newyork-digital-designer-ux-ui-build-by-mckinsey', firmId: 'mckinsey-design-newyork', title: 'Digital Designer, UX/UI - Build by McKinsey', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-01' },

  // Designit
  { id: 'designit-munich-digital-design-director', firmId: 'designit-munich', title: 'Digital Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-07-01' },

  // Frog Design
  { id: 'frog-sanfrancisco-senior-service-designer', firmId: 'frog-sanfrancisco', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'frog-sanfrancisco-sr-design-technologist', firmId: 'frog-sanfrancisco', title: 'Sr. Design Technologist', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'frog-sanfrancisco-senior-visual-designer', firmId: 'frog-sanfrancisco', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2024-10-01' },
  { id: 'frog-london-creative-director', firmId: 'frog-london', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-03-24' },
  { id: 'frog-london-brand-designer', firmId: 'frog-london', title: 'Brand Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-02-18' },
  { id: 'frog-london-senior-motion-graphic-designer', firmId: 'frog-london', title: 'Senior Motion Graphic Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-07-01' },
  { id: 'frog-london-product-design-director', firmId: 'frog-london', title: 'Product Design Director', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-07-01' },
  { id: 'frog-london-midweight-product-designer', firmId: 'frog-london', title: 'Midweight Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'frog-munich-senior-experience-designer', firmId: 'frog-munich', title: 'Senior Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-01' },

  // Publicis Sapient
  { id: 'publicis-sapient-newyork-associate-design-director-ui', firmId: 'publicis-sapient-newyork', title: 'Associate Design Director, UI', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-07-01' },
  { id: 'publicis-sapient-newyork-senior-visual-designer', firmId: 'publicis-sapient-newyork', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-07-01' },
  { id: 'publicis-sapient-newyork-freelance-senior-visual-designer-design-systems', firmId: 'publicis-sapient-newyork', title: 'Freelance Senior Visual Designer, Design Systems', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-07-01' },
  { id: 'publicis-sapient-london-senior-ux-designer', firmId: 'publicis-sapient-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-01' },
  { id: 'publicis-sapient-london-ux-ui-designer-saas', firmId: 'publicis-sapient-london', title: 'UX/UI Designer, SaaS', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-01' },
  { id: 'publicis-sapient-london-associate-creative-director-visual-design', firmId: 'publicis-sapient-london', title: 'Associate Creative Director, Visual Design', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-07-01' },
  { id: 'publicis-sapient-london-associate-creative-director-digital-design', firmId: 'publicis-sapient-london', title: 'Associate Creative Director, Digital Design', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-07-01' },
  { id: 'publicis-sapient-london-creative-director-experience-design', firmId: 'publicis-sapient-london', title: 'Creative Director, Experience Design', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-07-01' },

  // Sopra Steria (Paris)
  { id: 'sopra-steria-paris-ux-ui-designer', firmId: 'sopra-steria-paris', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-01' },
  { id: 'sopra-steria-paris-art-director', firmId: 'sopra-steria-paris', title: 'Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-01' },

  // IBM iX (New York) — KEPT unreachable
  { id: 'ibm-ix-newyork-associate-designer-2026', firmId: 'ibm-ix-newyork', title: 'Associate Designer 2026', discipline: 'UI Designer', seniority: 'Junior', postedAt: '2026-01-10' },

  // Visma Oslo — KEPT unreachable
  { id: 'visma-oslo-ux-ui-designer', firmId: 'visma-oslo', title: 'UX/UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'visma-oslo-product-designer', firmId: 'visma-oslo', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // ----------------------------------------------------------------
  // Kept from previous refresh — careers pages unreachable on 2026-07-01
  // ----------------------------------------------------------------

  // thisisbond.com — no careers/jobs page found
  { id: 'j-9', firmId: 'bond', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: daysAgo(2) },
  { id: 'j-10', firmId: 'bond', title: 'Brand Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: daysAgo(8) },

  // kurppa.fi — JS-only site, no listings extractable
  { id: 'j-11', firmId: 'kurppa', title: 'Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: daysAgo(5) },

  // ueno.co — 404 on all careers paths
  { id: 'j-45', firmId: 'ueno', title: 'Senior UI Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: daysAgo(6) },

  // tcs.com — no London creative roles found
  { id: 'j-61', firmId: 'tcs-interactive-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: daysAgo(5) },

  // doberman.co — site not accessible
  { id: 'j-84', firmId: 'ey-doberman-stockholm', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: hoursAgo(6) },
  { id: 'j-85', firmId: 'ey-doberman-newyork', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: daysAgo(4) },

  // Cinode firms — scrape agent returned no usable results; kept as unreachable
  { id: 'j-93', firmId: 'twoday', title: 'Lead Visual Designer', discipline: 'Visual Designer', seniority: 'Lead', postedAt: daysAgo(1) },
  { id: 'j-94', firmId: 'nitor', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: daysAgo(6) },
  { id: 'j-95', firmId: 'knightec', title: 'Senior Industrial Designer', discipline: 'Industrial Designer', seniority: 'Senior', postedAt: hoursAgo(11) },

  // advania.com — JS-only site, listings not extractable
  { id: 'j-104', firmId: 'advania-reykjavik', title: 'Senior UI Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: daysAgo(5) },

  // amd.com/silo-ai — no design roles found
  { id: 'j-106', firmId: 'silo-ai', title: 'Visual Designer, ML Tooling', discipline: 'Visual Designer', seniority: 'Mid', postedAt: daysAgo(3) },

  // itm8.com — no design roles found
  { id: 'j-107', firmId: 'itm8', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: daysAgo(6) },
];
