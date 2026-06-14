import type { Discipline, Seniority } from './taxonomy';

/** ISO date stamped by the jobs-refresher pipeline on each successful run.
 *  Surfaced in the app footer so users can see how fresh the listings are.
 *  Rewritten in-place by the refresh script; do not edit by hand. */
export const JOBS_LAST_UPDATED = '2026-06-14';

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
  // Live-scraped — 2026-06-14 refresh
  // ----------------------------------------------------------------

  // Goodbye Kansas (Stockholm / London) — career.goodbyekansas.com confirmed
  { id: 'goodbye-kansas-realtime-artist-general-application', firmId: 'goodbye-kansas', title: 'Realtime Artist - General Application', discipline: 'CG Generalist', seniority: 'Mid', postedAt: '2026-06-14' },
  { id: 'goodbye-kansas-crowd-fx-artist', firmId: 'goodbye-kansas', title: 'Crowd FX Artist', discipline: 'CG Generalist', seniority: 'Mid', postedAt: '2026-06-14' },

  // DNCO (London) — dnco.com/jobs confirmed
  { id: 'dn-co-senior-brand-designer-maternity-cover', firmId: 'dn-co', title: 'Senior Brand Designer (Maternity Cover)', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-14' },

  // Mutabor (Hamburg) — mutabor.de/de/career confirmed (new lineup vs. 2026-06-09)
  { id: 'mutabor-art-director-f-m-d', firmId: 'mutabor', title: 'Art Director (f/m/d)', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-14' },
  { id: 'mutabor-designer-schwerpunkt-kommunikation-im-raum-f-m-d', firmId: 'mutabor', title: 'Designer – Schwerpunkt Kommunikation im Raum (f/m/d)', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-14' },
  { id: 'mutabor-executive-creative-director-f-m-d-kommunikationsdesign-kommunikation-im-raum', firmId: 'mutabor', title: 'Executive Creative Director (f/m/d) Kommunikationsdesign & Kommunikation im Raum', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-14' },
  { id: 'mutabor-junior-designer-corporate-design-f-m-d', firmId: 'mutabor', title: 'Junior Designer - Corporate Design (f/m/d)', discipline: 'Visual Designer', seniority: 'Junior', postedAt: '2026-06-14' },
  { id: 'mutabor-senior-designer-f-m-d', firmId: 'mutabor', title: 'Senior Designer (f/m/d)', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-14' },
  { id: 'mutabor-senior-designer-sport-lifestyle-f-m-d', firmId: 'mutabor', title: 'Senior Designer Sport Lifestyle (f/m/d)', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-14' },

  // Deloitte Digital (New York) — new lineup vs. 2026-06-09
  { id: 'deloitte-digital-newyork-senior-ux-designer', firmId: 'deloitte-digital-newyork', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-14' },
  { id: 'deloitte-digital-newyork-ui-ux-designer', firmId: 'deloitte-digital-newyork', title: 'UI/UX Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-14' },
  { id: 'deloitte-digital-newyork-deloitte-studios-creative-director-duo-acd', firmId: 'deloitte-digital-newyork', title: 'Deloitte Studios Creative Director Duo (ACD)', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-06-14' },
  { id: 'deloitte-digital-newyork-art-director-social-content', firmId: 'deloitte-digital-newyork', title: 'Art Director – Social Content', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-14' },
  { id: 'deloitte-digital-newyork-lead-ux-product-designer', firmId: 'deloitte-digital-newyork', title: 'Lead UX Product Designer', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-14' },

  // Deloitte Digital (London) — new lineup vs. 2026-06-09
  { id: 'deloitte-digital-london-ux-designer-defence-security-justice', firmId: 'deloitte-digital-london', title: 'UX Designer - Defence Security & Justice', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-14' },
  { id: 'deloitte-digital-london-user-experience-designer', firmId: 'deloitte-digital-london', title: 'User Experience Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-14' },
  { id: 'deloitte-digital-london-experience-designer-service-designer-defence-security', firmId: 'deloitte-digital-london', title: 'Experience Designer / Service Designer, Defence & Security', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-14' },
  { id: 'deloitte-digital-london-creative-designer', firmId: 'deloitte-digital-london', title: 'Creative Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-14' },
  { id: 'deloitte-digital-london-proposition-designer', firmId: 'deloitte-digital-london', title: 'Proposition Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-14' },

  // McKinsey Design (New York)
  { id: 'mckinsey-design-newyork-digital-product-designer', firmId: 'mckinsey-design-newyork', title: 'Digital Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-14' },

  // Designit (London)
  { id: 'designit-london-senior-service-designer', firmId: 'designit-london', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-14' },
  { id: 'designit-london-design-researcher', firmId: 'designit-london', title: 'Design Researcher', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-14' },

  // Designit (Munich) — new roles beyond existing Junior
  { id: 'designit-munich-service-designer', firmId: 'designit-munich', title: 'Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-14' },
  { id: 'designit-munich-senior-service-designer', firmId: 'designit-munich', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-14' },

  // Frog (San Francisco) — new role
  { id: 'frog-sanfrancisco-senior-visual-designer', firmId: 'frog-sanfrancisco', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-14' },

  // Frog (London) — new roles
  { id: 'frog-london-midweight-public-sector-service-designer', firmId: 'frog-london', title: 'Midweight Public Sector Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-14' },
  { id: 'frog-london-brand-designer', firmId: 'frog-london', title: 'Brand Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-06-14' },

  // EY Doberman (Stockholm) — new lineup vs. 2026-06-09
  { id: 'ey-doberman-stockholm-ux-designer', firmId: 'ey-doberman-stockholm', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-14' },
  { id: 'ey-doberman-stockholm-ux-design-lead', firmId: 'ey-doberman-stockholm', title: 'UX Design Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-14' },

  // EY Doberman (New York) — new vs. 2026-06-09
  { id: 'ey-doberman-newyork-ux-designer', firmId: 'ey-doberman-newyork', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-14' },

  // Publicis Sapient (New York)
  { id: 'publicis-sapient-newyork-senior-ux-designer', firmId: 'publicis-sapient-newyork', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-14' },
  { id: 'publicis-sapient-newyork-ux-ui-designer', firmId: 'publicis-sapient-newyork', title: 'UX/UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-14' },

  // Publicis Sapient (London)
  { id: 'publicis-sapient-london-senior-ux-designer', firmId: 'publicis-sapient-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-14' },
  { id: 'publicis-sapient-london-ux-ui-designer-saas', firmId: 'publicis-sapient-london', title: 'UX/UI Designer (SaaS)', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-14' },

  // Capgemini Invent (Paris)
  { id: 'capgemini-invent-paris-ux-designer', firmId: 'capgemini-invent-paris', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-14' },
  { id: 'capgemini-invent-paris-senior-ux-designer', firmId: 'capgemini-invent-paris', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-14' },

  // Sopra Steria (Paris) — new lineup vs. 2026-06-09
  { id: 'sopra-steria-paris-senior-ux-ui-design-consultant', firmId: 'sopra-steria-paris', title: 'Senior UX/UI Design Consultant', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-14' },
  { id: 'sopra-steria-paris-ux-ui-designer-confirm-e', firmId: 'sopra-steria-paris', title: 'UX/UI Designer confirmé(e)', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-14' },
  { id: 'sopra-steria-paris-lead-ux-designer', firmId: 'sopra-steria-paris', title: 'Lead UX Designer', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-14' },

  // IDEO (San Francisco)
  { id: 'ideo-sanfrancisco-interaction-designer-design-for-change', firmId: 'ideo-sanfrancisco', title: 'Interaction Designer - Design for Change', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-14' },
  { id: 'ideo-sanfrancisco-industrial-designer', firmId: 'ideo-sanfrancisco', title: 'Industrial Designer', discipline: 'Industrial Designer', seniority: 'Mid', postedAt: '2026-06-14' },
  { id: 'ideo-sanfrancisco-design-researcher', firmId: 'ideo-sanfrancisco', title: 'Design Researcher', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-14' },

  // IDEO (London)
  { id: 'ideo-london-design-researcher', firmId: 'ideo-london', title: 'Design Researcher', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-14' },
  { id: 'ideo-london-interaction-designer', firmId: 'ideo-london', title: 'Interaction Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-14' },
  { id: 'ideo-london-communication-designer', firmId: 'ideo-london', title: 'Communication Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-14' },

  // IBM iX (New York) — new senior role
  { id: 'ibm-ix-newyork-senior-ux-designer', firmId: 'ibm-ix-newyork', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-14' },

  // Twoday (replacing j-93)
  { id: 'twoday-senior-ux-designer', firmId: 'twoday', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-01-11' },
  { id: 'twoday-ux-ui-service-designer', firmId: 'twoday', title: 'UX / UI / Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2025-02-01' },

  // Nitor (Finland) — replacing j-94
  { id: 'nitor-senior-ux-designer', firmId: 'nitor', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-14' },
  { id: 'nitor-senior-digital-designer', firmId: 'nitor', title: 'Senior Digital Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-14' },

  // Consid (Sweden)
  { id: 'consid-senior-ux-writer-content-designer', firmId: 'consid', title: 'Senior UX-writer / Content Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-14' },
  { id: 'consid-ux-designer', firmId: 'consid', title: 'UX-designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-14' },

  // Vincit (Finland / USA)
  { id: 'vincit-senior-ui-ux-designer', firmId: 'vincit', title: 'Senior UI/UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-14' },

  // Telia (Sweden / Estonia)
  { id: 'telia-service-designer', firmId: 'telia', title: 'Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-14' },
  { id: 'telia-sisudisainer-senior-content-designer', firmId: 'telia', title: 'Sisudisainer (Senior Content Designer)', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-14' },
  { id: 'telia-ux-designer', firmId: 'telia', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-14' },

  // ----------------------------------------------------------------
  // Confirmed still active on 2026-06-14 (kept from previous refresh)
  // ----------------------------------------------------------------

  // BVD (Stockholm)
  { id: 'bvd-we-are-hiring-3d-motion-designer', firmId: 'bvd', title: '3D & Motion Designer', discipline: 'CG Generalist', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'bvd-we-are-hiring-motion-designer', firmId: 'bvd', title: 'Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Kurppa Hosk (Stockholm) — also absorbed Heydays Nov 2024
  { id: 'kurppa-hosk-senior-brand-designer', firmId: 'kurppa-hosk', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'kurppa-hosk-junior-brand-designer', firmId: 'kurppa-hosk', title: 'Junior Brand Designer', discipline: 'Brand Designer', seniority: 'Junior', postedAt: '2026-06-09' },

  // Bakken & Bæck (Oslo) — senior brand role refreshed (41 days)
  { id: 'bakken-baeck-lead-product-designer', firmId: 'bakken-baeck', title: 'Lead Product Designer', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-06-09' },
  { id: 'bakken-baeck-product-designer', firmId: 'bakken-baeck', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'bakken-baeck-senior-brand-designer', firmId: 'bakken-baeck', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-14' },

  // Edenspiekermann (Berlin/Leipzig) — 4 of 8 roles still live
  { id: 'edenspiekermann-design-director-all-genders', firmId: 'edenspiekermann', title: 'Design Director (all genders)', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-09' },
  { id: 'edenspiekermann-senior-ui-ux-designer-m-f-x', firmId: 'edenspiekermann', title: 'Senior UI/UX Designer (m/f/x)', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'edenspiekermann-ui-ux-designer-m-f-x-berlin', firmId: 'edenspiekermann', title: 'UI/UX Designer (m/f/x) - Berlin', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'edenspiekermann-ui-ux-designer-m-f-x-leipzig', firmId: 'edenspiekermann', title: 'UI/UX Designer (m/f/x) - Leipzig', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Random Studio (Amsterdam)
  { id: 'random-studio-medior-graphic-designer', firmId: 'random-studio', title: 'Medior Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Collins (New York)
  { id: 'collins-senior-designer-ny-sf', firmId: 'collins', title: 'Senior Designer / NY + SF', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-09' },

  // Mother Design (London)
  { id: 'mother-design-senior-branding-designer-london', firmId: 'mother-design', title: 'Senior Branding Designer - London', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-09' },

  // Gretel (New York)
  { id: 'gretel-senior-designer-231110', firmId: 'gretel', title: 'Senior Designer (231110)', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'gretel-mid-level-designer-230830', firmId: 'gretel', title: 'Mid Level Designer (230830)', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Sid Lee (Montreal) — 3 of 10 roles still live; creative-director-ny seniority updated
  { id: 'sid-lee-directeur-trice-artistique-art-director-montreal', firmId: 'sid-lee', title: 'Directeur.trice Artistique - Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'sid-lee-designer-ui-ui-designer', firmId: 'sid-lee', title: 'Designer UI - UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'sid-lee-creative-director-ny', firmId: 'sid-lee', title: 'Creative Director, NY', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-09' },

  // For The People (Sydney) — discipline + seniority updated
  { id: 'for-the-people-design-director', firmId: 'for-the-people', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-09' },

  // AFRY (Stockholm)
  { id: 'afry-stockholm-ux-ui-designer', firmId: 'afry-stockholm', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Nexer Group (Gothenburg)
  { id: 'nexer-gothenburg-erfaren-service-designer-till-nexer-maverick', firmId: 'nexer-gothenburg', title: 'Erfaren Service Designer till Nexer Maverick', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-04-07' },

  // Knowit (Oslo) — kept; page rendered dynamically, listings could not be confirmed absent
  { id: 'knowit-oslo-senior-ux-designere-til-innovative-og-samfunnsnyttige-losninger', firmId: 'knowit-oslo', title: 'Senior UX-Designere til innovative og samfunnsnyttige losninger', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'knowit-oslo-engasjerte-ux-designere-til-givende-og-samfunnsnyttige-innovasjonsprosjekter', firmId: 'knowit-oslo', title: 'Engasjerte UX-designere til givende og samfunnsnyttige innovasjonsprosjekter', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Tietoevry (Helsinki)
  { id: 'tietoevry-helsinki-junior-ux-designer-tietoevry-create-m-f-d', firmId: 'tietoevry-helsinki', title: 'Junior UX Designer - Tietoevry Create (m/f/d)', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-06-09' },

  // Tietoevry (Stockholm) — postedAt refreshed (100+ days newer)
  { id: 'tietoevry-stockholm-ux-ui-designer-tieto-banktech-m-f-d', firmId: 'tietoevry-stockholm', title: 'UX/UI Designer - Tieto Banktech (m/f/d)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-14' },

  // Cognizant (London)
  { id: 'cognizant-london-senior-product-designer', firmId: 'cognizant-london', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-09' },

  // Infosys WongDoody (London) — 2 of 4 roles still live; CD seniority updated
  { id: 'infosys-wongdoody-london-ux-lead', firmId: 'infosys-wongdoody-london', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-09' },
  { id: 'infosys-wongdoody-london-creative-director-visual-design', firmId: 'infosys-wongdoody-london', title: 'Creative Director - Visual Design', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-02-23' },

  // Accenture Song (Dublin)
  { id: 'accenture-song-dublin-design-system-specialist-ux-ui', firmId: 'accenture-song-dublin', title: 'Design System Specialist - UX/UI', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Deloitte Digital (Stockholm)
  { id: 'deloitte-digital-stockholm-ux-designer-to-deloitte-digital', firmId: 'deloitte-digital-stockholm', title: 'UX Designer to Deloitte Digital', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-02-20' },

  // IDEO (Tokyo) — D4V-embedded role; office restructured 2023–24
  { id: 'ideo-tokyo-interaction-designer', firmId: 'ideo-tokyo', title: 'Interaction Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Designit (Munich) — junior role still active
  { id: 'designit-munich-junior-ui-ux-designer', firmId: 'designit-munich', title: 'Junior UI/UX Designer', discipline: 'UI Designer', seniority: 'Junior', postedAt: '2026-06-09' },

  // Frog (San Francisco) — 2 existing roles still active
  { id: 'frog-sanfrancisco-senior-service-designer', firmId: 'frog-sanfrancisco', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'frog-sanfrancisco-sr-design-technologist', firmId: 'frog-sanfrancisco', title: 'Sr. Design Technologist', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },

  // Frog (London) — product-design-director removed; CD seniority updated
  { id: 'frog-london-creative-director-brand', firmId: 'frog-london', title: 'Creative Director, Brand', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'frog-london-midweight-product-designer', firmId: 'frog-london', title: 'Midweight Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Frog (Munich)
  { id: 'frog-munich-senior-experience-designer', firmId: 'frog-munich', title: 'Senior Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },

  // IBM iX (New York)
  { id: 'ibm-ix-newyork-associate-designer-2026', firmId: 'ibm-ix-newyork', title: 'Associate Designer 2026', discipline: 'UI Designer', seniority: 'Junior', postedAt: '2026-01-10' },

  // ----------------------------------------------------------------
  // Kept from previous refresh — careers pages unreachable on 2026-06-14
  // ----------------------------------------------------------------

  // snask.com — no careers page found
  { id: 'j-4', firmId: 'snask', title: 'Lead Brand Designer', discipline: 'Brand Designer', seniority: 'Lead', postedAt: '2026-06-06' },

  // thisisbond.com — no careers/jobs page accessible
  { id: 'j-9', firmId: 'bond', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-07' },
  { id: 'j-10', firmId: 'bond', title: 'Brand Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-06-01' },

  // kurppa.fi — JS-only site, no listings extractable
  { id: 'j-11', firmId: 'kurppa', title: 'Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-04' },

  // latigre.net — careers page not found
  { id: 'j-32', firmId: 'la-tigre', title: 'Visual Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-05' },

  // charactersf.com — site not accessible
  { id: 'j-40', firmId: 'character-sf', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-05' },

  // ueno.co — 404 on all careers paths
  { id: 'j-45', firmId: 'ueno', title: 'Senior UI Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-03' },
];
