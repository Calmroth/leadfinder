import type { Discipline, Seniority } from './taxonomy';

/** ISO date stamped by the jobs-refresher pipeline on each successful run.
 *  Surfaced in the app footer so users can see how fresh the listings are.
 *  Rewritten in-place by the refresh script; do not edit by hand. */
export const JOBS_LAST_UPDATED = '2026-05-18';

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

void daysAgo; void hoursAgo; // retained for future use; JOBS now uses static ISO dates

export const JOBS: Job[] = [
  // --- Kept: unreachable firms (careers pages returned no content; existing entries preserved) ---
  { id: 'j-4',  firmId: 'snask',    title: 'Lead Brand Designer', discipline: 'Brand Designer', seniority: 'Lead',   postedAt: '2026-05-15' },
  { id: 'j-11', firmId: 'kurppa',   title: 'Art Director',        discipline: 'Art Director',   seniority: 'Senior', postedAt: '2026-05-13' },
  { id: 'j-15', firmId: 'e-types',  title: 'Type Designer',       discipline: 'Type Designer',  seniority: 'Senior', postedAt: '2026-05-15' },
  { id: 'j-32', firmId: 'la-tigre', title: 'Visual Designer',     discipline: 'Visual Designer', seniority: 'Mid',   postedAt: '2026-05-14' },

  // --- Kept: title-matched against live listing ---
  // wolff-olins "Creative Director" confirmed live; postedAt refreshed (11 days newer)
  { id: 'j-19', firmId: 'wolff-olins',     title: 'Creative Director',        discipline: 'Creative Director',  seniority: 'Head of', postedAt: '2026-05-18' },
  // sid-lee "Art Director" confirmed live; live date 2026-04-27 older than stored, no update
  { id: 'j-42', firmId: 'sid-lee',         title: 'Art Director',             discipline: 'Art Director',       seniority: 'Senior',  postedAt: '2026-05-11' },
  // ideo-sf "Senior Industrial Designer" confirmed live; live date 3 days newer, below 7-day threshold
  { id: 'j-70', firmId: 'ideo-sanfrancisco', title: 'Senior Industrial Designer', discipline: 'Industrial Designer', seniority: 'Senior', postedAt: '2026-05-15' },

  // --- Stockholm / Nordic agencies ---
  { id: 'bvd-3d-motion-designer',               firmId: 'bvd',         title: '3D & Motion Designer',          discipline: 'Motion Designer',    seniority: 'Mid',    postedAt: '2026-05-18' },
  { id: 'kurppa-hosk-junior-digital-designer',   firmId: 'kurppa-hosk', title: 'Junior Digital Designer',        discipline: 'Visual Designer',    seniority: 'Junior', postedAt: '2026-05-18' },
  { id: 'kurppa-hosk-senior-digital-designer',   firmId: 'kurppa-hosk', title: 'Senior Digital Designer',        discipline: 'Visual Designer',    seniority: 'Senior', postedAt: '2026-05-18' },
  { id: 'bakken-baeck-design-director-digital',  firmId: 'bakken-baeck', title: 'Design Director - Digital',    discipline: 'Creative Director',  seniority: 'Lead',   postedAt: '2026-05-18' },
  { id: 'bakken-baeck-lead-product-designer',    firmId: 'bakken-baeck', title: 'Lead Product Designer',        discipline: 'UX Designer',        seniority: 'Lead',   postedAt: '2026-05-18' },
  { id: 'bakken-baeck-product-designer',         firmId: 'bakken-baeck', title: 'Product Designer',             discipline: 'UX Designer',        seniority: 'Mid',    postedAt: '2026-05-18' },
  { id: 'bakken-baeck-senior-brand-designer',    firmId: 'bakken-baeck', title: 'Senior Brand Designer',        discipline: 'Brand Designer',     seniority: 'Senior', postedAt: '2026-05-18' },

  // --- London / UK agencies ---
  { id: 'wolff-olins-design-director',           firmId: 'wolff-olins',   title: 'Design Director',             discipline: 'Art Director',       seniority: 'Lead',   postedAt: '2026-05-18' },
  { id: 'wolff-olins-senior-designer',           firmId: 'wolff-olins',   title: 'Senior Designer',             discipline: 'Visual Designer',    seniority: 'Senior', postedAt: '2026-05-18' },
  { id: 'wolff-olins-senior-motion-designer',    firmId: 'wolff-olins',   title: 'Senior Motion Designer',      discipline: 'Motion Designer',    seniority: 'Senior', postedAt: '2026-05-18' },
  { id: 'dn-co-senior-brand-and-motion-designer',firmId: 'dn-co',         title: 'Senior Brand and Motion Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-18' },
  { id: 'dn-co-design-director',                 firmId: 'dn-co',         title: 'Design Director',             discipline: 'Art Director',       seniority: 'Lead',   postedAt: '2026-05-18' },
  { id: 'moving-brands-senior-designer',         firmId: 'moving-brands', title: 'Senior Designer',             discipline: 'Visual Designer',    seniority: 'Senior', postedAt: '2026-05-18' },
  { id: 'moving-brands-ux-designer',             firmId: 'moving-brands', title: 'UX Designer',                 discipline: 'UX Designer',        seniority: 'Mid',    postedAt: '2026-05-18' },
  { id: 'moving-brands-motion-designer-freelance',firmId: 'moving-brands',title: 'Motion Designer (Freelance)', discipline: 'Motion Designer',    seniority: 'Senior', postedAt: '2026-05-18' },
  { id: 'the-mill-motion-designer',              firmId: 'the-mill',      title: 'Motion Designer',             discipline: 'Motion Designer',    seniority: 'Mid',    postedAt: '2026-05-18' },
  { id: 'the-mill-junior-motion-designer',       firmId: 'the-mill',      title: 'Junior Motion Designer',      discipline: 'Motion Designer',    seniority: 'Junior', postedAt: '2026-05-18' },

  // --- Germany / Netherlands ---
  { id: 'mutabor-executive-creative-director',     firmId: 'mutabor',        title: 'Executive Creative Director',       discipline: 'Creative Director', seniority: 'Lead',   postedAt: '2026-05-18' },
  { id: 'mutabor-ux-ui-designer-fmcg-retail',      firmId: 'mutabor',        title: 'UX/UI Designer (FMCG & Retail)',    discipline: 'UI Designer',       seniority: 'Mid',    postedAt: '2026-05-18' },
  { id: 'edenspiekermann-senior-ui-ux-designer',   firmId: 'edenspiekermann',title: 'Senior UI/UX Designer',             discipline: 'UI Designer',       seniority: 'Senior', postedAt: '2025-12-22' },
  { id: 'edenspiekermann-senior-brand-visual-designer', firmId: 'edenspiekermann', title: 'Senior Brand / Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-18' },
  { id: 'edenspiekermann-ui-ux-designer-berlin',   firmId: 'edenspiekermann',title: 'UI/UX Designer - Berlin',           discipline: 'UX Designer',       seniority: 'Mid',    postedAt: '2026-05-18' },
  { id: 'edenspiekermann-ui-ux-designer-leipzig',  firmId: 'edenspiekermann',title: 'UI/UX Designer - Leipzig',          discipline: 'UX Designer',       seniority: 'Mid',    postedAt: '2026-05-18' },
  { id: 'edenspiekermann-design-director',         firmId: 'edenspiekermann',title: 'Design Director',                   discipline: 'Art Director',      seniority: 'Lead',   postedAt: '2026-05-18' },
  { id: 'random-studio-senior-spatial-designer',   firmId: 'random-studio',  title: 'Senior Spatial Designer',           discipline: 'Visual Designer',   seniority: 'Senior', postedAt: '2026-05-18' },
  { id: 'random-studio-medior-graphic-designer',   firmId: 'random-studio',  title: 'Medior Graphic Designer',           discipline: 'Visual Designer',   seniority: 'Mid',    postedAt: '2026-05-18' },

  // --- United States ---
  { id: 'collins-senior-designer-ny-sf',           firmId: 'collins',      title: 'Senior Designer / NY + SF',           discipline: 'Brand Designer',    seniority: 'Senior',    postedAt: '2026-05-18' },
  { id: 'gretel-mid-level-designer',               firmId: 'gretel',       title: 'Mid Level Designer',                  discipline: 'Brand Designer',    seniority: 'Mid',       postedAt: '2026-05-18' },
  { id: 'gretel-senior-designer',                  firmId: 'gretel',       title: 'Senior Designer',                     discipline: 'Brand Designer',    seniority: 'Senior',    postedAt: '2026-05-18' },
  { id: 'instrument-senior-designer-generalist',   firmId: 'instrument',   title: 'Senior Designer, Generalist',         discipline: 'Visual Designer',   seniority: 'Senior',    postedAt: '2026-05-18' },
  { id: 'mckinsey-design-newyork-senior-experience-designer', firmId: 'mckinsey-design-newyork', title: 'Senior Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-18' },
  { id: 'mckinsey-design-newyork-junior-experience-designer', firmId: 'mckinsey-design-newyork', title: 'Junior Experience Designer', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-05-18' },
  { id: 'frog-sanfrancisco-senior-visual-designer',firmId: 'frog-sanfrancisco', title: 'Senior Visual Designer',          discipline: 'Visual Designer',   seniority: 'Senior',    postedAt: '2026-05-18' },
  { id: 'ibm-ix-newyork-senior-ux-designer',       firmId: 'ibm-ix-newyork',   title: 'Senior UX Designer',             discipline: 'UX Designer',       seniority: 'Senior',    postedAt: '2026-05-18' },
  { id: 'publicis-sapient-newyork-associate-creative-director-experience', firmId: 'publicis-sapient-newyork', title: 'Associate Creative Director - Experience', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-05-18' },
  { id: 'publicis-sapient-newyork-senior-visual-designer', firmId: 'publicis-sapient-newyork', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-18' },
  { id: 'deloitte-digital-newyork-senior-ux-designer',     firmId: 'deloitte-digital-newyork', title: 'Senior UX Designer',    discipline: 'UX Designer',      seniority: 'Senior', postedAt: '2026-05-18' },
  { id: 'deloitte-digital-newyork-lead-ux-visual-designer',firmId: 'deloitte-digital-newyork', title: 'Lead UX Visual Designer',discipline: 'Visual Designer',  seniority: 'Lead',   postedAt: '2026-02-01' },
  { id: 'ideo-sanfrancisco-industrial-designer',            firmId: 'ideo-sanfrancisco',        title: 'Industrial Designer',    discipline: 'Industrial Designer', seniority: 'Mid', postedAt: '2026-05-18' },

  // --- Canada ---
  { id: 'metalab-principal-brand-designer',        firmId: 'metalab',  title: 'Principal Brand Designer',        discipline: 'Brand Designer', seniority: 'Principal', postedAt: '2026-05-18' },
  { id: 'metalab-principal-product-designer',      firmId: 'metalab',  title: 'Principal Product Designer',      discipline: 'UX Designer',    seniority: 'Principal', postedAt: '2026-05-18' },
  { id: 'metalab-senior-brand-designer-marketing', firmId: 'metalab',  title: 'Senior Brand Designer (Marketing)', discipline: 'Brand Designer', seniority: 'Senior',  postedAt: '2026-05-18' },
  { id: 'sid-lee-senior-art-director',                        firmId: 'sid-lee', title: 'Senior Art Director',                          discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-04-27' },
  { id: 'sid-lee-intermediate-creative-team-art-director',    firmId: 'sid-lee', title: 'Intermediate Creative Team (Art Director)',    discipline: 'Art Director', seniority: 'Mid',    postedAt: '2026-04-27' },
  { id: 'sid-lee-jr-creative-team-art-director',              firmId: 'sid-lee', title: 'Jr. Creative Team (Art Director)',             discipline: 'Art Director', seniority: 'Junior', postedAt: '2026-04-27' },

  // --- Iceland / Switzerland ---
  { id: 'frontify-creative-principal-product-designer-design-systems', firmId: 'frontify-creative', title: 'Principal Product Designer - Design Systems', discipline: 'UI Designer', seniority: 'Principal', postedAt: '2026-05-18' },

  // --- Tokyo ---
  { id: 'ideo-tokyo-interaction-designer', firmId: 'ideo-tokyo', title: 'Interaction Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-18' },

  // --- Engineering & IT consultancies (Band C) ---
  { id: 'afry-stockholm-ux-ui-designer',                      firmId: 'afry-stockholm',         title: 'UX/UI Designer',                              discipline: 'UX Designer',  seniority: 'Mid',    postedAt: '2026-05-18' },
  { id: 'afry-gothenburg-ux-ui-designer',                     firmId: 'afry-gothenburg',        title: 'UX/UI Designer',                              discipline: 'UX Designer',  seniority: 'Mid',    postedAt: '2026-05-18' },
  { id: 'nexer-gothenburg-ux-designer-inhouse',               firmId: 'nexer-gothenburg',       title: 'UX Designer till samhällsviktigt inhouse-uppdrag', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-18' },
  { id: 'knowit-oslo-ux-designer',                            firmId: 'knowit-oslo',            title: 'UX Designer',                                 discipline: 'UX Designer',  seniority: 'Mid',    postedAt: '2026-05-18' },
  { id: 'tietoevry-helsinki-junior-ux-designer',              firmId: 'tietoevry-helsinki',     title: 'Junior UX Designer - Tietoevry Create',       discipline: 'UX Designer',  seniority: 'Junior', postedAt: '2026-05-18' },
  { id: 'tietoevry-stockholm-senior-ux-ui-designer',          firmId: 'tietoevry-stockholm',    title: 'Senior UX/UI Designer - Tietoevry Tech Services Sweden', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-18' },
  { id: 'tietoevry-stockholm-ux-ui-designer-banktech',        firmId: 'tietoevry-stockholm',    title: 'UX/UI Designer - Tieto Banktech',             discipline: 'UX Designer',  seniority: 'Mid',    postedAt: '2026-05-18' },
  { id: 'visma-oslo-ux-ui-designer',                          firmId: 'visma-oslo',             title: 'UX/UI Designer',                              discipline: 'UX Designer',  seniority: 'Mid',    postedAt: '2026-05-18' },
  { id: 'cognizant-london-senior-ux-designer',                firmId: 'cognizant-london',       title: 'Senior UX Designer',                          discipline: 'UX Designer',  seniority: 'Senior', postedAt: '2026-05-18' },
  { id: 'cognizant-newyork-ux-designer',                      firmId: 'cognizant-newyork',      title: 'UX Designer',                                 discipline: 'UX Designer',  seniority: 'Mid',    postedAt: '2026-05-18' },
  { id: 'infosys-wongdoody-london-ux-lead',                   firmId: 'infosys-wongdoody-london', title: 'UX Lead',                                  discipline: 'UX Designer',  seniority: 'Lead',   postedAt: '2025-11-12' },
  { id: 'infosys-wongdoody-london-senior-ux-designer',        firmId: 'infosys-wongdoody-london', title: 'Senior UX Designer',                       discipline: 'UX Designer',  seniority: 'Senior', postedAt: '2026-05-18' },
  { id: 'infosys-wongdoody-london-creative-director-visual-design', firmId: 'infosys-wongdoody-london', title: 'Creative Director - Visual Design',  discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-05-18' },

  // --- Global enterprise consultancies (Band B) ---
  { id: 'accenture-song-london-ux-designer',                  firmId: 'accenture-song-london',  title: 'UX Designer',                                 discipline: 'UX Designer',        seniority: 'Mid',    postedAt: '2026-05-18' },
  { id: 'accenture-song-dublin-design-system-specialist-ux-ui', firmId: 'accenture-song-dublin', title: 'Design System Specialist - UX/UI',           discipline: 'UX Designer',        seniority: 'Senior', postedAt: '2026-05-04' },
  { id: 'deloitte-digital-london-senior-user-experience-designer', firmId: 'deloitte-digital-london', title: 'Senior User Experience Designer',       discipline: 'UX Designer',        seniority: 'Senior', postedAt: '2026-05-18' },
  { id: 'deloitte-digital-london-ux-designer-consultant',     firmId: 'deloitte-digital-london',title: 'UX Designer - Consultant',                    discipline: 'UX Designer',        seniority: 'Mid',    postedAt: '2026-05-18' },
  { id: 'frog-london-senior-brand-designer',                   firmId: 'frog-london',           title: 'Senior Brand Designer',                       discipline: 'Brand Designer',     seniority: 'Senior', postedAt: '2026-05-18' },
  { id: 'frog-london-brand-designer',                          firmId: 'frog-london',           title: 'Brand Designer',                              discipline: 'Brand Designer',     seniority: 'Mid',    postedAt: '2026-02-18' },
  { id: 'frog-munich-senior-experience-designer',              firmId: 'frog-munich',           title: 'Senior Experience Designer',                  discipline: 'UX Designer',        seniority: 'Senior', postedAt: '2026-02-24' },
  { id: 'publicis-sapient-london-senior-ux-designer',          firmId: 'publicis-sapient-london', title: 'Senior UX Designer',                       discipline: 'UX Designer',        seniority: 'Senior', postedAt: '2026-05-18' },
  { id: 'publicis-sapient-london-ui-designer',                 firmId: 'publicis-sapient-london', title: 'UI Designer',                              discipline: 'UI Designer',        seniority: 'Mid',    postedAt: '2026-05-18' },
  { id: 'ey-doberman-stockholm-ux-designer',                   firmId: 'ey-doberman-stockholm', title: 'UX Designer',                                 discipline: 'UX Designer',        seniority: 'Mid',    postedAt: '2026-05-18' },
  { id: 'ey-doberman-stockholm-ux-design-lead',                firmId: 'ey-doberman-stockholm', title: 'UX Design Lead',                              discipline: 'UX Designer',        seniority: 'Lead',   postedAt: '2026-05-18' },
  { id: 'capgemini-invent-paris-frog-experience-designer',     firmId: 'capgemini-invent-paris', title: 'frog - Experience Designer',                 discipline: 'UX Designer',        seniority: 'Mid',    postedAt: '2026-05-18' },
  { id: 'capgemini-invent-paris-frog-visual-designer-junior',  firmId: 'capgemini-invent-paris', title: 'frog - Visual Designer Junior',              discipline: 'Visual Designer',    seniority: 'Junior', postedAt: '2026-05-18' },
  { id: 'sopra-steria-paris-ux-ui-designer-confirme-sbs',      firmId: 'sopra-steria-paris',    title: 'UX/UI Designer confirme - SBS',               discipline: 'UX Designer',        seniority: 'Senior', postedAt: '2026-05-18' },
  { id: 'sopra-steria-paris-ux-ui-designer-experimente-bl-solutions', firmId: 'sopra-steria-paris', title: 'UX/UI Designer experimente - BL Solutions', discipline: 'UX Designer',   seniority: 'Senior', postedAt: '2026-05-18' },

  // --- Cinode customer roster ---
  { id: 'consid-senior-ux-writer-content-designer',  firmId: 'consid',   title: 'Senior UX-writer / Content Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-18' },
  { id: 'forefront-ux-designer-malmo',               firmId: 'forefront', title: 'UX Designer (Malmo)',                discipline: 'UX Designer', seniority: 'Mid',    postedAt: '2026-05-18' },
  { id: 'forefront-ux-designer-linkoping',           firmId: 'forefront', title: 'UX Designer (Linkoping)',            discipline: 'UX Designer', seniority: 'Mid',    postedAt: '2026-05-18' },
  { id: 'hm-art-director',                           firmId: 'hm',        title: 'Art Director',                      discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-05-18' },
  { id: 'hm-ux-designer',                            firmId: 'hm',        title: 'UX Designer',                       discipline: 'UX Designer',  seniority: 'Mid',    postedAt: '2026-05-18' },
  { id: 'hm-design-system-manager',                  firmId: 'hm',        title: 'Design System Manager',             discipline: 'UI Designer',  seniority: 'Lead',   postedAt: '2026-05-18' },
  { id: 'castra-ux-designer',                        firmId: 'castra',    title: 'UX Designer',                       discipline: 'UX Designer',  seniority: 'Senior', postedAt: '2025-03-21' },
  { id: 'castra-ui-designer',                        firmId: 'castra',    title: 'UI Designer',                       discipline: 'UI Designer',  seniority: 'Mid',    postedAt: '2026-05-18' },
  { id: 'softhouse-ux-designer',                     firmId: 'softhouse', title: 'UX Designer',                       discipline: 'UX Designer',  seniority: 'Mid',    postedAt: '2026-05-18' },
];
