import type { Discipline, Seniority } from './taxonomy';

/** ISO date stamped by the jobs-refresher pipeline on each successful run.
 *  Surfaced in the app footer so users can see how fresh the listings are.
 *  Rewritten in-place by the refresh script; do not edit by hand. */
export const JOBS_LAST_UPDATED = '2026-05-27';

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
export const hoursAgo = (n: number) => {
  const d = new Date(today);
  d.setHours(d.getHours() - n);
  return d.toISOString();
};

export const JOBS: Job[] = [
  // KEPT — unreachable firms (careers page inaccessible; existing entries preserved)
  { id: 'j-4',  firmId: 'snask',   title: 'Lead Brand Designer', discipline: 'Brand Designer', seniority: 'Lead',   postedAt: daysAgo(3) },
  { id: 'j-11', firmId: 'kurppa',  title: 'Art Director',         discipline: 'Art Director',   seniority: 'Senior', postedAt: daysAgo(5) },
  { id: 'j-14', firmId: 'heydays', title: 'Brand Designer',       discipline: 'Brand Designer', seniority: 'Mid',    postedAt: daysAgo(6) },
  { id: 'j-32', firmId: 'la-tigre',title: 'Visual Designer',      discipline: 'Visual Designer',seniority: 'Mid',    postedAt: daysAgo(4) },

  // Nordic design agencies
  { id: 'acne-junior-digital-designer',        firmId: 'acne',         title: 'Junior Digital Designer',        discipline: 'UI Designer',       seniority: 'Junior',   postedAt: '2026-05-27' },
  { id: 'acne-graphic-design-assistant',       firmId: 'acne',         title: 'Graphic Design Assistant',       discipline: 'Brand Designer',    seniority: 'Junior',   postedAt: '2026-05-27' },
  { id: 'bvd-3d-motion-designer',              firmId: 'bvd',          title: '3D & Motion Designer',           discipline: 'Motion Designer',   seniority: 'Mid',      postedAt: '2026-05-27' },
  { id: 'bvd-motion-designer',                 firmId: 'bvd',          title: 'Motion Designer',                discipline: 'Motion Designer',   seniority: 'Mid',      postedAt: '2026-05-27' },
  { id: 'kurppa-hosk-packaging-industrial-designer', firmId: 'kurppa-hosk', title: 'Packaging/Industrial Designer', discipline: 'Industrial Designer', seniority: 'Mid', postedAt: '2026-05-27' },
  { id: 'goodbye-kansas-realtime-fx-artist',   firmId: 'goodbye-kansas', title: 'Realtime FX Artist',           discipline: 'CG Generalist',     seniority: 'Mid',      postedAt: '2025-11-01' },
  { id: 'goodbye-kansas-matchmove-artist',     firmId: 'goodbye-kansas', title: 'Matchmove Artist',             discipline: 'CG Generalist',     seniority: 'Mid',      postedAt: '2026-05-27' },
  { id: 'bakken-baeck-creative-lead',          firmId: 'bakken-baeck', title: 'Creative Lead',                  discipline: 'Creative Director', seniority: 'Lead',     postedAt: '2026-05-27' },
  { id: 'bakken-baeck-lead-product-designer',  firmId: 'bakken-baeck', title: 'Lead Product Designer',          discipline: 'UX Designer',       seniority: 'Lead',     postedAt: '2026-05-27' },
  { id: 'kontrapunkt-concept-designer',        firmId: 'kontrapunkt',  title: 'Concept Designer',               discipline: 'Concept Artist',    seniority: 'Mid',      postedAt: '2026-05-27' },

  // UK / Germany / Netherlands design studios
  { id: 'pentagram-mid-weight-designer',             firmId: 'pentagram',      title: 'Mid-weight Designer',             discipline: 'Brand Designer',    seniority: 'Mid',    postedAt: '2026-01-26' },
  { id: 'wolff-olins-senior-motion-designer',        firmId: 'wolff-olins',    title: 'Senior Motion Designer',          discipline: 'Motion Designer',   seniority: 'Senior', postedAt: '2026-05-27' },
  { id: 'wolff-olins-design-director',               firmId: 'wolff-olins',    title: 'Design Director',                 discipline: 'Creative Director', seniority: 'Lead',   postedAt: '2026-05-27' },
  { id: 'dn-co-senior-brand-and-motion-designer',    firmId: 'dn-co',          title: 'Senior Brand and Motion Designer', discipline: 'Brand Designer',    seniority: 'Senior', postedAt: '2026-05-27' },
  { id: 'dn-co-design-director',                     firmId: 'dn-co',          title: 'Design Director',                 discipline: 'Creative Director', seniority: 'Lead',   postedAt: '2026-05-27' },
  { id: 'moving-brands-designer',                    firmId: 'moving-brands',  title: 'Designer',                        discipline: 'Brand Designer',    seniority: 'Mid',    postedAt: '2026-05-27' },
  { id: 'moving-brands-freelance-motion-designer',   firmId: 'moving-brands',  title: 'Freelance Motion Designer',       discipline: 'Motion Designer',   seniority: 'Mid',    postedAt: '2026-05-27' },
  { id: 'moving-brands-ux-designer',                 firmId: 'moving-brands',  title: 'UX Designer',                     discipline: 'UX Designer',       seniority: 'Mid',    postedAt: '2026-05-27' },
  { id: 'moving-brands-designer-for-labs',           firmId: 'moving-brands',  title: 'Designer for Labs',               discipline: 'UI Designer',       seniority: 'Mid',    postedAt: '2026-05-27' },
  { id: 'mutabor-ux-designer',                       firmId: 'mutabor',        title: 'UX Designer',                     discipline: 'UX Designer',       seniority: 'Mid',    postedAt: '2026-05-27' },
  { id: 'mutabor-senior-art-director-digital',       firmId: 'mutabor',        title: 'Senior Art Director Digital',     discipline: 'Art Director',      seniority: 'Senior', postedAt: '2026-05-27' },
  { id: 'edenspiekermann-senior-designer',           firmId: 'edenspiekermann', title: 'Senior Designer',                discipline: 'Visual Designer',   seniority: 'Senior', postedAt: '2026-05-27' },
  { id: 'edenspiekermann-senior-ui-ux-designer',     firmId: 'edenspiekermann', title: 'Senior UI/UX Designer',          discipline: 'UI Designer',       seniority: 'Senior', postedAt: '2026-05-27' },
  { id: 'edenspiekermann-ui-ux-designer',            firmId: 'edenspiekermann', title: 'UI/UX Designer',                 discipline: 'UI Designer',       seniority: 'Mid',    postedAt: '2026-05-27' },
  { id: 'random-studio-medior-graphic-designer',     firmId: 'random-studio',  title: 'Medior Graphic Designer',         discipline: 'Visual Designer',   seniority: 'Mid',    postedAt: '2026-05-27' },

  // North America / Australia / Iceland / Switzerland agencies
  { id: 'collins-senior-designer',                   firmId: 'collins',          title: 'Senior Designer',                        discipline: 'Brand Designer',    seniority: 'Senior',    postedAt: '2026-05-27' },
  { id: 'mother-design-senior-branding-designer',    firmId: 'mother-design',    title: 'Senior Branding Designer',               discipline: 'Brand Designer',    seniority: 'Senior',    postedAt: '2026-05-27' },
  { id: 'mother-design-creative-director',           firmId: 'mother-design',    title: 'Creative Director',                      discipline: 'Creative Director', seniority: 'Senior',    postedAt: '2026-05-27' },
  { id: 'gretel-mid-level-designer',                 firmId: 'gretel',           title: 'Mid Level Designer',                     discipline: 'Brand Designer',    seniority: 'Mid',       postedAt: '2026-05-27' },
  { id: 'gretel-senior-designer',                    firmId: 'gretel',           title: 'Senior Designer',                        discipline: 'Brand Designer',    seniority: 'Senior',    postedAt: '2026-05-27' },
  { id: 'metalab-brand-designer',                    firmId: 'metalab',          title: 'Brand Designer',                         discipline: 'Brand Designer',    seniority: 'Mid',       postedAt: '2026-05-27' },
  { id: 'metalab-senior-brand-designer',             firmId: 'metalab',          title: 'Senior Brand Designer',                  discipline: 'Brand Designer',    seniority: 'Senior',    postedAt: '2026-05-27' },
  { id: 'metalab-principal-brand-designer',          firmId: 'metalab',          title: 'Principal Brand Designer',               discipline: 'Brand Designer',    seniority: 'Principal', postedAt: '2026-05-27' },
  { id: 'metalab-senior-product-designer',           firmId: 'metalab',          title: 'Senior Product Designer',                discipline: 'UI Designer',       seniority: 'Senior',    postedAt: '2026-05-27' },
  { id: 'metalab-principal-product-designer',        firmId: 'metalab',          title: 'Principal Product Designer',             discipline: 'UI Designer',       seniority: 'Principal', postedAt: '2026-05-27' },
  { id: 'sid-lee-creative-director',                 firmId: 'sid-lee',          title: 'Creative Director',                      discipline: 'Creative Director', seniority: 'Senior',    postedAt: '2026-05-27' },
  { id: 'sid-lee-art-director',                      firmId: 'sid-lee',          title: 'Art Director',                           discipline: 'Art Director',      seniority: 'Mid',       postedAt: '2026-05-27' },
  { id: 'sid-lee-senior-designer',                   firmId: 'sid-lee',          title: 'Senior Designer',                        discipline: 'Brand Designer',    seniority: 'Senior',    postedAt: '2026-05-27' },
  { id: 'method-senior-product-designer',            firmId: 'method',           title: 'Senior Product Designer',                discipline: 'UX Designer',       seniority: 'Senior',    postedAt: '2026-05-27' },
  { id: 'for-the-people-design-director',            firmId: 'for-the-people',   title: 'Design Director',                        discipline: 'Creative Director', seniority: 'Lead',      postedAt: '2026-05-27' },
  { id: 'frontify-creative-principal-product-designer', firmId: 'frontify-creative', title: 'Principal Product Designer - Design Systems', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-05-27' },

  // Engineering consultancies (Band C)
  { id: 'afry-stockholm-ux-ui-designer',             firmId: 'afry-stockholm',   title: 'UX/UI Designer',                         discipline: 'UX Designer', seniority: 'Mid',    postedAt: '2026-01-01' },
  { id: 'afry-gothenburg-ux-ui-designer',            firmId: 'afry-gothenburg',  title: 'UX/UI Designer',                         discipline: 'UX Designer', seniority: 'Mid',    postedAt: '2026-01-01' },
  { id: 'knowit-oslo-senior-ux-designer',            firmId: 'knowit-oslo',      title: 'Senior UX Designer',                     discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-01-01' },
  { id: 'tietoevry-stockholm-ux-ui-designer-banktech', firmId: 'tietoevry-stockholm', title: 'UX/UI Designer - Tieto Banktech',   discipline: 'UX Designer', seniority: 'Mid',    postedAt: '2026-03-06' },
  { id: 'tietoevry-stockholm-senior-ux-ui-designer', firmId: 'tietoevry-stockholm', title: 'Senior UX/UI Designer',              discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-01-01' },
  { id: 'visma-oslo-head-of-design',                 firmId: 'visma-oslo',       title: 'Head of Design and User Experience',     discipline: 'UX Designer', seniority: 'Head of', postedAt: '2026-01-01' },
  { id: 'visma-oslo-ux-designer',                    firmId: 'visma-oslo',       title: 'UX Designer',                            discipline: 'UX Designer', seniority: 'Mid',    postedAt: '2026-01-01' },
  { id: 'cognizant-london-senior-product-designer',  firmId: 'cognizant-london', title: 'Senior Product Designer',                discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-21' },
  { id: 'wongdoody-senior-ux-designer',              firmId: 'infosys-wongdoody-london', title: 'Senior UX Designer',            discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-27' },
  { id: 'wongdoody-ux-lead',                         firmId: 'infosys-wongdoody-london', title: 'UX Lead',                       discipline: 'UX Designer', seniority: 'Lead',   postedAt: '2025-11-12' },
  { id: 'wongdoody-ux-director',                     firmId: 'infosys-wongdoody-london', title: 'UX Director',                   discipline: 'UX Designer', seniority: 'Head of', postedAt: '2026-01-13' },
  { id: 'wongdoody-creative-director-innovation',    firmId: 'infosys-wongdoody-london', title: 'Creative Director - Innovation & Technology', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-05-27' },
  { id: 'wongdoody-creative-director-visual',        firmId: 'infosys-wongdoody-london', title: 'Creative Director - Visual Design', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-02-23' },
  { id: 'wongdoody-design-lead',                     firmId: 'infosys-wongdoody-london', title: 'Design Lead',                   discipline: 'UX Designer', seniority: 'Lead',   postedAt: '2026-05-27' },

  // Global enterprise consultancies (Band B)
  { id: 'accenture-song-london-ux-designer',         firmId: 'accenture-song-london',  title: 'UX Designer',                      discipline: 'UX Designer',       seniority: 'Mid',    postedAt: '2026-05-27' },
  { id: 'accenture-song-dublin-ux-designer',         firmId: 'accenture-song-dublin',  title: 'UX Designer',                      discipline: 'UX Designer',       seniority: 'Mid',    postedAt: '2026-05-27' },
  { id: 'deloitte-digital-newyork-senior-ux-designer', firmId: 'deloitte-digital-newyork', title: 'Senior UX Designer',           discipline: 'UX Designer',       seniority: 'Senior', postedAt: '2026-05-27' },
  { id: 'deloitte-digital-london-ux-designer-consultant', firmId: 'deloitte-digital-london', title: 'Deloitte Digital UX Designer - Consultant', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-27' },
  { id: 'deloitte-digital-stockholm-ux-designer',    firmId: 'deloitte-digital-stockholm', title: 'UX Designer',                  discipline: 'UX Designer',       seniority: 'Mid',    postedAt: '2026-02-20' },
  { id: 'ideo-sf-senior-visual-communication-designer', firmId: 'ideo-sanfrancisco', title: 'Senior Visual Communication Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-27' },
  { id: 'ideo-sf-senior-designer-visual-interaction', firmId: 'ideo-sanfrancisco', title: 'Senior Designer, Visual Interaction Design', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-05-27' },
  { id: 'ideo-sf-industrial-designer',               firmId: 'ideo-sanfrancisco',  title: 'Industrial Designer',                  discipline: 'Industrial Designer', seniority: 'Mid',  postedAt: '2026-05-27' },
  { id: 'ideo-sf-interaction-designer',              firmId: 'ideo-sanfrancisco',  title: 'Interaction Designer',                 discipline: 'UX Designer',       seniority: 'Mid',    postedAt: '2026-03-25' },
  { id: 'frog-sf-senior-visual-designer',            firmId: 'frog-sanfrancisco',  title: 'Senior Visual Designer',               discipline: 'Visual Designer',   seniority: 'Senior', postedAt: '2026-05-27' },
  { id: 'publicis-sapient-ny-creative-director',     firmId: 'publicis-sapient-newyork', title: 'Creative Director Experience Design', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-05-27' },
  { id: 'publicis-sapient-london-ux-ui-designer',    firmId: 'publicis-sapient-london',  title: 'UX UI Designer',                  discipline: 'UX Designer',       seniority: 'Mid',    postedAt: '2026-05-27' },
  { id: 'capgemini-invent-paris-senior-ux-designer', firmId: 'capgemini-invent-paris', title: 'Senior UX Designer',               discipline: 'UX Designer',       seniority: 'Senior', postedAt: '2026-05-27' },
  { id: 'capgemini-invent-paris-visual-designer-junior', firmId: 'capgemini-invent-paris', title: 'Visual Designer Junior',       discipline: 'Visual Designer',   seniority: 'Junior', postedAt: '2026-05-27' },
  { id: 'sopra-steria-paris-ux-ui-designer',         firmId: 'sopra-steria-paris', title: 'UX/UI Designer',                      discipline: 'UX Designer',       seniority: 'Mid',    postedAt: '2026-05-27' },

  // Cinode customer roster
  { id: 'consid-senior-ux-writer-content-designer',  firmId: 'consid',    title: 'Senior UX-writer / Content Designer',  discipline: 'UX Designer',    seniority: 'Senior', postedAt: '2026-03-31' },
  { id: 'nitor-senior-ux-designer',                  firmId: 'nitor',     title: 'Senior UX Designer',                   discipline: 'UX Designer',    seniority: 'Senior', postedAt: '2026-05-27' },
  { id: 'nitor-senior-digital-designer',             firmId: 'nitor',     title: 'Senior Digital Designer',              discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-27' },
  { id: 'telia-ux-designer',                         firmId: 'telia',     title: 'UX Designer',                          discipline: 'UX Designer',    seniority: 'Mid',    postedAt: '2026-05-27' },
  { id: 'telia-senior-ux-designer',                  firmId: 'telia',     title: 'Senior UX Designer',                   discipline: 'UX Designer',    seniority: 'Senior', postedAt: '2026-05-27' },
  { id: 'telia-ux-ui-designer',                      firmId: 'telia',     title: 'UX/UI Designer',                       discipline: 'UI Designer',    seniority: 'Mid',    postedAt: '2026-05-27' },
  { id: 'telia-product-designer',                    firmId: 'telia',     title: 'Product Designer',                     discipline: 'UX Designer',    seniority: 'Mid',    postedAt: '2026-05-27' },
  { id: 'knightec-ux-ui-designer',                   firmId: 'knightec',  title: 'UX/UI Designer',                       discipline: 'UI Designer',    seniority: 'Mid',    postedAt: '2026-03-11' },
  { id: 'knightec-service-designer',                 firmId: 'knightec',  title: 'Service Designer',                     discipline: 'UX Designer',    seniority: 'Mid',    postedAt: '2026-03-11' },
  { id: 'knightec-senior-service-designer',          firmId: 'knightec',  title: 'Senior Service Designer',              discipline: 'UX Designer',    seniority: 'Senior', postedAt: '2025-07-01' },
  { id: 'prevas-ux-designer',                        firmId: 'prevas',    title: 'UX Designer',                          discipline: 'UX Designer',    seniority: 'Mid',    postedAt: '2026-05-27' },
  { id: 'hm-experience-designer-ux',                 firmId: 'hm',        title: 'Experience Designer (UX)',             discipline: 'UX Designer',    seniority: 'Senior', postedAt: '2026-05-27' },
  { id: 'hm-digital-experience-designer-ux',         firmId: 'hm',        title: 'Digital Experience Designer (UX)',     discipline: 'UX Designer',    seniority: 'Mid',    postedAt: '2026-05-27' },
  { id: 'hm-ui-ux-designer',                         firmId: 'hm',        title: 'UI/UX Designer',                       discipline: 'UI Designer',    seniority: 'Mid',    postedAt: '2026-05-27' },
  { id: 'hm-ux-ui-designer',                         firmId: 'hm',        title: 'UX/UI Designer',                       discipline: 'UX Designer',    seniority: 'Mid',    postedAt: '2026-05-27' },
  { id: 'forefront-ux-designer',                     firmId: 'forefront', title: 'UX-designer',                          discipline: 'UX Designer',    seniority: 'Mid',    postedAt: '2026-05-27' },
  { id: 'forefront-tjanstedesigner',                 firmId: 'forefront', title: 'Tjänstedesigner',                      discipline: 'UX Designer',    seniority: 'Senior', postedAt: '2026-05-27' },
  { id: 'castra-erfaren-ux-designer',                firmId: 'castra',    title: 'Erfaren UX-designer',                  discipline: 'UX Designer',    seniority: 'Senior', postedAt: '2025-03-21' },
  { id: 'softhouse-ux-ui-designer',                  firmId: 'softhouse', title: 'UX/UI-designer till Softhouse Småland', discipline: 'UX Designer',   seniority: 'Mid',    postedAt: '2024-11-25' },
  { id: 'advania-reykjavik-ux-ui-designer',          firmId: 'advania-reykjavik', title: 'UX/UI designer',              discipline: 'UX Designer',    seniority: 'Mid',    postedAt: '2026-05-27' },
];
