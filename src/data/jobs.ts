import type { Discipline, Seniority } from './taxonomy';

/** ISO date stamped by the jobs-refresher pipeline on each successful run.
 *  Surfaced in the app footer so users can see how fresh the listings are.
 *  Rewritten in-place by the refresh script; do not edit by hand. */
export const JOBS_LAST_UPDATED = '2026-06-19';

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
  // Live-scraped — 2026-06-19 refresh
  // ----------------------------------------------------------------

  // North Kingdom (Stockholm)
  { id: 'north-kingdom-designer', firmId: 'north-kingdom', title: 'Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-19' },

  // Acne (Stockholm)
  { id: 'acne-junior-digital-designer', firmId: 'acne', title: 'Junior Digital Designer', discipline: 'UI Designer', seniority: 'Junior', postedAt: '2026-06-19' },

  // BVD (Stockholm)
  { id: 'bvd-3d-motion-designer', firmId: 'bvd', title: '3D & Motion Designer', discipline: 'CG Generalist', seniority: 'Mid', postedAt: '2026-06-19' },
  { id: 'bvd-motion-designer', firmId: 'bvd', title: 'Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-19' },

  // Kurppa Hosk (Stockholm)
  { id: 'kurppa-hosk-junior-designer', firmId: 'kurppa-hosk', title: 'Junior Designer', discipline: 'Visual Designer', seniority: 'Junior', postedAt: '2026-06-19' },
  { id: 'kurppa-hosk-presentation-designer', firmId: 'kurppa-hosk', title: 'Presentation Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-19' },
  { id: 'kurppa-hosk-senior-digital-designer', firmId: 'kurppa-hosk', title: 'Senior Digital Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-19' },

  // Bakken & Bæck (Oslo)
  { id: 'bakken-baeck-lead-product-designer', firmId: 'bakken-baeck', title: 'Lead Product Designer', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-06-19' },
  { id: 'bakken-baeck-product-designer', firmId: 'bakken-baeck', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-19' },
  { id: 'bakken-baeck-senior-brand-designer', firmId: 'bakken-baeck', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-19' },
  { id: 'bakken-baeck-digital-design-lead', firmId: 'bakken-baeck', title: 'Digital Design Lead', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-06-19' },
  { id: 'bakken-baeck-creative-lead', firmId: 'bakken-baeck', title: 'Creative Lead', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-06-19' },

  // Kontrapunkt (Copenhagen)
  { id: 'kontrapunkt-concept-designer', firmId: 'kontrapunkt', title: 'Concept Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-19' },

  // Pentagram
  { id: 'pentagram-mid-weight-designer', firmId: 'pentagram', title: 'Mid-weight Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-01-26' },
  { id: 'pentagram-senior-graphic-designer', firmId: 'pentagram', title: 'Senior Graphic Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2025-12-23' },

  // Wolff Olins
  { id: 'wolff-olins-creative-director-ny', firmId: 'wolff-olins', title: 'Creative Director (NY)', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-19' },
  { id: 'wolff-olins-design-director-ny', firmId: 'wolff-olins', title: 'Design Director (NY)', discipline: 'Art Director', seniority: 'Lead', postedAt: '2026-06-19' },
  { id: 'wolff-olins-associate-creative-director', firmId: 'wolff-olins', title: 'Associate Creative Director', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-19' },
  { id: 'wolff-olins-senior-designer', firmId: 'wolff-olins', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-19' },

  // DN&CO
  { id: 'dn-co-senior-brand-and-motion-designer', firmId: 'dn-co', title: 'Senior Brand and Motion Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-19' },

  // Moving Brands
  { id: 'moving-brands-designer', firmId: 'moving-brands', title: 'Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-19' },
  { id: 'moving-brands-ux-designer', firmId: 'moving-brands', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-19' },
  { id: 'moving-brands-freelance-motion-designer', firmId: 'moving-brands', title: 'Freelance Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-19' },

  // The Mill
  { id: 'the-mill-compositor-mid', firmId: 'the-mill', title: 'Compositor (Mid)', discipline: 'CG Generalist', seniority: 'Mid', postedAt: '2026-06-19' },
  { id: 'the-mill-motion-designer', firmId: 'the-mill', title: 'Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-19' },

  // MPC
  { id: 'mpc-lead-vfx-concept-artist', firmId: 'mpc', title: 'Lead VFX Concept Artist', discipline: 'Concept Artist', seniority: 'Lead', postedAt: '2026-06-19' },
  { id: 'mpc-nuke-compositor', firmId: 'mpc', title: 'Nuke Compositor', discipline: 'CG Generalist', seniority: 'Mid', postedAt: '2026-06-19' },
  { id: 'mpc-lead-compositor', firmId: 'mpc', title: 'Lead Compositor', discipline: 'CG Generalist', seniority: 'Lead', postedAt: '2026-06-19' },

  // Mutabor (Hamburg)
  { id: 'mutabor-design-director', firmId: 'mutabor', title: 'Design Director', discipline: 'Art Director', seniority: 'Head of', postedAt: '2026-06-19' },
  { id: 'mutabor-art-director-interior-design-retail-design', firmId: 'mutabor', title: 'Art Director Interior Design / Retail Design', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-19' },
  { id: 'mutabor-art-director-design', firmId: 'mutabor', title: 'Art Director Design', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-19' },
  { id: 'mutabor-junior-art-director-digital', firmId: 'mutabor', title: 'Junior Art Director Digital', discipline: 'Art Director', seniority: 'Junior', postedAt: '2026-06-19' },

  // Edenspiekermann (Berlin)
  { id: 'edenspiekermann-design-director', firmId: 'edenspiekermann', title: 'Design Director', discipline: 'Art Director', seniority: 'Head of', postedAt: '2026-06-19' },
  { id: 'edenspiekermann-ux-director', firmId: 'edenspiekermann', title: 'UX Director', discipline: 'UX Designer', seniority: 'Head of', postedAt: '2026-06-19' },
  { id: 'edenspiekermann-senior-ui-ux-designer', firmId: 'edenspiekermann', title: 'Senior UI/UX Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-19' },
  { id: 'edenspiekermann-ui-ux-designer-berlin', firmId: 'edenspiekermann', title: 'UI/UX Designer - Berlin', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-19' },
  { id: 'edenspiekermann-ui-ux-designer-leipzig', firmId: 'edenspiekermann', title: 'UI/UX Designer - Leipzig', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-19' },
  { id: 'edenspiekermann-service-ux-designer-junior-medior', firmId: 'edenspiekermann', title: 'Service / UX Designer (Junior/Medior)', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-06-19' },

  // Random Studio (Amsterdam)
  { id: 'random-studio-ux-lead', firmId: 'random-studio', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-19' },
  { id: 'random-studio-medior-graphic-designer', firmId: 'random-studio', title: 'Medior Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-19' },

  // Mother Design
  { id: 'mother-design-creative-director', firmId: 'mother-design', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-19' },
  { id: 'mother-design-senior-branding-designer', firmId: 'mother-design', title: 'Senior Branding Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-19' },

  // Gretel (New York)
  { id: 'gretel-senior-designer', firmId: 'gretel', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-19' },
  { id: 'gretel-mid-level-designer', firmId: 'gretel', title: 'Mid Level Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-19' },

  // Instrument (Portland)
  { id: 'instrument-creative-director', firmId: 'instrument', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-19' },
  { id: 'instrument-associate-creative-director', firmId: 'instrument', title: 'Associate Creative Director', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-19' },
  { id: 'instrument-associate-design-director-contract', firmId: 'instrument', title: 'Associate Design Director (Contract)', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-19' },
  { id: 'instrument-design-director-freelance', firmId: 'instrument', title: 'Design Director (Freelance)', discipline: 'Art Director', seniority: 'Lead', postedAt: '2026-06-19' },

  // MetaLab (Victoria, Canada)
  { id: 'metalab-executive-design-director', firmId: 'metalab', title: 'Executive Design Director', discipline: 'UI Designer', seniority: 'Head of', postedAt: '2026-06-19' },
  { id: 'metalab-design-lead', firmId: 'metalab', title: 'Design Lead', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-06-19' },
  { id: 'metalab-principal-product-designer', firmId: 'metalab', title: 'Principal Product Designer', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-06-19' },
  { id: 'metalab-brand-director', firmId: 'metalab', title: 'Brand Director', discipline: 'Brand Designer', seniority: 'Head of', postedAt: '2026-06-19' },
  { id: 'metalab-design-director', firmId: 'metalab', title: 'Design Director', discipline: 'UI Designer', seniority: 'Head of', postedAt: '2026-06-19' },
  { id: 'metalab-principal-brand-designer', firmId: 'metalab', title: 'Principal Brand Designer', discipline: 'Brand Designer', seniority: 'Principal', postedAt: '2026-06-19' },
  { id: 'metalab-brand-designer', firmId: 'metalab', title: 'Brand Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-06-19' },

  // Sid Lee
  { id: 'sid-lee-creative-director-ny', firmId: 'sid-lee', title: 'Creative Director, NY', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-19' },
  { id: 'sid-lee-art-director-montreal', firmId: 'sid-lee', title: 'Directeur.trice artistique - Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-19' },
  { id: 'sid-lee-art-director-toronto', firmId: 'sid-lee', title: 'Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-19' },

  // For The People (Sydney)
  { id: 'for-the-people-design-director', firmId: 'for-the-people', title: 'Design Director', discipline: 'Art Director', seniority: 'Head of', postedAt: '2026-06-19' },

  // Method
  { id: 'method-senior-product-designer', firmId: 'method', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-19' },
  { id: 'method-senior-experience-designer', firmId: 'method', title: 'Senior Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-19' },

  // Frontify Creative
  { id: 'frontify-creative-senior-designer', firmId: 'frontify-creative', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-19' },
  { id: 'frontify-creative-senior-product-designer', firmId: 'frontify-creative', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-19' },
  { id: 'frontify-creative-principal-product-designer-group-guidelines-finder', firmId: 'frontify-creative', title: 'Principal Product Designer - Group Guidelines & Finder', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-06-19' },
  { id: 'frontify-creative-principal-product-designer-design-systems', firmId: 'frontify-creative', title: 'Principal Product Designer - Design Systems', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-06-19' },

  // ----------------------------------------------------------------
  // Band C — Engineering / IT consultancies
  // ----------------------------------------------------------------

  // AFRY (Sweden)
  { id: 'afry-stockholm-ux-ui-designer', firmId: 'afry-stockholm', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-19' },

  // Nexer Group (Gothenburg)
  { id: 'nexer-gothenburg-erfaren-service-designer-till-nexer-maverick', firmId: 'nexer-gothenburg', title: 'Erfaren Service Designer till Nexer Maverick', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-19' },

  // Knowit
  { id: 'knowit-stockholm-ux-designer', firmId: 'knowit-stockholm', title: 'UX-designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-19' },
  { id: 'knowit-oslo-senior-ux-designere-til-innovative-og-samfunnsnyttige-losninger', firmId: 'knowit-oslo', title: 'Senior UX-Designere til innovative og samfunnsnyttige losninger', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-19' },
  { id: 'knowit-oslo-senior-tjenestedesigner', firmId: 'knowit-oslo', title: 'Senior Tjenestedesigner', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-19' },
  { id: 'knowit-oslo-ux-og-tjenestedesignere-til-spennende-tverrfaglig-miljo', firmId: 'knowit-oslo', title: 'UX- og tjenestedesignere til spennende tverrfaglig miljø', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-19' },
  { id: 'knowit-oslo-ux-designere-til-barekraftige-og-samfunnsnyttige-prosjekter', firmId: 'knowit-oslo', title: 'UX-designere til bærekraftige og samfunnsnyttige prosjekter', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-19' },

  // Tietoevry
  { id: 'tietoevry-helsinki-junior-ux-designer-tietoevry-create', firmId: 'tietoevry-helsinki', title: 'Junior UX Designer - Tietoevry Create', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-06-19' },
  { id: 'tietoevry-stockholm-ux-ui-designer-tieto-banktech', firmId: 'tietoevry-stockholm', title: 'UX/UI Designer - Tieto Banktech', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-19' },
  { id: 'tietoevry-stockholm-senior-ux-ui-designer-tietoevry-tech-services-sweden', firmId: 'tietoevry-stockholm', title: 'Senior UX/UI Designer - Tietoevry Tech Services Sweden', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-19' },

  // Cognizant
  { id: 'cognizant-london-senior-product-designer', firmId: 'cognizant-london', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-19' },
  { id: 'cognizant-newyork-digital-product-designer', firmId: 'cognizant-newyork', title: 'Digital Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-08' },

  // Infosys WongDoody (London)
  { id: 'infosys-wongdoody-london-ux-director', firmId: 'infosys-wongdoody-london', title: 'UX Director', discipline: 'Art Director', seniority: 'Head of', postedAt: '2025-12-27' },
  { id: 'infosys-wongdoody-london-ux-lead', firmId: 'infosys-wongdoody-london', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-09' },
  { id: 'infosys-wongdoody-london-product-designer', firmId: 'infosys-wongdoody-london', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'infosys-wongdoody-london-senior-ux-designer', firmId: 'infosys-wongdoody-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-19' },

  // ----------------------------------------------------------------
  // Band B — Global enterprise consultancies
  // ----------------------------------------------------------------

  // Accenture Song
  { id: 'accenture-song-london-digital-product-designer', firmId: 'accenture-song-london', title: 'Digital Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-19' },

  // Deloitte Digital
  { id: 'deloitte-digital-stockholm-ux-designer-to-deloitte-digital', firmId: 'deloitte-digital-stockholm', title: 'UX Designer to Deloitte Digital', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-02-20' },
  { id: 'deloitte-digital-london-senior-user-experience-designer', firmId: 'deloitte-digital-london', title: 'Senior User Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-19' },

  // IDEO
  { id: 'ideo-sanfrancisco-senior-visual-communication-designer', firmId: 'ideo-sanfrancisco', title: 'Senior Visual Communication Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-19' },
  { id: 'ideo-sanfrancisco-design-research-lead', firmId: 'ideo-sanfrancisco', title: 'Design Research Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-19' },
  { id: 'ideo-sanfrancisco-organizational-design-lead', firmId: 'ideo-sanfrancisco', title: 'Organizational Design Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-19' },
  { id: 'ideo-london-interaction-design-lead', firmId: 'ideo-london', title: 'Interaction Design Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-19' },
  { id: 'ideo-tokyo-interaction-designer', firmId: 'ideo-tokyo', title: 'Interaction Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-19' },

  // IBM iX (New York)
  { id: 'ibm-ix-newyork-associate-designer-2026', firmId: 'ibm-ix-newyork', title: 'Associate Designer 2026', discipline: 'UI Designer', seniority: 'Junior', postedAt: '2026-01-10' },

  // Designit
  { id: 'designit-copenhagen-lead-brand-designer', firmId: 'designit-copenhagen', title: 'Lead Brand Designer', discipline: 'Brand Designer', seniority: 'Lead', postedAt: '2026-06-19' },
  { id: 'designit-munich-ui-ux-designer', firmId: 'designit-munich', title: 'UI/UX Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-19' },

  // Frog Design
  { id: 'frog-sanfrancisco-senior-service-designer', firmId: 'frog-sanfrancisco', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-19' },
  { id: 'frog-london-midweight-public-sector-service-designer', firmId: 'frog-london', title: 'Midweight Public Sector Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-19' },
  { id: 'frog-london-senior-service-designer-public-sector', firmId: 'frog-london', title: 'Senior Service Designer (Public Sector)', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-19' },
  { id: 'frog-munich-experience-designer', firmId: 'frog-munich', title: 'Experience Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-19' },

  // Publicis Sapient
  { id: 'publicis-sapient-london-senior-ux-designer', firmId: 'publicis-sapient-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-19' },

  // Capgemini Invent (Paris) — frog
  { id: 'capgemini-invent-paris-frog-experience-designer', firmId: 'capgemini-invent-paris', title: 'frog - Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-19' },
  { id: 'capgemini-invent-paris-frog-senior-ux-designer', firmId: 'capgemini-invent-paris', title: 'frog - Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-19' },
  { id: 'capgemini-invent-paris-frog-ui-designer', firmId: 'capgemini-invent-paris', title: 'frog - UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-19' },

  // Sopra Steria (Paris)
  { id: 'sopra-steria-paris-ux-ui-designer-experimente-e', firmId: 'sopra-steria-paris', title: 'UX/UI Designer expérimenté(e)', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-19' },
  { id: 'sopra-steria-paris-ux-ui-designer-digiboost', firmId: 'sopra-steria-paris', title: 'UX/UI Designer Digiboost', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-19' },

  // ----------------------------------------------------------------
  // Cinode Nordic IT roster
  // ----------------------------------------------------------------

  // Consid
  { id: 'consid-ux-designer-sodertalje', firmId: 'consid', title: 'UX-designer [Södertälje]', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-19' },

  // HiQ
  { id: 'hiq-ux-designer', firmId: 'hiq', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-19' },
  { id: 'hiq-ux-designer-malmo', firmId: 'hiq', title: 'UX-Designer | Malmö', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-19' },

  // Silo AI
  { id: 'silo-ai-ux-ui-designer-ai-products', firmId: 'silo-ai', title: 'UX/UI Designer (AI Products)', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-19' },

  // Twoday
  { id: 'twoday-senior-ux-designer', firmId: 'twoday', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-01-11' },

  // Telia
  { id: 'telia-ux-ui-designer', firmId: 'telia', title: 'UX/UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-19' },

  // Knightec
  { id: 'knightec-senior-service-designer', firmId: 'knightec', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-19' },
  { id: 'knightec-senior-interaktionsdesigner', firmId: 'knightec', title: 'Senior Interaktionsdesigner', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-04-08' },
  { id: 'knightec-ux-ui-designer', firmId: 'knightec', title: 'UX/UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-19' },
  { id: 'knightec-service-designer', firmId: 'knightec', title: 'Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-19' },

  // Fujitsu (Tokyo)
  { id: 'fujitsu-tokyo-visual-designer', firmId: 'fujitsu-tokyo', title: 'Visual Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-19' },
  { id: 'fujitsu-tokyo-product-designer', firmId: 'fujitsu-tokyo', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-19' },

  // Prevas
  { id: 'prevas-ux-designer', firmId: 'prevas', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-19' },

  // H&M
  { id: 'hm-digital-experience-designer-ux', firmId: 'hm', title: 'Digital Experience Designer (UX)', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-19' },
  { id: 'hm-product-designer-womenswear-light-woven', firmId: 'hm', title: 'Product Designer - H&M Womenswear Light Woven', discipline: 'Industrial Designer', seniority: 'Mid', postedAt: '2026-06-16' },

  // TechSeed
  { id: 'techseed-ux-designer-pa-techseed', firmId: 'techseed', title: 'UX Designer på TechSeed', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-19' },
  { id: 'techseed-head-of-design-pa-techseed', firmId: 'techseed', title: 'Head of Design på TechSeed', discipline: 'UX Designer', seniority: 'Head of', postedAt: '2026-06-19' },

  // Castra
  { id: 'castra-ux-ui-designer-konsult-till-bankkund', firmId: 'castra', title: 'UX/UI Designer - Konsult till bankkund', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-19' },
  { id: 'castra-erfaren-ux-designer', firmId: 'castra', title: 'Erfaren UX-designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-19' },

  // Softhouse
  { id: 'softhouse-ux-ui-designer-till-softhouse-sm-land', firmId: 'softhouse', title: 'UX/UI-designer till Softhouse Småland', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2024-11-25' },

  // ----------------------------------------------------------------
  // Kept from previous refresh — careers pages unreachable on 2026-06-19
  // ----------------------------------------------------------------

  // snask.com — no careers page found
  { id: 'j-4', firmId: 'snask', title: 'Lead Brand Designer', discipline: 'Brand Designer', seniority: 'Lead', postedAt: daysAgo(3) },

  // kurppa.fi — JS-only site, no listings extractable
  { id: 'j-11', firmId: 'kurppa', title: 'Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: daysAgo(5) },

  // latigre.net — careers page not found
  { id: 'j-32', firmId: 'la-tigre', title: 'Visual Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: daysAgo(4) },
];
