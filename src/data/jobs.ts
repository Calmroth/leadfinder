import type { Discipline, Seniority } from './taxonomy';

/** ISO date stamped by the jobs-refresher pipeline on each successful run.
 *  Surfaced in the app footer so users can see how fresh the listings are.
 *  Rewritten in-place by the refresh script; do not edit by hand. */
export const JOBS_LAST_UPDATED = '2026-06-06';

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

// Suppress unused-variable warnings; helpers are preserved for ad-hoc use.
void daysAgo; void hoursAgo;

export const JOBS: Job[] = [
  // ── Kept: firms whose careers pages were unreachable this run ──────────────
  // Dates frozen from previous run (base: 2026-05-13).
  { id: 'j-4',  firmId: 'snask',        title: 'Lead Brand Designer',   discipline: 'Brand Designer', seniority: 'Lead',   postedAt: '2026-05-10' },
  { id: 'j-11', firmId: 'kurppa',       title: 'Art Director',          discipline: 'Art Director',   seniority: 'Senior', postedAt: '2026-05-08' },
  { id: 'j-29', firmId: 'hort',         title: 'Junior Visual Designer', discipline: 'Visual Designer', seniority: 'Junior', postedAt: '2026-05-07' },
  { id: 'j-40', firmId: 'character-sf', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-09' },
  { id: 'j-44', firmId: 'for-the-people', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-08' },
  { id: 'j-45', firmId: 'ueno',         title: 'Senior UI Designer',    discipline: 'UI Designer',    seniority: 'Senior', postedAt: '2026-05-07' },

  // ── Stockholm ──────────────────────────────────────────────────────────────
  { id: 'bvd-3d-motion-designer',                   firmId: 'bvd',         title: '3D & Motion Designer',            discipline: 'Motion Designer',    seniority: 'Mid',    postedAt: '2026-06-06' },
  { id: 'kurppa-hosk-packaging-industrial-designer', firmId: 'kurppa-hosk', title: 'Packaging/Industrial Designer',    discipline: 'Industrial Designer', seniority: 'Mid',    postedAt: '2026-06-06' },

  // ── Oslo ───────────────────────────────────────────────────────────────────
  { id: 'bakken-baeck-senior-brand-designer',  firmId: 'bakken-baeck', title: 'Senior Brand Designer',  discipline: 'Brand Designer',  seniority: 'Senior', postedAt: '2026-06-06' },
  { id: 'bakken-baeck-lead-product-designer',  firmId: 'bakken-baeck', title: 'Lead Product Designer',  discipline: 'UI Designer',     seniority: 'Lead',   postedAt: '2026-06-06' },
  { id: 'bakken-baeck-product-designer',       firmId: 'bakken-baeck', title: 'Product Designer',       discipline: 'UI Designer',     seniority: 'Mid',    postedAt: '2026-06-06' },
  { id: 'bakken-baeck-senior-motion-designer', firmId: 'bakken-baeck', title: 'Senior Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-06-06' },
  { id: 'bakken-baeck-digital-design-lead',    firmId: 'bakken-baeck', title: 'Digital Design Lead',    discipline: 'Visual Designer', seniority: 'Lead',   postedAt: '2026-06-06' },

  // ── Copenhagen ────────────────────────────────────────────────────────────
  { id: 'kontrapunkt-concept-designer', firmId: 'kontrapunkt', title: 'Concept Designer', discipline: 'Brand Designer',  seniority: 'Mid', postedAt: '2026-06-06' },
  { id: 'kontrapunkt-motion-designer',  firmId: 'kontrapunkt', title: 'Motion Designer',  discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-06' },

  // ── London ────────────────────────────────────────────────────────────────
  { id: 'wolff-olins-senior-designer',              firmId: 'wolff-olins',   title: 'Senior Designer',                   discipline: 'Brand Designer',  seniority: 'Senior', postedAt: '2026-06-06' },
  { id: 'wolff-olins-design-director',              firmId: 'wolff-olins',   title: 'Design Director',                   discipline: 'Art Director',    seniority: 'Lead',   postedAt: '2026-06-06' },
  { id: 'dn-co-senior-brand-and-motion-designer',   firmId: 'dn-co',         title: 'Senior Brand and Motion Designer',  discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-06-06' },
  { id: 'moving-brands-designer',                   firmId: 'moving-brands', title: 'Designer',                          discipline: 'Brand Designer',  seniority: 'Mid',    postedAt: '2026-06-06' },
  { id: 'moving-brands-ux-designer',                firmId: 'moving-brands', title: 'UX Designer',                       discipline: 'UX Designer',     seniority: 'Mid',    postedAt: '2026-06-06' },
  { id: 'moving-brands-freelance-motion-designer',  firmId: 'moving-brands', title: 'Freelance Motion Designer',         discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-06-06' },

  // ── Germany ───────────────────────────────────────────────────────────────
  { id: 'mutabor-junior-art-director-digital',     firmId: 'mutabor',         title: 'Junior Art Director Digital (f/m/d)',            discipline: 'Art Director',    seniority: 'Junior', postedAt: '2026-06-06' },
  { id: 'mutabor-art-director-design',             firmId: 'mutabor',         title: 'Art Director Design (f/m/d)',                    discipline: 'Art Director',    seniority: 'Mid',    postedAt: '2026-06-06' },
  { id: 'mutabor-art-director-corporate-identity', firmId: 'mutabor',         title: 'Art Director - Corporate Identity (f/m/d)',      discipline: 'Art Director',    seniority: 'Mid',    postedAt: '2026-06-06' },
  { id: 'mutabor-senior-motion-designer',          firmId: 'mutabor',         title: 'Senior Motion Designer (f/m/d)',                 discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-06-06' },
  { id: 'mutabor-creative-director-fmcg',          firmId: 'mutabor',         title: 'Creative Director (m/w/d) – Schwerpunkt FMCG', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-06' },
  { id: 'mutabor-ux-designer',                     firmId: 'mutabor',         title: 'UX Designer (m/w/d)',                            discipline: 'UX Designer',     seniority: 'Mid',    postedAt: '2026-06-06' },
  { id: 'edenspiekermann-senior-ui-ux-designer',   firmId: 'edenspiekermann', title: 'Senior UI/UX Designer (m/f/x)',                  discipline: 'UX Designer',     seniority: 'Senior', postedAt: '2026-06-06' },
  { id: 'edenspiekermann-ui-ux-designer-berlin',   firmId: 'edenspiekermann', title: 'UI/UX Designer (m/f/x) - Berlin',               discipline: 'UX Designer',     seniority: 'Mid',    postedAt: '2026-06-06' },
  { id: 'edenspiekermann-ui-ux-designer-leipzig',  firmId: 'edenspiekermann', title: 'UI/UX Designer (m/f/x) - Leipzig',              discipline: 'UX Designer',     seniority: 'Mid',    postedAt: '2026-06-06' },
  { id: 'edenspiekermann-senior-designer',         firmId: 'edenspiekermann', title: 'Senior Designer (m/f/d)',                        discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-06' },

  // ── Netherlands ───────────────────────────────────────────────────────────
  { id: 'random-studio-medior-graphic-designer', firmId: 'random-studio', title: 'Medior Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-06' },

  // ── United States ─────────────────────────────────────────────────────────
  { id: 'collins-senior-designer-ny-sf',          firmId: 'collins',       title: 'Senior Designer / NY + SF',      discipline: 'Visual Designer',   seniority: 'Senior', postedAt: '2026-06-06' },
  { id: 'mother-design-senior-branding-designer', firmId: 'mother-design', title: 'Senior Branding Designer',       discipline: 'Brand Designer',    seniority: 'Senior', postedAt: '2026-06-06' },
  { id: 'mother-design-creative-director',        firmId: 'mother-design', title: 'Creative Director',              discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-06' },
  { id: 'gretel-mid-level-designer',              firmId: 'gretel',        title: 'Mid Level Designer',             discipline: 'Visual Designer',   seniority: 'Mid',    postedAt: '2026-06-06' },
  { id: 'gretel-senior-designer',                 firmId: 'gretel',        title: 'Senior Designer',                discipline: 'Visual Designer',   seniority: 'Senior', postedAt: '2026-06-06' },
  { id: 'instrument-creative-director',           firmId: 'instrument',    title: 'Creative Director',              discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-06' },
  { id: 'instrument-associate-creative-director', firmId: 'instrument',    title: 'Associate Creative Director',    discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-06' },

  // ── Canada ────────────────────────────────────────────────────────────────
  { id: 'metalab-executive-design-director',  firmId: 'metalab', title: 'Executive Design Director (Brand & Product)', discipline: 'Creative Director', seniority: 'Head of',   postedAt: '2026-06-06' },
  { id: 'metalab-design-lead',                firmId: 'metalab', title: 'Design Lead',                                discipline: 'UX Designer',      seniority: 'Lead',      postedAt: '2026-06-06' },
  { id: 'metalab-principal-product-designer', firmId: 'metalab', title: 'Principal Product Designer',                 discipline: 'UX Designer',      seniority: 'Principal', postedAt: '2026-06-06' },
  { id: 'metalab-brand-director',             firmId: 'metalab', title: 'Brand Director',                             discipline: 'Brand Designer',   seniority: 'Head of',   postedAt: '2026-06-06' },
  { id: 'metalab-design-director',            firmId: 'metalab', title: 'Design Director',                            discipline: 'Creative Director', seniority: 'Head of',  postedAt: '2026-06-06' },
  { id: 'metalab-ai-native-product-designer', firmId: 'metalab', title: 'AI Native Product Designer',                 discipline: 'UX Designer',      seniority: 'Mid',       postedAt: '2026-06-06' },
  { id: 'metalab-motion-design-specialist',   firmId: 'metalab', title: 'Motion Design Specialist',                   discipline: 'Motion Designer',  seniority: 'Mid',       postedAt: '2026-06-06' },
  { id: 'sid-lee-graphic-designer',           firmId: 'sid-lee', title: 'Designer Graphique - Graphic Designer',       discipline: 'Visual Designer',  seniority: 'Mid',       postedAt: '2026-06-06' },
  { id: 'sid-lee-art-director',               firmId: 'sid-lee', title: 'Directeur.trice Artistique - Art Director',   discipline: 'Art Director',     seniority: 'Mid',       postedAt: '2026-06-06' },
  { id: 'sid-lee-senior-art-director',        firmId: 'sid-lee', title: 'Directeur.trice Artistique Senior - Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-06' },
  { id: 'sid-lee-art-director-content',       firmId: 'sid-lee', title: 'Directeur.trice artistique, contenu - Art Director, Content', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-06' },

  // ── Engineering & IT consultancies (Band C) ───────────────────────────────
  { id: 'tietoevry-stockholm-ux-ui-designer-banktech',  firmId: 'tietoevry-stockholm', title: 'UX/UI Designer - Tieto Banktech (m/f/d)',                discipline: 'UX Designer', seniority: 'Mid',    postedAt: '2026-03-06' },
  { id: 'tietoevry-stockholm-senior-ux-ui-designer',    firmId: 'tietoevry-stockholm', title: 'Senior UX/UI Designer - Tietoevry Tech Services Sweden', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-06' },
  { id: 'tietoevry-helsinki-junior-ux-designer',        firmId: 'tietoevry-helsinki',  title: 'Junior UX Designer - Tietoevry Create (m/f/d)',          discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-06-06' },
  { id: 'visma-oslo-product-designer',                  firmId: 'visma-oslo',          title: 'Product Designer',                                       discipline: 'UI Designer', seniority: 'Mid',    postedAt: '2026-06-06' },
  { id: 'cognizant-london-service-designer',            firmId: 'cognizant-london',    title: 'Service Designer (London)',                              discipline: 'UX Designer', seniority: 'Mid',    postedAt: '2026-06-06' },
  { id: 'cognizant-newyork-senior-ux-ui-designer',      firmId: 'cognizant-newyork',   title: 'Senior UX / UI Designer',                               discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-06' },
  { id: 'infosys-wongdoody-london-ux-director',                  firmId: 'infosys-wongdoody-london', title: 'UX Director',                          discipline: 'UX Designer',     seniority: 'Principal', postedAt: '2026-01-13' },
  { id: 'infosys-wongdoody-london-ux-lead',                      firmId: 'infosys-wongdoody-london', title: 'UX Lead',                              discipline: 'UX Designer',     seniority: 'Lead',      postedAt: '2025-11-12' },
  { id: 'infosys-wongdoody-london-ux-user-experience-designer',  firmId: 'infosys-wongdoody-london', title: '(UX) User Experience Designer, Snr.', discipline: 'UX Designer',     seniority: 'Senior',    postedAt: '2026-05-23' },
  { id: 'infosys-wongdoody-london-creative-lead-motion-design',  firmId: 'infosys-wongdoody-london', title: 'Creative Lead, Motion Design',         discipline: 'Motion Designer', seniority: 'Lead',      postedAt: '2026-06-06' },

  // ── Global enterprise consultancies (Band B) ──────────────────────────────
  // Accenture Song: jobs sourced from accenture.com shared careers page (US-facing).
  { id: 'accenture-song-london-droga5-associate-cd-art',    firmId: 'accenture-song-london',    title: 'Droga5 Associate Creative Director, Art', discipline: 'Art Director',    seniority: 'Senior', postedAt: '2026-06-06' },
  { id: 'accenture-song-london-droga5-design-director',     firmId: 'accenture-song-london',    title: 'Droga5 Design Director',                 discipline: 'Creative Director', seniority: 'Lead',  postedAt: '2026-06-06' },
  { id: 'accenture-song-london-creative-agency-senior-designer', firmId: 'accenture-song-london', title: 'Creative Agency Senior Designer',      discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-06' },
  { id: 'accenture-song-london-droga5-senior-designer',     firmId: 'accenture-song-london',    title: 'Droga5 Senior Designer',                 discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-06' },
  { id: 'accenture-song-dublin-droga5-associate-cd-art',    firmId: 'accenture-song-dublin',    title: 'Droga5 Associate Creative Director, Art', discipline: 'Art Director',    seniority: 'Senior', postedAt: '2026-06-06' },
  { id: 'accenture-song-dublin-droga5-design-director',     firmId: 'accenture-song-dublin',    title: 'Droga5 Design Director',                 discipline: 'Creative Director', seniority: 'Lead',  postedAt: '2026-06-06' },
  { id: 'accenture-song-dublin-creative-agency-senior-designer', firmId: 'accenture-song-dublin', title: 'Creative Agency Senior Designer',      discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-06' },
  { id: 'accenture-song-dublin-droga5-senior-designer',     firmId: 'accenture-song-dublin',    title: 'Droga5 Senior Designer',                 discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-06' },
  { id: 'accenture-song-stockholm-droga5-associate-cd-art', firmId: 'accenture-song-stockholm', title: 'Droga5 Associate Creative Director, Art', discipline: 'Art Director',    seniority: 'Senior', postedAt: '2026-06-06' },
  { id: 'accenture-song-stockholm-droga5-design-director',  firmId: 'accenture-song-stockholm', title: 'Droga5 Design Director',                 discipline: 'Creative Director', seniority: 'Lead',  postedAt: '2026-06-06' },
  { id: 'accenture-song-stockholm-creative-agency-senior-designer', firmId: 'accenture-song-stockholm', title: 'Creative Agency Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-06' },
  { id: 'accenture-song-stockholm-droga5-senior-designer',  firmId: 'accenture-song-stockholm', title: 'Droga5 Senior Designer',                 discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-06' },
  // Deloitte Digital: jobs sourced from apply.deloitte.com (global listings).
  { id: 'deloitte-digital-newyork-ux-product-designer-sr',  firmId: 'deloitte-digital-newyork',   title: 'UX Product Designer - Sr Consultant', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-06' },
  { id: 'deloitte-digital-newyork-lead-ux-product-designer',firmId: 'deloitte-digital-newyork',   title: 'Lead, UX Product Designer',           discipline: 'UX Designer', seniority: 'Lead',   postedAt: '2026-06-06' },
  { id: 'deloitte-digital-newyork-manager-ux-product-design',firmId: 'deloitte-digital-newyork',  title: 'Manager, UX Product Design',          discipline: 'UX Designer', seniority: 'Lead',   postedAt: '2026-06-06' },
  { id: 'deloitte-digital-london-ux-product-designer-sr',   firmId: 'deloitte-digital-london',    title: 'UX Product Designer - Sr Consultant', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-06' },
  { id: 'deloitte-digital-london-lead-ux-product-designer', firmId: 'deloitte-digital-london',    title: 'Lead, UX Product Designer',           discipline: 'UX Designer', seniority: 'Lead',   postedAt: '2026-06-06' },
  { id: 'deloitte-digital-london-manager-ux-product-design',firmId: 'deloitte-digital-london',    title: 'Manager, UX Product Design',          discipline: 'UX Designer', seniority: 'Lead',   postedAt: '2026-06-06' },
  { id: 'deloitte-digital-stockholm-ux-product-designer-sr', firmId: 'deloitte-digital-stockholm', title: 'UX Product Designer - Sr Consultant', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-06' },
  { id: 'deloitte-digital-stockholm-lead-ux-product-designer',firmId: 'deloitte-digital-stockholm', title: 'Lead, UX Product Designer',          discipline: 'UX Designer', seniority: 'Lead',   postedAt: '2026-06-06' },
  { id: 'deloitte-digital-stockholm-manager-ux-product-design',firmId: 'deloitte-digital-stockholm', title: 'Manager, UX Product Design',        discipline: 'UX Designer', seniority: 'Lead',   postedAt: '2026-06-06' },
  // Frog
  { id: 'frog-sanfrancisco-senior-service-designer', firmId: 'frog-sanfrancisco', title: 'Senior Service Designer',    discipline: 'UX Designer',      seniority: 'Senior', postedAt: '2026-06-06' },
  { id: 'frog-london-creative-director-brand',       firmId: 'frog-london',       title: 'Creative Director, Brand',   discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-06' },
  { id: 'frog-london-product-design-director',       firmId: 'frog-london',       title: 'Product Design Director',    discipline: 'Creative Director', seniority: 'Lead',   postedAt: '2026-06-06' },
  { id: 'frog-london-midweight-product-designer',    firmId: 'frog-london',       title: 'Midweight Product Designer', discipline: 'UX Designer',      seniority: 'Mid',    postedAt: '2026-06-06' },
  { id: 'frog-munich-senior-experience-designer',    firmId: 'frog-munich',       title: 'Senior Experience Designer', discipline: 'UX Designer',      seniority: 'Senior', postedAt: '2026-06-06' },
  // Sopra Steria
  { id: 'sopra-steria-paris-designer-direction-artistique', firmId: 'sopra-steria-paris', title: 'Designer - Direction Artistique',                                               discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-06' },
  { id: 'sopra-steria-paris-ux-ui-designer-confirme',       firmId: 'sopra-steria-paris', title: 'UX/UI Designer confirme/e – Editeur de logiciels – Ile-de-France', discipline: 'UX Designer',  seniority: 'Mid',    postedAt: '2026-06-06' },

  // ── Cinode customer roster ────────────────────────────────────────────────
  { id: 'consid-ux-designer',                  firmId: 'consid',   title: 'UX-designer',                        discipline: 'UX Designer', seniority: 'Mid',    postedAt: '2026-06-06' },
  { id: 'consid-senior-ux-writer',             firmId: 'consid',   title: 'Senior UX-writer / Content Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-06' },
  { id: 'hiq-ux-designer',                     firmId: 'hiq',      title: 'UX-Designer',                        discipline: 'UX Designer', seniority: 'Mid',    postedAt: '2026-06-06' },
  { id: 'hiq-ui-designer',                     firmId: 'hiq',      title: 'UI-Designer',                        discipline: 'UI Designer', seniority: 'Mid',    postedAt: '2026-06-06' },
  { id: 'twoday-senior-ux-designer',           firmId: 'twoday',   title: 'Senior UX Designer',                 discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-01-11' },
  { id: 'telia-ux-designer',                   firmId: 'telia',    title: 'UX Designer',                        discipline: 'UX Designer', seniority: 'Mid',    postedAt: '2026-06-06' },
  { id: 'telia-ux-ui-designer',                firmId: 'telia',    title: 'UX/UI Designer',                     discipline: 'UI Designer', seniority: 'Mid',    postedAt: '2026-06-06' },
  { id: 'telia-senior-ux-designer',            firmId: 'telia',    title: 'Senior UX Designer',                 discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-06' },
  { id: 'knightec-ux-ui-designer',             firmId: 'knightec', title: 'UX/UI Designer',                     discipline: 'UI Designer', seniority: 'Mid',    postedAt: '2026-06-06' },
  { id: 'prevas-ux-designer',                  firmId: 'prevas',   title: 'UX Designer',                        discipline: 'UX Designer', seniority: 'Mid',    postedAt: '2026-06-06' },
  { id: 'prevas-ux-visual-designer',           firmId: 'prevas',   title: 'UX / Visual Designer',               discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-06' },
  { id: 'castra-erfaren-ux-designer',          firmId: 'castra',   title: 'Vi söker en erfaren UX-designer!', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2025-03-21' },
  { id: 'softhouse-ux-ui-designer-smaland',    firmId: 'softhouse', title: 'UX/UI-designer till Softhouse Småland', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2024-11-25' },
];
