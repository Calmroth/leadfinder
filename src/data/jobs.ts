import type { Discipline, Seniority } from './taxonomy';

/** ISO date stamped by the jobs-refresher pipeline on each successful run.
 *  Surfaced in the app footer so users can see how fresh the listings are.
 *  Rewritten in-place by the refresh script; do not edit by hand. */
export const JOBS_LAST_UPDATED = '2026-05-26';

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

  // ── Stockholm – design studios ─────────────────────────────────────────
  { id: 'north-kingdom-designer', firmId: 'north-kingdom', title: 'Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-26' },
  { id: 'acne-junior-digital-designer', firmId: 'acne', title: 'Junior Digital Designer', discipline: 'Visual Designer', seniority: 'Junior', postedAt: '2026-05-26' },
  { id: 'acne-e-commerce-designer', firmId: 'acne', title: 'E-Commerce Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-03-04' },
  { id: 'snask-designer', firmId: 'snask', title: 'Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-05-26' },
  { id: 'bvd-3d-motion-designer', firmId: 'bvd', title: '3D & Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-05-26' },
  { id: 'bvd-motion-designer', firmId: 'bvd', title: 'Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-05-26' },
  { id: 'kurppa-hosk-packaging-industrial-designer', firmId: 'kurppa-hosk', title: 'Packaging/Industrial Designer', discipline: 'Industrial Designer', seniority: 'Mid', postedAt: '2026-05-26' },
  { id: 'goodbye-kansas-senior-character-creature-artist', firmId: 'goodbye-kansas', title: 'Senior Character & Creature Artist', discipline: '3D Artist', seniority: 'Senior', postedAt: '2026-05-26' },

  // ── Helsinki – design studios ──────────────────────────────────────────
  // kurppa.fi unreachable; keeping existing entry
  { id: 'j-11', firmId: 'kurppa', title: 'Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: daysAgo(5) },

  // ── Oslo – design studios ──────────────────────────────────────────────
  { id: 'bakken-baeck-lead-product-designer', firmId: 'bakken-baeck', title: 'Lead Product Designer', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-05-26' },
  { id: 'bakken-baeck-senior-brand-designer', firmId: 'bakken-baeck', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-26' },
  { id: 'bakken-baeck-creative-lead', firmId: 'bakken-baeck', title: 'Creative Lead', discipline: 'Art Director', seniority: 'Lead', postedAt: '2026-05-26' },
  { id: 'bakken-baeck-digital-design-lead', firmId: 'bakken-baeck', title: 'Digital Design Lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-05-26' },
  { id: 'bakken-baeck-senior-motion-designer', firmId: 'bakken-baeck', title: 'Senior Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-05-26' },

  // ── Copenhagen – design studios ────────────────────────────────────────
  { id: 'kontrapunkt-concept-designer', firmId: 'kontrapunkt', title: 'Concept Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-26' },
  { id: 'kontrapunkt-motion-designer', firmId: 'kontrapunkt', title: 'Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-05-26' },

  // ── London – design studios ────────────────────────────────────────────
  { id: 'pentagram-mid-weight-designer', firmId: 'pentagram', title: 'Mid-weight Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-01-26' },
  { id: 'wolff-olins-senior-motion-designer', firmId: 'wolff-olins', title: 'Senior Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-05-26' },
  { id: 'wolff-olins-senior-designer', firmId: 'wolff-olins', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-26' },
  { id: 'wolff-olins-creative-director', firmId: 'wolff-olins', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-26' },
  { id: 'wolff-olins-design-director', firmId: 'wolff-olins', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-26' },
  { id: 'dn-co-senior-brand-and-motion-designer', firmId: 'dn-co', title: 'Senior Brand and Motion Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-26' },

  // ── Germany – design studios ───────────────────────────────────────────
  { id: 'mutabor-junior-art-director-digital', firmId: 'mutabor', title: 'Junior Art Director Digital', discipline: 'Art Director', seniority: 'Junior', postedAt: '2026-05-26' },
  { id: 'mutabor-art-director-corporate-identity', firmId: 'mutabor', title: 'Art Director Corporate Identity', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-05-26' },
  { id: 'mutabor-art-director-design', firmId: 'mutabor', title: 'Art Director Design', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-05-26' },
  { id: 'mutabor-art-director-interior-design-retail-design', firmId: 'mutabor', title: 'Art Director Interior Design / Retail Design', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-05-26' },
  { id: 'mutabor-senior-motion-designer', firmId: 'mutabor', title: 'Senior Motion Designer', discipline: 'Motion Designer', seniority: 'Senior', postedAt: '2026-05-26' },
  { id: 'mutabor-design-director', firmId: 'mutabor', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-26' },
  { id: 'edenspiekermann-senior-ui-ux-designer', firmId: 'edenspiekermann', title: 'Senior UI/UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-26' },
  { id: 'edenspiekermann-ui-ux-designer-berlin', firmId: 'edenspiekermann', title: 'UI/UX Designer (Berlin)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-26' },
  { id: 'edenspiekermann-ui-ux-designer-leipzig', firmId: 'edenspiekermann', title: 'UI/UX Designer (Leipzig)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-26' },
  { id: 'edenspiekermann-senior-brand-visual-designer', firmId: 'edenspiekermann', title: 'Senior Brand / Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-26' },
  { id: 'edenspiekermann-senior-designer', firmId: 'edenspiekermann', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-26' },
  { id: 'edenspiekermann-senior-interaction-designer', firmId: 'edenspiekermann', title: 'Senior Interaction Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-26' },

  // ── Netherlands – design studios ───────────────────────────────────────
  { id: 'random-studio-medior-graphic-designer', firmId: 'random-studio', title: 'Medior Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-05-26' },
  { id: 'random-studio-senior-creative-lead', firmId: 'random-studio', title: 'Senior Creative Lead', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-26' },

  // ── Iceland – design studios (ueno unreachable; keeping existing entry) ─
  { id: 'j-45', firmId: 'ueno', title: 'Senior UI Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: hoursAgo(145) },

  // ── New York – design studios ──────────────────────────────────────────
  { id: 'collins-senior-designer', firmId: 'collins', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-26' },
  { id: 'mother-design-senior-branding-designer', firmId: 'mother-design', title: 'Senior Branding Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-26' },
  { id: 'mother-design-creative-director', firmId: 'mother-design', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-26' },
  { id: 'gretel-senior-designer', firmId: 'gretel', title: 'Senior Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-05-26' },
  { id: 'gretel-mid-level-designer', firmId: 'gretel', title: 'Mid Level Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-05-26' },

  // ── Portland / San Francisco – design studios ──────────────────────────
  { id: 'instrument-senior-designer-web-brand', firmId: 'instrument', title: 'Senior Designer, Web + Brand', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-26' },

  // ── Canada – design studios ────────────────────────────────────────────
  { id: 'metalab-product-designer', firmId: 'metalab', title: 'Product Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-26' },
  { id: 'metalab-senior-product-designer', firmId: 'metalab', title: 'Senior Product Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-26' },
  { id: 'metalab-principal-product-designer', firmId: 'metalab', title: 'Principal Product Designer', discipline: 'UX Designer', seniority: 'Principal', postedAt: '2026-05-26' },
  { id: 'metalab-design-lead', firmId: 'metalab', title: 'Design Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-05-26' },
  { id: 'metalab-brand-designer', firmId: 'metalab', title: 'Brand Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-05-26' },
  { id: 'metalab-principal-brand-designer', firmId: 'metalab', title: 'Principal Brand Designer', discipline: 'Brand Designer', seniority: 'Principal', postedAt: '2026-05-26' },
  { id: 'metalab-ai-native-product-designer', firmId: 'metalab', title: 'AI Native Product Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-26' },
  { id: 'metalab-executive-design-director', firmId: 'metalab', title: 'Executive Design Director (Brand, Product & Experience)', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-02-23' },
  { id: 'sid-lee-art-director', firmId: 'sid-lee', title: 'Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2025-08-08' },
  { id: 'sid-lee-senior-art-director-mat-leave', firmId: 'sid-lee', title: 'Senior Art Director (Mat Leave Contract, 1 year)', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-05-26' },
  { id: 'sid-lee-directeur-artistique-art-director', firmId: 'sid-lee', title: 'Directeur.trice artistique - Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-05-26' },
  { id: 'sid-lee-directeur-artistique-senior-art-director', firmId: 'sid-lee', title: 'Directeur.trice Artistique Senior - Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-05-26' },
  { id: 'sid-lee-creative-team-art-director', firmId: 'sid-lee', title: 'Creative Team (Art Director)', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-04-13' },
  { id: 'sid-lee-creative-director-ny', firmId: 'sid-lee', title: 'Creative Director, NY', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-26' },

  // ── Australia – design studios ─────────────────────────────────────────
  { id: 'method-senior-product-designer', firmId: 'method', title: 'Senior Product Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-26' },
  { id: 'for-the-people-design-director', firmId: 'for-the-people', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-05-26' },

  // ── Switzerland – design studios ───────────────────────────────────────
  { id: 'frontify-creative-senior-product-designer', firmId: 'frontify-creative', title: 'Senior Product Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-26' },
  { id: 'frontify-creative-senior-designer', firmId: 'frontify-creative', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-26' },

  // ── Nordic IT consultancies (Band C) ───────────────────────────────────
  { id: 'afry-stockholm-ux-ui-designer', firmId: 'afry-stockholm', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-26' },
  { id: 'knowit-stockholm-ux-designer', firmId: 'knowit-stockholm', title: 'UX-designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-26' },
  { id: 'knowit-oslo-senior-ux-designere', firmId: 'knowit-oslo', title: 'Senior UX-Designere til innovative og samfunnsnyttige løsninger', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-26' },
  { id: 'tietoevry-helsinki-junior-ux-designer-tietoevry-create', firmId: 'tietoevry-helsinki', title: 'Junior UX Designer - Tietoevry Create (m/f/d)', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-05-26' },
  { id: 'tietoevry-stockholm-ux-ui-designer-tieto-banktech', firmId: 'tietoevry-stockholm', title: 'UX/UI Designer - Tieto Banktech (m/f/d)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-03-01' },
  { id: 'tietoevry-stockholm-senior-ux-ui-designer-tietoevry-tech', firmId: 'tietoevry-stockholm', title: 'Senior UX/UI Designer - Tietoevry Tech Services Sweden', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-26' },
  { id: 'cognizant-london-senior-product-designer', firmId: 'cognizant-london', title: 'Senior Product Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-26' },
  { id: 'infosys-wongdoody-london-ux-director', firmId: 'infosys-wongdoody-london', title: 'UX Director', discipline: 'UX Designer', seniority: 'Head of', postedAt: '2026-01-13' },
  { id: 'infosys-wongdoody-london-ux-lead', firmId: 'infosys-wongdoody-london', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2025-11-12' },
  { id: 'infosys-wongdoody-london-ux-user-experience-designer-snr', firmId: 'infosys-wongdoody-london', title: '(UX) User Experience Designer, Snr.', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-26' },

  // ── Global enterprise consultancies (Band B) ───────────────────────────
  { id: 'accenture-song-london-brand-campaign-junior-product-designer', firmId: 'accenture-song-london', title: 'Brand Campaign Junior Product Designer', discipline: 'UI Designer', seniority: 'Junior', postedAt: '2026-05-26' },
  { id: 'accenture-song-london-brand-campaign-midweight-product-designer', firmId: 'accenture-song-london', title: 'Brand Campaign Midweight Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-26' },
  { id: 'accenture-song-dublin-design-system-specialist-ux-ui', firmId: 'accenture-song-dublin', title: 'Design System Specialist - UX/UI', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-26' },
  { id: 'ideo-sanfrancisco-senior-visual-communication-designer', firmId: 'ideo-sanfrancisco', title: 'Senior Visual Communication Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-02-05' },
  { id: 'ideo-sanfrancisco-senior-industrial-designer', firmId: 'ideo-sanfrancisco', title: 'Senior Industrial Designer', discipline: 'Industrial Designer', seniority: 'Senior', postedAt: '2026-05-26' },
  { id: 'ideo-tokyo-interaction-designer', firmId: 'ideo-tokyo', title: 'Interaction Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-03-25' },
  { id: 'deloitte-digital-london-ux-designer-consultant', firmId: 'deloitte-digital-london', title: 'Deloitte Digital UX Designer - Consultant', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-26' },
  { id: 'deloitte-digital-newyork-senior-ux-designer', firmId: 'deloitte-digital-newyork', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-26' },
  { id: 'frog-munich-senior-experience-designer', firmId: 'frog-munich', title: 'Senior Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-26' },
  { id: 'frog-london-midweight-product-designer', firmId: 'frog-london', title: 'Midweight Product Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-26' },
  { id: 'ibm-ix-newyork-senior-ux-designer-ibm-ix', firmId: 'ibm-ix-newyork', title: 'Senior UX Designer IBM iX', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-26' },
  { id: 'publicis-sapient-london-senior-ux-designer', firmId: 'publicis-sapient-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-26' },
  { id: 'ey-doberman-newyork-studio-experience-designer-senior', firmId: 'ey-doberman-newyork', title: 'Studio+ Experience Designer, Senior - UX/UI', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-04-15' },
  { id: 'ey-doberman-newyork-studio-experience-design-director', firmId: 'ey-doberman-newyork', title: 'Studio+ Experience Design Director, Manager - UX/UI', discipline: 'UX Designer', seniority: 'Head of', postedAt: '2026-05-26' },
  { id: 'capgemini-invent-paris-frog-experience-designer', firmId: 'capgemini-invent-paris', title: 'frog - Experience Designer - Paris', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-26' },
  { id: 'sopra-steria-paris-cdi-ux-ui-designer-confirme-sbs', firmId: 'sopra-steria-paris', title: 'CDI - UX/UI Designer - confirmé - SBS - Paris', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-26' },
  { id: 'sopra-steria-paris-ux-ui-designer-confirme-editeur', firmId: 'sopra-steria-paris', title: 'UX/UI Designer confirmé/e - Editeur de logiciels - Ile-de-France', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-26' },

  // ── Cinode customer roster ─────────────────────────────────────────────
  { id: 'hiq-ui-designer', firmId: 'hiq', title: 'UI-Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-26' },
  { id: 'hiq-ux-designer', firmId: 'hiq', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-26' },
  { id: 'twoday-senior-ux-designer', firmId: 'twoday', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-01-11' },
  { id: 'twoday-ux-designer', firmId: 'twoday', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-26' },
  { id: 'nitor-senior-ux-designer', firmId: 'nitor', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-26' },
  { id: 'nitor-senior-digital-designer', firmId: 'nitor', title: 'Senior Digital Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-05-26' },
  { id: 'telia-service-designer', firmId: 'telia', title: 'Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-03-13' },
  { id: 'telia-ux-ui-designer', firmId: 'telia', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-26' },
  { id: 'telia-ux-designer', firmId: 'telia', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-26' },
  { id: 'telia-senior-ux-designer', firmId: 'telia', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-26' },
  { id: 'knightec-senior-service-designer', firmId: 'knightec', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2025-07-01' },
  { id: 'knightec-service-designer', firmId: 'knightec', title: 'Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-03-11' },
  { id: 'knightec-senior-interaktionsdesigner', firmId: 'knightec', title: 'Senior Interaktionsdesigner', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-04-08' },
  { id: 'prevas-ux-designer', firmId: 'prevas', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-26' },
  { id: 'hm-senior-product-designer', firmId: 'hm', title: 'Senior Product Designer to H&M Group', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-26' },
  { id: 'hm-competence-lead-experience-design', firmId: 'hm', title: 'Competence Lead Experience Design to H&M Group', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-05-26' },
  { id: 'hm-service-designer', firmId: 'hm', title: 'Service Designer to Innovation & Incubation, H&M Group', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-26' },
  { id: 'hm-design-system-manager', firmId: 'hm', title: 'Design System Manager', discipline: 'UI Designer', seniority: 'Head of', postedAt: '2026-05-26' },
  { id: 'hm-digital-experience-designer', firmId: 'hm', title: 'Digital Experience Designer (UX) to H&M Group', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-26' },
  { id: 'forefront-ux-designer', firmId: 'forefront', title: 'UX-designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-05-26' },
  { id: 'castra-erfaren-ux-designer', firmId: 'castra', title: 'Vi söker en erfaren UX-designer!', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2025-03-21' },
  { id: 'castra-ux-designer-distans', firmId: 'castra', title: 'UX-designer Distans Castra Mellansverige', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2025-06-17' },
  { id: 'softhouse-ux-ui-designer-smaland', firmId: 'softhouse', title: 'UX/UI-designer till Softhouse Småland', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2025-01-08' },
];
