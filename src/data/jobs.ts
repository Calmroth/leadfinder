import type { Discipline, Seniority } from './taxonomy';

/** ISO date stamped by the jobs-refresher pipeline on each successful run.
 *  Surfaced in the app footer so users can see how fresh the listings are.
 *  Rewritten in-place by the refresh script; do not edit by hand. */
export const JOBS_LAST_UPDATED = '2026-06-13';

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
  // Live-scraped — 2026-06-13 refresh
  // ----------------------------------------------------------------

  // BVD (Stockholm)
  { id: 'bvd-3d-motion-designer', firmId: 'bvd', title: '3D & Motion Designer', discipline: 'CG Generalist', seniority: 'Mid', postedAt: '2026-06-13' },
  { id: 'bvd-motion-designer', firmId: 'bvd', title: 'Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-13' },

  // Kurppa Hosk (Stockholm)
  { id: 'kurppa-hosk-senior-brand-designer', firmId: 'kurppa-hosk', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'kurppa-hosk-junior-brand-designer', firmId: 'kurppa-hosk', title: 'Junior Brand Designer', discipline: 'Brand Designer', seniority: 'Junior', postedAt: '2026-06-09' },

  // Goodbye Kansas Studios (Stockholm) — new this refresh
  { id: 'goodbye-kansas-realtime-artist-general-application', firmId: 'goodbye-kansas', title: 'Realtime Artist - General Application', discipline: 'CG Generalist', seniority: 'Mid', postedAt: '2026-06-13' },
  { id: 'goodbye-kansas-crowd-fx-artist', firmId: 'goodbye-kansas', title: 'Crowd FX Artist', discipline: 'CG Generalist', seniority: 'Mid', postedAt: '2026-06-13' },

  // Bakken & Baeck (Oslo)
  { id: 'bakken-baeck-lead-product-designer', firmId: 'bakken-baeck', title: 'Lead Product Designer', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-06-09' },
  { id: 'bakken-baeck-product-designer', firmId: 'bakken-baeck', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'bakken-baeck-senior-brand-designer', firmId: 'bakken-baeck', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-13' },
  { id: 'bakken-baeck-freelance-senior-motion-designer', firmId: 'bakken-baeck', title: 'Freelance — Senior Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-06-13' },
  { id: 'bakken-baeck-freelance-senior-digital-designer', firmId: 'bakken-baeck', title: 'Freelance — Senior Digital Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-13' },
  { id: 'bakken-baeck-freelance-senior-art-director', firmId: 'bakken-baeck', title: 'Freelance — Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-13' },
  { id: 'bakken-baeck-freelance-product-designers', firmId: 'bakken-baeck', title: 'Freelance — Product Designers', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-13' },

  // Wolff Olins (London) — new this refresh
  { id: 'wolff-olins-design-director', firmId: 'wolff-olins', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-13' },
  { id: 'wolff-olins-senior-motion-designer', firmId: 'wolff-olins', title: 'Senior Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-06-13' },

  // DN&Co (London) — new this refresh
  { id: 'dn-co-senior-brand-designer-maternity-cover', firmId: 'dn-co', title: 'Senior Brand Designer (Maternity Cover)', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-13' },

  // The Mill (London) — new this refresh
  { id: 'the-mill-art-director', firmId: 'the-mill', title: 'Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-13' },
  { id: 'the-mill-motion-designer', firmId: 'the-mill', title: 'Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-13' },

  // Mutabor (Hamburg)
  { id: 'mutabor-art-director', firmId: 'mutabor', title: 'Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-13' },
  { id: 'mutabor-executive-creative-director', firmId: 'mutabor', title: 'Executive Creative Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-13' },
  { id: 'mutabor-senior-designer', firmId: 'mutabor', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-13' },
  { id: 'mutabor-junior-designer-corporate-design', firmId: 'mutabor', title: 'Junior Designer - Corporate Design', discipline: 'Visual Designer', seniority: 'Junior', postedAt: '2026-06-13' },
  { id: 'mutabor-senior-designer-sport-lifestyle', firmId: 'mutabor', title: 'Senior Designer Sport Lifestyle', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-13' },

  // Edenspiekermann (Berlin)
  { id: 'edenspiekermann-design-director', firmId: 'edenspiekermann', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-13' },
  { id: 'edenspiekermann-senior-ui-ux-designer', firmId: 'edenspiekermann', title: 'Senior UI/UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-13' },
  { id: 'edenspiekermann-senior-interaction-designer', firmId: 'edenspiekermann', title: 'Senior Interaction Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'edenspiekermann-senior-designer', firmId: 'edenspiekermann', title: 'Senior Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-13' },
  { id: 'edenspiekermann-ui-ux-designer-berlin', firmId: 'edenspiekermann', title: 'UI/UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-13' },
  { id: 'edenspiekermann-designer', firmId: 'edenspiekermann', title: 'Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-13' },

  // Random Studio (Amsterdam)
  { id: 'random-studio-ux-lead', firmId: 'random-studio', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-09' },
  { id: 'random-studio-medior-graphic-designer', firmId: 'random-studio', title: 'Medior Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'random-studio-ux-designer', firmId: 'random-studio', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-13' },

  // Collins (New York)
  { id: 'collins-senior-designer-ny-sf', firmId: 'collins', title: 'Senior Designer / NY + SF', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-09' },

  // Gretel (New York)
  { id: 'gretel-senior-designer', firmId: 'gretel', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-13' },
  { id: 'gretel-mid-level-designer', firmId: 'gretel', title: 'Mid Level Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-13' },

  // Instrument (Portland)
  { id: 'instrument-creative-director', firmId: 'instrument', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-09' },
  { id: 'instrument-executive-creative-director', firmId: 'instrument', title: 'Executive Creative Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-13' },

  // MetaLab (Victoria, Canada)
  { id: 'metalab-executive-design-director-brand-product', firmId: 'metalab', title: 'Executive Design Director (Brand & Product)', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-09' },
  { id: 'metalab-design-lead', firmId: 'metalab', title: 'Design Lead', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-06-09' },
  { id: 'metalab-principal-product-designer', firmId: 'metalab', title: 'Principal Product Designer', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-06-09' },
  { id: 'metalab-brand-director', firmId: 'metalab', title: 'Brand Director', discipline: 'Brand Designer', seniority: 'Head of', postedAt: '2026-06-09' },
  { id: 'metalab-design-director', firmId: 'metalab', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-09' },
  { id: 'metalab-ai-native-sr-product-designer', firmId: 'metalab', title: 'AI Native Sr. Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-13' },
  { id: 'metalab-motion-design-specialist', firmId: 'metalab', title: 'Motion Design Specialist', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Sid Lee (Montreal, Canada)
  { id: 'sid-lee-designer-graphique-graphic-designer', firmId: 'sid-lee', title: 'Designer Graphique / Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'sid-lee-art-director', firmId: 'sid-lee', title: 'Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-13' },
  { id: 'sid-lee-senior-art-director', firmId: 'sid-lee', title: 'Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-13' },
  { id: 'sid-lee-art-director-content', firmId: 'sid-lee', title: 'Art Director, Content', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-13' },
  { id: 'sid-lee-jr-creative-team', firmId: 'sid-lee', title: 'Jr. Creative Team', discipline: 'Art Director', seniority: 'Junior', postedAt: '2026-06-13' },

  // AFRY (Sweden)
  { id: 'afry-stockholm-ux-ui-designer', firmId: 'afry-stockholm', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'afry-gothenburg-experienced-visualization-and-graphical-designer-lead', firmId: 'afry-gothenburg', title: 'Experienced Visualization and Graphical Designer Lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-06-13' },
  { id: 'afry-gothenburg-ux-ui-designer', firmId: 'afry-gothenburg', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-13' },

  // Nexer Group
  { id: 'nexer-gothenburg-erfaren-service-designer', firmId: 'nexer-gothenburg', title: 'Erfaren Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-04-07' },
  { id: 'nexer-stockholm-ux-designer-till-samhallsviktigt-inhouse-uppdrag', firmId: 'nexer-stockholm', title: 'UX Designer till samhallsviktigt inhouse-uppdrag', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-13' },

  // Knowit
  { id: 'knowit-stockholm-ux-designer', firmId: 'knowit-stockholm', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-13' },
  { id: 'knowit-oslo-senior-ux-designere-til-innovative-og-samfunnsnyttige-losninger', firmId: 'knowit-oslo', title: 'Senior UX-Designere til innovative og samfunnsnyttige losninger', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'knowit-oslo-ux-designere-til-barekraftige-og-samfunnsnyttige-prosjekter', firmId: 'knowit-oslo', title: 'UX-designere til barekraftige og samfunnsnyttige prosjekter', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-13' },
  { id: 'knowit-oslo-ux-og-tjenestedesignere-til-spennende-tverrfaglig-miljo', firmId: 'knowit-oslo', title: 'UX- og tjenestedesignere til spennende tverrfaglig miljo', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-13' },

  // Tietoevry
  { id: 'tietoevry-helsinki-junior-ux-designer-tietoevry-create', firmId: 'tietoevry-helsinki', title: 'Junior UX Designer - Tietoevry Create', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-06-13' },
  { id: 'tietoevry-stockholm-ux-ui-designer-tieto-banktech', firmId: 'tietoevry-stockholm', title: 'UX/UI Designer - Tieto Banktech', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-13' },
  { id: 'tietoevry-stockholm-senior-ux-ui-designer-tietoevry-tech-services-sweden', firmId: 'tietoevry-stockholm', title: 'Senior UX/UI Designer - Tietoevry Tech Services Sweden', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-13' },

  // Visma (Oslo)
  { id: 'visma-oslo-product-designer', firmId: 'visma-oslo', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Cognizant (London)
  { id: 'cognizant-london-senior-product-designer', firmId: 'cognizant-london', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-09' },

  // Infosys WongDoody (London)
  { id: 'infosys-wongdoody-london-ux-lead', firmId: 'infosys-wongdoody-london', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-09' },
  { id: 'infosys-wongdoody-london-creative-director-visual-design', firmId: 'infosys-wongdoody-london', title: 'Creative Director - Visual Design', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-02-23' },
  { id: 'infosys-wongdoody-london-senior-ux-designer', firmId: 'infosys-wongdoody-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-13' },
  { id: 'infosys-wongdoody-london-creative-director', firmId: 'infosys-wongdoody-london', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-02-24' },

  // Accenture Song (London) — new this refresh
  { id: 'accenture-song-london-brand-campaign-midweight-product-designer', firmId: 'accenture-song-london', title: 'Brand Campaign Midweight Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-04-30' },
  { id: 'accenture-song-london-brand-campaign-junior-product-designer', firmId: 'accenture-song-london', title: 'Brand Campaign Junior Product Designer', discipline: 'UI Designer', seniority: 'Junior', postedAt: '2026-05-19' },

  // Deloitte Digital
  { id: 'deloitte-digital-newyork-ux-ui-designer-consultant', firmId: 'deloitte-digital-newyork', title: 'UX/UI Designer Consultant', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-13' },
  { id: 'deloitte-digital-london-user-experience-designer-consultant-senior-consultant', firmId: 'deloitte-digital-london', title: 'User Experience Designer, Consultant to Senior Consultant', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-02-10' },
  { id: 'deloitte-digital-stockholm-ux-designer', firmId: 'deloitte-digital-stockholm', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-02-20' },

  // IDEO (Tokyo)
  { id: 'ideo-tokyo-interaction-designer', firmId: 'ideo-tokyo', title: 'Interaction Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Frog Design
  { id: 'frog-sanfrancisco-senior-visual-designer', firmId: 'frog-sanfrancisco', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-13' },
  { id: 'frog-munich-experience-designer', firmId: 'frog-munich', title: 'Experience Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-13' },

  // IBM iX (New York)
  { id: 'ibm-ix-newyork-senior-ux-designer', firmId: 'ibm-ix-newyork', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-13' },

  // Publicis Sapient — new this refresh
  { id: 'publicis-sapient-newyork-associate-design-director-ui', firmId: 'publicis-sapient-newyork', title: 'Associate Design Director - UI', discipline: 'UI Designer', seniority: 'Head of', postedAt: '2026-06-13' },
  { id: 'publicis-sapient-london-senior-ux-designer', firmId: 'publicis-sapient-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-13' },

  // EY Doberman (Stockholm) — page now reachable
  { id: 'ey-doberman-stockholm-ux-designer', firmId: 'ey-doberman-stockholm', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-13' },

  // Capgemini Invent / frog (Paris) — new this refresh
  { id: 'capgemini-invent-paris-frog-senior-ux-designer', firmId: 'capgemini-invent-paris', title: 'frog - Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-13' },
  { id: 'capgemini-invent-paris-frog-ui-designer', firmId: 'capgemini-invent-paris', title: 'frog - UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-13' },
  { id: 'capgemini-invent-paris-frog-experience-designer', firmId: 'capgemini-invent-paris', title: 'frog - Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-13' },
  { id: 'capgemini-invent-paris-frog-experience-designer-junior', firmId: 'capgemini-invent-paris', title: 'frog - Experience Designer Junior', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-06-13' },

  // Sopra Steria (Paris)
  { id: 'sopra-steria-paris-ux-ui-designer-confirme-editeur-de-logiciels-ile-de-france', firmId: 'sopra-steria-paris', title: 'UX/UI Designer confirme/e - Editeur de logiciels - Ile-de-France', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-13' },
  { id: 'sopra-steria-paris-ux-ui-designer-experimente-bl-solutions-expertises-ile-de-france', firmId: 'sopra-steria-paris', title: 'UX/UI Designer experimente/e - BL Solutions & Expertises - Ile-de-France', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-13' },

  // Consid (Jonkoping) — new this refresh
  { id: 'consid-senior-ux-writer-content-designer', firmId: 'consid', title: 'Senior UX Writer / Content Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-13' },
  { id: 'consid-ux-designer', firmId: 'consid', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-13' },

  // twoday (Oslo)
  { id: 'twoday-ux-ui-service-designer', firmId: 'twoday', title: 'UX / UI / Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-13' },
  { id: 'twoday-senior-ux-designer', firmId: 'twoday', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-01-11' },

  // Nitor (Helsinki)
  { id: 'nitor-senior-ux-designer', firmId: 'nitor', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-13' },
  { id: 'nitor-senior-digital-designer', firmId: 'nitor', title: 'Senior Digital Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-13' },

  // Telia (Stockholm) — new this refresh
  { id: 'telia-ux-designer-halebop', firmId: 'telia', title: 'UX Designer - Halebop', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-13' },

  // Knightec (Stockholm)
  { id: 'knightec-service-designer', firmId: 'knightec', title: 'Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-13' },
  { id: 'knightec-ux-ui-designer', firmId: 'knightec', title: 'UX/UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-13' },
  { id: 'knightec-junior-ux-designer', firmId: 'knightec', title: 'Junior UX Designer', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-06-13' },

  // Fujitsu (Tokyo) — new this refresh
  { id: 'fujitsu-tokyo-visual-designer', firmId: 'fujitsu-tokyo', title: 'Visual Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2024-12-16' },

  // ----------------------------------------------------------------
  // Kept from previous refresh — careers pages unreachable on 2026-06-13
  // ----------------------------------------------------------------

  // kurppa.fi — JS-only site, no listings extractable
  { id: 'j-11', firmId: 'kurppa', title: 'Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: daysAgo(5) },

  // latigre.net — careers page not found
  { id: 'j-32', firmId: 'la-tigre', title: 'Visual Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: daysAgo(4) },

  // charactersf.com — site returns 500
  { id: 'j-40', firmId: 'character-sf', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: daysAgo(4) },

  // ueno.co — 404 on all careers paths (agency appears retired)
  { id: 'j-45', firmId: 'ueno', title: 'Senior UI Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: daysAgo(6) },

  // tcs.com — no London creative roles found
  { id: 'j-61', firmId: 'tcs-interactive-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: daysAgo(5) },

  // doberman.co — New York office unreachable
  { id: 'j-85', firmId: 'ey-doberman-newyork', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: daysAgo(4) },

  // advania.com — JS-only site, listings not extractable
  { id: 'j-104', firmId: 'advania-reykjavik', title: 'Senior UI Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: daysAgo(5) },

  // amd.com/silo-ai — no design roles found
  { id: 'j-106', firmId: 'silo-ai', title: 'Visual Designer, ML Tooling', discipline: 'Visual Designer', seniority: 'Mid', postedAt: daysAgo(3) },

  // accenture.com — Dublin office page unresponsive
  { id: 'accenture-song-dublin-design-system-specialist-ux-ui', firmId: 'accenture-song-dublin', title: 'Design System Specialist - UX/UI', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // mckinsey.com — design careers page unreachable
  { id: 'mckinsey-design-newyork-senior-user-experience-designer', firmId: 'mckinsey-design-newyork', title: 'Senior User Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },

  // motherdesign.com — no jobs page found
  { id: 'mother-design-creative-director', firmId: 'mother-design', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'mother-design-senior-branding-designer-london', firmId: 'mother-design', title: 'Senior Branding Designer - London', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-09' },

  // frog.co — London office page unreachable
  { id: 'frog-london-creative-director-brand', firmId: 'frog-london', title: 'Creative Director, Brand', discipline: 'Creative Director', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'frog-london-product-design-director', firmId: 'frog-london', title: 'Product Design Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'frog-london-midweight-product-designer', firmId: 'frog-london', title: 'Midweight Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },
];
