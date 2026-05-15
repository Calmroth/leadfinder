import type { Discipline, Seniority } from './taxonomy';

/** ISO date stamped by the jobs-refresher pipeline on each successful run.
 *  Surfaced in the app footer so users can see how fresh the listings are.
 *  Rewritten in-place by the refresh script; do not edit by hand. */
export const JOBS_LAST_UPDATED = '2026-05-15';

export type Job = {
  id: string;
  firmId: string;
  title: string;
  discipline: Discipline;
  seniority: Seniority;
  postedAt: string; // ISO date
  agentFound?: boolean; // surfaced by a background agent this session
};

export const today = new Date();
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
  // === KEPT FROM PREVIOUS RUN — careers page unreachable ===
  // kurppa.fi: domain did not resolve to a distinct studio
  { id: 'j-11', firmId: 'kurppa', title: 'Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-05-10' },
  // e-types.com: returned 403 on all fetch attempts
  { id: 'j-15', firmId: 'e-types', title: 'Type Designer', discipline: 'Type Designer', seniority: 'Senior', postedAt: '2026-05-12' },
  // hort.org.uk: returned 403 on all fetch attempts
  { id: 'j-29', firmId: 'hort', title: 'Junior Visual Designer', discipline: 'Visual Designer', seniority: 'Junior', postedAt: '2026-05-09' },
  // latigre.net: returned 403 on all fetch attempts
  { id: 'j-32', firmId: 'la-tigre', title: 'Visual Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-11' },
  // afry.com: returned 403 on all fetch attempts
  { id: 'j-47', firmId: 'afry-stockholm', title: 'Senior Industrial Designer', discipline: 'Industrial Designer', seniority: 'Senior', postedAt: '2026-05-13' },
  { id: 'j-48', firmId: 'afry-stockholm', title: 'UX Designer, Industry Digital', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-14' },
  { id: 'j-49', firmId: 'afry-gothenburg', title: 'Senior 3D Visualisation Artist', discipline: '3D Artist', seniority: 'Senior', postedAt: '2026-05-11' },
  // tcs.com: returned 403; no TCS Interactive London design listings found via search
  { id: 'j-61', firmId: 'tcs-interactive-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-10' },
  // AMD/Silo AI careers portal is JS-rendered; no design roles extractable
  { id: 'j-106', firmId: 'silo-ai', title: 'Visual Designer, ML Tooling', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-12' },

  // === LIVE LISTINGS — refreshed 2026-05-15 ===

  // Stockholm
  { id: 'acne-junior-digital-designer', firmId: 'acne', title: 'Junior Digital Designer', discipline: 'Visual Designer', seniority: 'Junior', postedAt: '2026-05-15' },
  { id: 'bvd-3d-motion-designer', firmId: 'bvd', title: '3D & Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-05-15' },
  { id: 'bvd-motion-designer', firmId: 'bvd', title: 'Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-05-15' },
  { id: 'kurppa-hosk-packaging-industrial-designer', firmId: 'kurppa-hosk', title: 'Packaging/Industrial Designer', discipline: 'Industrial Designer', seniority: 'Mid', postedAt: '2025-11-10' },

  // Oslo
  { id: 'bakken-baeck-creative-lead', firmId: 'bakken-baeck', title: 'Creative Lead', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-05-15' },
  { id: 'bakken-baeck-digital-design-lead', firmId: 'bakken-baeck', title: 'Digital Design Lead', discipline: 'Art Director', seniority: 'Lead', postedAt: '2026-05-15' },
  { id: 'bakken-baeck-senior-brand-designer', firmId: 'bakken-baeck', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-15' },
  { id: 'bakken-baeck-lead-product-designer', firmId: 'bakken-baeck', title: 'Lead Product Designer', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-05-15' },
  { id: 'bakken-baeck-senior-motion-designer', firmId: 'bakken-baeck', title: 'Senior Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-05-15' },

  // London
  { id: 'pentagram-midweight-designer-brand-systems', firmId: 'pentagram', title: 'Midweight Designer — Brand & Systems', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-01-26' },
  { id: 'wolff-olins-senior-designer', firmId: 'wolff-olins', title: 'Senior Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-15' },
  { id: 'wolff-olins-designer', firmId: 'wolff-olins', title: 'Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-05-15' },
  { id: 'wolff-olins-design-director', firmId: 'wolff-olins', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-15' },
  { id: 'dn-co-senior-brand-motion-designer', firmId: 'dn-co', title: 'Senior Brand and Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-05-15' },
  { id: 'dn-co-design-director', firmId: 'dn-co', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-15' },
  { id: 'moving-brands-senior-designer', firmId: 'moving-brands', title: 'Senior Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-15' },
  { id: 'moving-brands-freelance-motion-designer', firmId: 'moving-brands', title: 'Freelance Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-05-15' },
  { id: 'moving-brands-designer-for-labs', firmId: 'moving-brands', title: 'Designer for Labs', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-15' },
  { id: 'moving-brands-ux-designer', firmId: 'moving-brands', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-15' },

  // Germany
  { id: 'mutabor-creative-director-fmcg', firmId: 'mutabor', title: 'Creative Director – Schwerpunkt FMCG', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-15' },
  { id: 'mutabor-junior-art-director-digital', firmId: 'mutabor', title: 'Junior Art Director Digital', discipline: 'Art Director', seniority: 'Junior', postedAt: '2026-05-15' },
  { id: 'mutabor-art-director-design', firmId: 'mutabor', title: 'Art Director Design', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-05-15' },
  { id: 'mutabor-art-director-interior-retail', firmId: 'mutabor', title: 'Art Director Interior Design / Retail Design', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-05-15' },
  { id: 'edenspiekermann-senior-designer', firmId: 'edenspiekermann', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-15' },
  { id: 'edenspiekermann-senior-ui-ux-designer', firmId: 'edenspiekermann', title: 'Senior UI/UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-15' },
  { id: 'edenspiekermann-senior-brand-visual-designer', firmId: 'edenspiekermann', title: 'Senior Brand / Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-15' },
  { id: 'edenspiekermann-design-director', firmId: 'edenspiekermann', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-15' },

  // Netherlands
  { id: 'random-studio-senior-spatial-designer', firmId: 'random-studio', title: 'Senior Spatial Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-15' },
  { id: 'random-studio-medior-graphic-designer', firmId: 'random-studio', title: 'Medior Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-15' },

  // United States — New York
  { id: 'mother-design-creative-director', firmId: 'mother-design', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-15' },
  { id: 'mother-design-senior-branding-designer', firmId: 'mother-design', title: 'Senior Branding Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-15' },
  { id: 'gretel-mid-level-designer', firmId: 'gretel', title: 'Mid Level Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-15' },
  { id: 'gretel-senior-designer', firmId: 'gretel', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-15' },

  // United States — Portland / San Francisco
  { id: 'instrument-associate-design-director', firmId: 'instrument', title: 'Associate Design Director (Contract)', discipline: 'Art Director', seniority: 'Lead', postedAt: '2026-05-15' },
  { id: 'instrument-designer', firmId: 'instrument', title: 'Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-15' },
  { id: 'instrument-senior-designer-web-brand', firmId: 'instrument', title: 'Senior Designer, Web + Brand (Contract)', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-15' },
  { id: 'instrument-brand-visual-designer-freelance', firmId: 'instrument', title: 'Brand/Visual Designer (Freelance Roster)', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-05-15' },
  { id: 'instrument-design-director-freelance', firmId: 'instrument', title: 'Design Director (Freelance)', discipline: 'Art Director', seniority: 'Head of', postedAt: '2026-05-15' },
  { id: 'character-sf-mid-level-designer', firmId: 'character-sf', title: 'Mid-Level Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-15' },

  // Canada
  { id: 'metalab-brand-designer', firmId: 'metalab', title: 'Brand Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-05-15' },
  { id: 'metalab-principal-brand-designer', firmId: 'metalab', title: 'Principal Brand Designer', discipline: 'Brand Designer', seniority: 'Principal', postedAt: '2026-05-15' },
  { id: 'metalab-design-lead', firmId: 'metalab', title: 'Design Lead', discipline: 'Art Director', seniority: 'Lead', postedAt: '2026-05-15' },
  { id: 'metalab-design-director', firmId: 'metalab', title: 'Design Director', discipline: 'Art Director', seniority: 'Head of', postedAt: '2026-05-15' },
  { id: 'metalab-executive-design-director', firmId: 'metalab', title: 'Executive Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-15' },
  { id: 'metalab-brand-director', firmId: 'metalab', title: 'Brand Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-15' },
  { id: 'metalab-principal-product-designer', firmId: 'metalab', title: 'Principal Product Designer', discipline: 'UX Designer', seniority: 'Principal', postedAt: '2026-05-15' },
  { id: 'metalab-product-designer', firmId: 'metalab', title: 'Product Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-15' },
  { id: 'sid-lee-art-director', firmId: 'sid-lee', title: 'Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-05-15' },
  { id: 'sid-lee-senior-art-director', firmId: 'sid-lee', title: 'Senior Art Director (Mat Leave Contract)', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-05-15' },
  { id: 'sid-lee-ui-designer', firmId: 'sid-lee', title: 'UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-15' },
  { id: 'sid-lee-sr-designer', firmId: 'sid-lee', title: 'Sr. Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-15' },
  { id: 'sid-lee-design-director-global', firmId: 'sid-lee', title: 'Design Director – Global Task Force', discipline: 'Art Director', seniority: 'Head of', postedAt: '2026-05-15' },
  { id: 'sid-lee-creative-director-ny', firmId: 'sid-lee', title: 'Creative Director, NY', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-15' },
  { id: 'sid-lee-creative-team', firmId: 'sid-lee', title: 'Creative Team', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-04-13' },

  // Australia
  { id: 'method-senior-product-designer', firmId: 'method', title: 'Senior Product Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-15' },
  { id: 'for-the-people-design-director', firmId: 'for-the-people', title: 'Design Director', discipline: 'Art Director', seniority: 'Head of', postedAt: '2026-05-15' },

  // Switzerland
  { id: 'frontify-creative-senior-designer', firmId: 'frontify-creative', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-15' },

  // Engineering & IT consultancies (Band C)
  { id: 'nexer-gothenburg-senior-service-designer', firmId: 'nexer-gothenburg', title: 'Erfaren Service Designer till Nexer Maverick', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-15' },
  { id: 'nexer-stockholm-ux-designer', firmId: 'nexer-stockholm', title: 'UX Designer, samhällsviktigt inhouse-uppdrag', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-15' },
  { id: 'knowit-oslo-senior-ux-designer', firmId: 'knowit-oslo', title: 'Senior UX Designer – Innovative Projects', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-15' },
  { id: 'knowit-oslo-ux-designer-innovation', firmId: 'knowit-oslo', title: 'UX Designer – Innovation Projects', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-15' },
  { id: 'knowit-oslo-ux-designer-sustainability', firmId: 'knowit-oslo', title: 'UX Designer – Sustainability Projects', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-15' },
  { id: 'knowit-stockholm-ux-designer', firmId: 'knowit-stockholm', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-15' },
  { id: 'tietoevry-stockholm-ux-ui-designer-banktech', firmId: 'tietoevry-stockholm', title: 'UX/UI Designer – Tieto Banktech', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-15' },
  { id: 'tietoevry-stockholm-senior-ux-ui-designer', firmId: 'tietoevry-stockholm', title: 'Senior UX/UI Designer – Tietoevry Tech Services', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-15' },
  { id: 'visma-oslo-ux-ui-designer', firmId: 'visma-oslo', title: 'UX/UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-15' },
  { id: 'cognizant-newyork-ux-designer', firmId: 'cognizant-newyork', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-15' },
  { id: 'infosys-wongdoody-london-creative-director', firmId: 'infosys-wongdoody-london', title: 'Creative Director – Visual Design', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-02-23' },
  { id: 'infosys-wongdoody-london-ux-director', firmId: 'infosys-wongdoody-london', title: 'UX Director', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-05-15' },
  { id: 'infosys-wongdoody-london-ux-lead', firmId: 'infosys-wongdoody-london', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-05-15' },
  { id: 'infosys-wongdoody-london-service-design-lead', firmId: 'infosys-wongdoody-london', title: 'Service Design Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-05-15' },

  // Global enterprise consultancies (Band B)
  { id: 'accenture-song-london-ux-designer', firmId: 'accenture-song-london', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-15' },
  { id: 'accenture-song-london-droga5-senior-designer', firmId: 'accenture-song-london', title: 'Droga5 Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-15' },
  { id: 'accenture-song-dublin-design-system-specialist', firmId: 'accenture-song-dublin', title: 'Design System Specialist – UX/UI', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-15' },
  { id: 'deloitte-digital-newyork-lead-ux-visual-designer', firmId: 'deloitte-digital-newyork', title: 'Lead UX Visual Designer', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-05-15' },
  { id: 'deloitte-digital-newyork-ui-ux-designer', firmId: 'deloitte-digital-newyork', title: 'UI/UX Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-15' },
  { id: 'deloitte-digital-newyork-lead-ux-designer-ai', firmId: 'deloitte-digital-newyork', title: 'Lead UX Designer – Agentic AI Platform', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-05-15' },
  { id: 'deloitte-digital-london-ux-designer', firmId: 'deloitte-digital-london', title: 'UX Designer, Consultant – Defence & Security', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-15' },
  { id: 'ideo-tokyo-business-designer', firmId: 'ideo-tokyo', title: 'Business Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-15' },
  { id: 'mckinsey-design-newyork-visual-designer', firmId: 'mckinsey-design-newyork', title: 'Visual Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-04-18' },
  { id: 'mckinsey-design-stockholm-senior-designer', firmId: 'mckinsey-design-stockholm', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-04-19' },
  { id: 'frog-sanfrancisco-senior-service-designer', firmId: 'frog-sanfrancisco', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-15' },
  { id: 'frog-london-creative-director-brand', firmId: 'frog-london', title: 'Creative Director, Brand', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-15' },
  { id: 'frog-london-product-design-director', firmId: 'frog-london', title: 'Product Design Director', discipline: 'Art Director', seniority: 'Lead', postedAt: '2026-05-15' },
  { id: 'frog-munich-senior-experience-designer', firmId: 'frog-munich', title: 'Senior Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-15' },
  { id: 'ibm-ix-newyork-senior-ux-designer', firmId: 'ibm-ix-newyork', title: 'Senior UX Designer – IBM iX', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-15' },
  { id: 'ibm-ix-newyork-associate-designer-2026', firmId: 'ibm-ix-newyork', title: 'Associate Designer 2026', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-05-15' },
  { id: 'publicis-sapient-london-senior-ux-designer', firmId: 'publicis-sapient-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-15' },
  { id: 'publicis-sapient-london-experience-lead-visual', firmId: 'publicis-sapient-london', title: 'Experience Lead – Visual Design', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-05-15' },
  { id: 'sopra-steria-paris-ux-ui-designer-senior', firmId: 'sopra-steria-paris', title: 'UX/UI Designer expérimenté(e)', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-05-15' },
  { id: 'sopra-steria-paris-ux-ui-designer-mid', firmId: 'sopra-steria-paris', title: 'UX/UI Designer confirmé(e)', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-15' },

  // Cinode customer roster
  { id: 'consid-senior-ux-writer-content-designer', firmId: 'consid', title: 'Senior UX-writer / Content Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-15' },
  { id: 'telia-service-designer', firmId: 'telia', title: 'Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-03-15' },
  { id: 'prevas-ux-designer', firmId: 'prevas', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-15' },
  { id: 'hm-junior-womenswear-designer', firmId: 'hm', title: 'Junior Womenswear Designer (Temporary)', discipline: 'Visual Designer', seniority: 'Junior', postedAt: '2026-05-15' },
];
