import type { Discipline, Seniority } from './taxonomy';

/** ISO date stamped by the jobs-refresher pipeline on each successful run.
 *  Surfaced in the app footer so users can see how fresh the listings are.
 *  Rewritten in-place by the refresh script; do not edit by hand. */
export const JOBS_LAST_UPDATED = '2026-07-08';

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
  // Live-scraped — 2026-07-08 refresh
  // ----------------------------------------------------------------

  // ACNE Studios (Stockholm) — acnestudios.com/careers
  { id: 'acne-junior-digital-designer', firmId: 'acne', title: 'Junior Digital Designer', discipline: 'UI Designer', seniority: 'Junior', postedAt: '2026-07-08' },

  // Kurppa Hosk (Stockholm) — kurppahosk.com
  { id: 'kurppa-hosk-senior-brand-designer', firmId: 'kurppa-hosk', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-07-08' },

  // Goodbye Kansas (Stockholm) — goodbyekansas.com/careers
  { id: 'goodbye-kansas-realtime-artist-general-application', firmId: 'goodbye-kansas', title: 'Realtime Artist - General Application', discipline: 'CG Generalist', seniority: 'Mid', postedAt: '2026-07-08' },
  { id: 'goodbye-kansas-crowd-fx-artist', firmId: 'goodbye-kansas', title: 'Crowd FX Artist', discipline: 'CG Generalist', seniority: 'Mid', postedAt: '2026-07-08' },

  // Bond Agency (Helsinki) — thisisbond.com/job-application/freelancer
  { id: 'bond-freelancer', firmId: 'bond', title: 'Freelancer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-07-08' },

  // Bakken & Baeck (Oslo) — bakkenbaeck.com/join
  { id: 'bakken-baeck-lead-product-designer', firmId: 'bakken-baeck', title: 'Lead Product Designer', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-07-08' },
  { id: 'bakken-baeck-product-designer', firmId: 'bakken-baeck', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'bakken-baeck-senior-brand-designer', firmId: 'bakken-baeck', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-04' },
  { id: 'bakken-baeck-freelance-product-designers', firmId: 'bakken-baeck', title: 'Freelance — Product Designers', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-07-08' },
  { id: 'bakken-baeck-freelance-senior-art-director', firmId: 'bakken-baeck', title: 'Freelance — Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-07-08' },
  { id: 'bakken-baeck-freelance-senior-digital-designer', firmId: 'bakken-baeck', title: 'Freelance — Senior Digital Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-07-08' },
  { id: 'bakken-baeck-freelance-senior-motion-designer', firmId: 'bakken-baeck', title: 'Freelance — Senior Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-07-08' },

  // Kontrapunkt (Copenhagen) — kontrapunkt.com/career
  { id: 'kontrapunkt-concept-designer', firmId: 'kontrapunkt', title: 'Concept Designer', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-07-08' },
  { id: 'kontrapunkt-motion-designer', firmId: 'kontrapunkt', title: 'Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-07-08' },

  // Pentagram (London) — pentagram.com/careers
  { id: 'pentagram-designer', firmId: 'pentagram', title: 'Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-03-09' },

  // Wolff Olins (London) — wolffolins.com/jobs
  { id: 'wolff-olins-design-director', firmId: 'wolff-olins', title: 'Design Director', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-07-08' },

  // DN&Co (London) — dnco.com/jobs
  { id: 'dn-co-senior-brand-designer-maternity-cover', firmId: 'dn-co', title: 'Senior Brand Designer (Maternity Cover)', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-07-08' },

  // MPC (London) — mpcvfx.com/jobs via SmartRecruiters
  { id: 'mpc-concept-art', firmId: 'mpc', title: 'Concept Art', discipline: 'Concept Artist', seniority: 'Mid', postedAt: '2026-07-08' },
  { id: 'mpc-lead-vfx-concept-artist', firmId: 'mpc', title: 'Lead VFX Concept Artist', discipline: 'Concept Artist', seniority: 'Lead', postedAt: '2026-07-08' },

  // Mutabor (Hamburg) — mutabor.jobs.personio.de
  { id: 'mutabor-senior-art-director-senior-copywriter-advertising-f-m-d-creative-team', firmId: 'mutabor', title: 'Senior Art Director & Senior Copywriter Advertising (f/m/d) - Creative Team', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-07-08' },
  { id: 'mutabor-senior-brand-designer-schwerpunkt-sport-lifestyle-f-m-d', firmId: 'mutabor', title: 'Senior Brand Designer - Schwerpunkt Sport & Lifestyle (f/m/d)', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-07-08' },
  { id: 'mutabor-senior-designer-corporate-design-spaces-f-m-d', firmId: 'mutabor', title: 'Senior Designer - Corporate Design & Spaces (f/m/d)', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-07-08' },
  { id: 'mutabor-designer-corporate-design-f-m-d', firmId: 'mutabor', title: 'Designer - Corporate Design (f/m/d)', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-07-08' },
  { id: 'mutabor-senior-type-designer-f-m-d', firmId: 'mutabor', title: 'Senior Type Designer (f/m/d)', discipline: 'Type Designer', seniority: 'Senior', postedAt: '2026-07-08' },

  // Edenspiekermann (Berlin) — edenspiekermann.com/jobs
  { id: 'edenspiekermann-design-director-all-genders', firmId: 'edenspiekermann', title: 'Design Director (all genders)', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-07-08' },
  { id: 'edenspiekermann-senior-ui-ux-designer-m-f-x', firmId: 'edenspiekermann', title: 'Senior UI/UX Designer (m/f/x)', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-07-08' },
  { id: 'edenspiekermann-senior-designer-m-f-d', firmId: 'edenspiekermann', title: 'Senior Designer (m/f/d)', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-07-08' },
  { id: 'edenspiekermann-senior-conceptual-visual-designer', firmId: 'edenspiekermann', title: 'Senior Conceptual Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-07-08' },
  { id: 'edenspiekermann-digital-visual-designer', firmId: 'edenspiekermann', title: 'Digital Visual Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-07-08' },

  // Random Studio (Amsterdam) — jobs.random.studio
  { id: 'random-studio-creative-lead', firmId: 'random-studio', title: 'Creative Lead', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-07-08' },
  { id: 'random-studio-ux-lead', firmId: 'random-studio', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-07-08' },
  { id: 'random-studio-medior-graphic-designer', firmId: 'random-studio', title: 'Medior Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-07-08' },

  // Collins (New York) — wearecollins.com/jobs/designer/
  { id: 'collins-senior-designer-ny-sf', firmId: 'collins', title: 'Senior Designer / NY + SF', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-07-08' },

  // Gretel (New York) — gretelny.com (careers page 500; kept from 2026-06-09)
  { id: 'gretel-senior-designer-231110', firmId: 'gretel', title: 'Senior Designer (231110)', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'gretel-mid-level-designer-230830', firmId: 'gretel', title: 'Mid Level Designer (230830)', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Instrument (Portland) — instrument.com/careers
  { id: 'instrument-design-director-product-design', firmId: 'instrument', title: 'Design Director, Product Design', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-07-08' },
  { id: 'instrument-creative-director', firmId: 'instrument', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-07-08' },
  { id: 'instrument-associate-design-director-contract', firmId: 'instrument', title: 'Associate Design Director (Contract)', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-07-08' },

  // MetaLab (Victoria, Canada) — boards.greenhouse.io/metalab
  { id: 'metalab-executive-design-director-brand-product', firmId: 'metalab', title: 'Executive Design Director (Brand & Product)', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-07-08' },
  { id: 'metalab-brand-director', firmId: 'metalab', title: 'Brand Director', discipline: 'Brand Designer', seniority: 'Head of', postedAt: '2026-07-08' },
  { id: 'metalab-design-director', firmId: 'metalab', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-07-08' },
  { id: 'metalab-design-lead', firmId: 'metalab', title: 'Design Lead', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-07-08' },
  { id: 'metalab-ai-native-sr-product-designer', firmId: 'metalab', title: 'AI Native Sr. Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-05-21' },

  // Sid Lee (Montreal, Canada) — sidlee.com/en/careers
  { id: 'sid-lee-designer-graphique-graphic-designer', firmId: 'sid-lee', title: 'Designer Graphique - Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'sid-lee-directeur-trice-artistique-senior-senior-art-director', firmId: 'sid-lee', title: 'Directeur.trice Artistique Senior - Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'sid-lee-directeur-trice-artistique-art-director', firmId: 'sid-lee', title: 'Directeur.trice artistique - Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2025-08-07' },
  { id: 'sid-lee-art-director', firmId: 'sid-lee', title: 'Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2025-08-08' },
  { id: 'sid-lee-senior-art-director-mat-leave-contract-1-year', firmId: 'sid-lee', title: 'Senior Art Director (Mat Leave Contract, 1 year)', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-07-08' },
  { id: 'sid-lee-creative-director-ny', firmId: 'sid-lee', title: 'Creative Director, NY', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-07-08' },

  // Frontify Studio (Zurich) — jobs.lever.co/frontify
  { id: 'frontify-creative-senior-designer', firmId: 'frontify-creative', title: 'Senior Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-07-08' },
  { id: 'frontify-creative-principal-product-designer-group-guidelines-finder', firmId: 'frontify-creative', title: 'Principal Product Designer - Group Guidelines & Finder', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-07-08' },
  { id: 'frontify-creative-principal-product-designer-design-systems', firmId: 'frontify-creative', title: 'Principal Product Designer - Design Systems', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-05-01' },

  // AFRY (Gothenburg) — afry.com/en/join-us/available-jobs
  { id: 'afry-gothenburg-material-artist', firmId: 'afry-gothenburg', title: 'Material Artist', discipline: '3D Artist', seniority: 'Mid', postedAt: '2026-07-08' },

  // Nexer Group (Gothenburg) — nexergroup.com/career
  { id: 'nexer-gothenburg-senior-ux-ui-designer-med-ad-profil-till-maverick', firmId: 'nexer-gothenburg', title: 'Senior UX/UI Designer med AD-profil till Maverick', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-29' },

  // Knowit (Stockholm) — knowit.se
  { id: 'knowit-stockholm-ux-designer', firmId: 'knowit-stockholm', title: 'UX-designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-08' },
  { id: 'knowit-stockholm-ux-lead-till-nordens-st-rsta-digitala-byr', firmId: 'knowit-stockholm', title: 'UX Lead till Nordens största digitala byrå', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-07-08' },

  // Knowit (Oslo) — knowit.no
  { id: 'knowit-oslo-senior-ux-designere-til-innovative-og-samfunnsnyttige-losninger', firmId: 'knowit-oslo', title: 'Senior UX-Designere til innovative og samfunnsnyttige losninger', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-08' },
  { id: 'knowit-oslo-engasjerte-ux-designere-til-givende-og-samfunnsnyttige-innovasjonsprosjekter', firmId: 'knowit-oslo', title: 'Engasjerte UX-designere til givende og samfunnsnyttige innovasjonsprosjekter', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-08' },
  { id: 'knowit-oslo-ux-designere-til-b-rekraftige-og-samfunnsnyttige-prosjekter', firmId: 'knowit-oslo', title: 'UX-designere til baerekraftige og samfunnsnyttige prosjekter', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-08' },

  // Tietoevry (Stockholm) — careers.tieto.com
  { id: 'tietoevry-stockholm-ux-ui-designer-tieto-banktech-m-f-d', firmId: 'tietoevry-stockholm', title: 'UX/UI Designer - Tieto Banktech (m/f/d)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-08' },

  // TCS Interactive (London) — tcs.com/careers
  { id: 'tcs-interactive-london-digital-designer', firmId: 'tcs-interactive-london', title: 'Digital Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-07-08' },
  { id: 'tcs-interactive-london-senior-service-designer', firmId: 'tcs-interactive-london', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-08' },
  { id: 'tcs-interactive-london-creative-design-manager', firmId: 'tcs-interactive-london', title: 'Creative Design Manager', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-07-08' },

  // Infosys WongDoody (London) — boards.greenhouse.io/wongdoody
  { id: 'infosys-wongdoody-london-ux-lead', firmId: 'infosys-wongdoody-london', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-09' },
  { id: 'infosys-wongdoody-london-ux-director', firmId: 'infosys-wongdoody-london', title: 'UX Director', discipline: 'UX Designer', seniority: 'Head of', postedAt: '2026-07-08' },

  // Accenture Song (London) — accenture.com/gb-en/careers
  { id: 'accenture-song-london-brand-campaign-junior-product-designer', firmId: 'accenture-song-london', title: 'Brand Campaign Junior Product Designer', discipline: 'UI Designer', seniority: 'Junior', postedAt: '2026-07-08' },
  { id: 'accenture-song-london-brand-campaign-midweight-product-designer', firmId: 'accenture-song-london', title: 'Brand Campaign Midweight Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-07-08' },

  // Deloitte Digital (New York) — jobs2.deloitte.com
  { id: 'deloitte-digital-newyork-senior-ux-designer-nyc', firmId: 'deloitte-digital-newyork', title: 'Senior UX Designer NYC', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-08' },

  // Deloitte Digital (London) — jobs2.deloitte.com/uk
  { id: 'deloitte-digital-london-deloitte-digital-ux-designer-consultant-london', firmId: 'deloitte-digital-london', title: 'Deloitte Digital UX Designer - Consultant, London', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-08' },
  { id: 'deloitte-digital-london-experience-designer-service-designer-defence-and-security-london', firmId: 'deloitte-digital-london', title: 'Experience Designer / Service Designer, Defence and Security, London', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-08' },

  // Deloitte Digital (Stockholm)
  { id: 'deloitte-digital-stockholm-ux-designer-to-deloitte-digital', firmId: 'deloitte-digital-stockholm', title: 'UX Designer to Deloitte Digital', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-02-20' },

  // IDEO (San Francisco) — job-boards.greenhouse.io/ideo
  { id: 'ideo-sanfrancisco-industrial-designer', firmId: 'ideo-sanfrancisco', title: 'Industrial Designer', discipline: 'Industrial Designer', seniority: 'Senior', postedAt: '2026-07-08' },
  { id: 'ideo-sanfrancisco-senior-design-lead', firmId: 'ideo-sanfrancisco', title: 'Senior Design Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-07-08' },

  // IDEO (Tokyo) — ideo.com/jobs
  { id: 'ideo-tokyo-interaction-designer', firmId: 'ideo-tokyo', title: 'Interaction Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // McKinsey Design (New York) — mckinsey.com/careers
  { id: 'mckinsey-design-newyork-digital-designer-ux-ui', firmId: 'mckinsey-design-newyork', title: 'Digital Designer (UX/UI)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-08' },

  // McKinsey Design (Stockholm) — mckinsey.com/careers
  { id: 'mckinsey-design-stockholm-digital-product-designer', firmId: 'mckinsey-design-stockholm', title: 'Digital Product Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-08' },

  // Frog Design (San Francisco) — frog.co/careers
  { id: 'frog-sanfrancisco-senior-visual-designer', firmId: 'frog-sanfrancisco', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-07-08' },

  // Frog Design (London) — frog.co/careers
  { id: 'frog-london-creative-director-brand', firmId: 'frog-london', title: 'Creative Director, Brand', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-09' },

  // IBM iX (New York) — glassdoor / careers.ibm.com
  { id: 'ibm-ix-newyork-senior-ux-designer-ibm-ix', firmId: 'ibm-ix-newyork', title: 'Senior UX Designer, IBM iX', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-08' },

  // Publicis Sapient (London) — careers.publicissapient.com
  { id: 'publicis-sapient-london-senior-ux-designer', firmId: 'publicis-sapient-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-08' },

  // EY Doberman (Stockholm) — careers.ey.com
  { id: 'ey-doberman-stockholm-creative-designer', firmId: 'ey-doberman-stockholm', title: 'Creative Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-07-08' },

  // Sopra Steria (Paris) — careers.soprasteria.fr
  { id: 'sopra-steria-paris-ux-ui-designer-confirme-e-editeur-de-logiciels-ile-de-france', firmId: 'sopra-steria-paris', title: 'UX/UI Designer confirme/e - Editeur de logiciels - Ile-de-France', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-08' },
  { id: 'sopra-steria-paris-ux-ui-designer-experimente-e-bl-solutions-expertises-ile-de-france', firmId: 'sopra-steria-paris', title: 'UX/UI Designer experimente/e - BL Solutions & Expertises - Ile-de-France', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-08' },
  { id: 'sopra-steria-paris-designer-direction-artistique', firmId: 'sopra-steria-paris', title: 'Designer - Direction Artistique', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-07-08' },
  { id: 'sopra-steria-paris-lead-ux-ui-designer-aeroline-ile-de-france', firmId: 'sopra-steria-paris', title: 'Lead UX/UI Designer - Aeroline - Ile-de-France', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-07-08' },

  // HiQ (Stockholm) — career.hiq.se
  { id: 'hiq-ux-designer', firmId: 'hiq', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-08' },
  { id: 'hiq-ui-designer', firmId: 'hiq', title: 'UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-07-08' },

  // Vincit (Tampere / US) — vincit.com/careers
  { id: 'vincit-senior-ui-ux-designer', firmId: 'vincit', title: 'Senior UI/UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-08' },

  // twoday (Oslo) — twoday.com/careers
  { id: 'twoday-senior-ux-designer', firmId: 'twoday', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-01-11' },

  // Telia (Stockholm / Tallinn / Vilnius) — teliacompany.com/en/careers
  { id: 'telia-head-of-digital-experience', firmId: 'telia', title: 'Head of Digital Experience', discipline: 'UX Designer', seniority: 'Head of', postedAt: '2026-07-03' },
  { id: 'telia-senior-ux-designer', firmId: 'telia', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2025-08-15' },
  { id: 'telia-ux-ui-designer', firmId: 'telia', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-08' },

  // Knightec (Stockholm / Gothenburg) — career.knightecgroup.com
  { id: 'knightec-senior-interaktionsdesigner', firmId: 'knightec', title: 'Senior Interaktionsdesigner', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-07-08' },
  { id: 'knightec-ux-ui-designer', firmId: 'knightec', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-08' },
  { id: 'knightec-service-designer', firmId: 'knightec', title: 'Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-08' },

  // H&M (Stockholm) — weekday.works / H&M careers
  { id: 'hm-digital-experience-designer-ux', firmId: 'hm', title: 'Digital Experience Designer (UX)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-07-08' },

  // ----------------------------------------------------------------
  // Kept from previous refresh — careers pages unreachable on 2026-07-08
  // ----------------------------------------------------------------

  // snask.com — no careers page found
  { id: 'j-4', firmId: 'snask', title: 'Lead Brand Designer', discipline: 'Brand Designer', seniority: 'Lead', postedAt: '2026-06-06' },

  // kurppa.fi — JS-only site, no listings extractable
  { id: 'j-11', firmId: 'kurppa', title: 'Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-04' },

  // latigre.net — careers page not accessible
  { id: 'j-32', firmId: 'la-tigre', title: 'Visual Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-05' },

  // charactersf.com — site not accessible (500)
  { id: 'j-40', firmId: 'character-sf', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-05' },

  // forthepeople.agency — 404 on all careers paths
  { id: 'for-the-people-design-director', firmId: 'for-the-people', title: 'Design Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-09' },

  // motherdesign.com — careers page 404
  { id: 'mother-design-creative-director', firmId: 'mother-design', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'mother-design-senior-branding-designer-london', firmId: 'mother-design', title: 'Senior Branding Designer - London', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-09' },

  // gretelny.com — careers page 500 on all paths
  { id: 'gretel-senior-designer-231110', firmId: 'gretel', title: 'Senior Designer (231110)', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'gretel-mid-level-designer-230830', firmId: 'gretel', title: 'Mid Level Designer (230830)', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // doberman.co — site not accessible (403); no EY Doberman NY openings found via search
  { id: 'j-85', firmId: 'ey-doberman-newyork', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-05' },
];
