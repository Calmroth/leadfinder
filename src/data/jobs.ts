import type { Discipline, Seniority } from './taxonomy';

/** ISO date stamped by the jobs-refresher pipeline on each successful run.
 *  Surfaced in the app footer so users can see how fresh the listings are.
 *  Rewritten in-place by the refresh script; do not edit by hand. */
export const JOBS_LAST_UPDATED = '2026-06-27';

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
  // Live-scraped — 2026-06-27 refresh
  // ----------------------------------------------------------------

  // North Kingdom (Stockholm) — new
  { id: 'north-kingdom-designer', firmId: 'north-kingdom', title: 'Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-27' },

  // ACNE Studios (Stockholm) — new
  { id: 'acne-junior-digital-designer', firmId: 'acne', title: 'Junior Digital Designer', discipline: 'UI Designer', seniority: 'Junior', postedAt: '2026-06-27' },

  // BVD (Stockholm) — discipline updated on 3D & Motion entry
  { id: 'bvd-we-are-hiring-motion-designer', firmId: 'bvd', title: 'Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-27' },
  { id: 'bvd-we-are-hiring-3d-motion-designer', firmId: 'bvd', title: '3D & Motion Designer', discipline: 'Motion Designer', seniority: 'Mid', postedAt: '2026-06-27' },

  // Kurppa Hosk (Stockholm) — Packaging/Industrial new; Senior Brand removed
  { id: 'kurppa-hosk-junior-brand-designer', firmId: 'kurppa-hosk', title: 'Junior Brand Designer', discipline: 'Brand Designer', seniority: 'Junior', postedAt: '2026-06-27' },
  { id: 'kurppa-hosk-packaging-industrial-designer', firmId: 'kurppa-hosk', title: 'Packaging/Industrial Designer', discipline: 'Industrial Designer', seniority: 'Mid', postedAt: '2025-11-10' },

  // Goodbye Kansas (Stockholm) — new
  { id: 'goodbye-kansas-facial-modeling-artist', firmId: 'goodbye-kansas', title: 'Facial Modeling Artist', discipline: '3D Artist', seniority: 'Junior', postedAt: '2026-06-27' },

  // Bakken & Bæck (Oslo) — Design Director new; Product Designer keeps 2026-06-09 (scraped date older)
  { id: 'bakken-baeck-product-designer', firmId: 'bakken-baeck', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },
  { id: 'bakken-baeck-lead-product-designer', firmId: 'bakken-baeck', title: 'Lead Product Designer', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-06-27' },
  { id: 'bakken-baeck-senior-brand-designer', firmId: 'bakken-baeck', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'bakken-baeck-design-director-digital', firmId: 'bakken-baeck', title: 'Design Director — Digital', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-03-10' },

  // Kontrapunkt (Copenhagen) — new
  { id: 'kontrapunkt-concept-designer', firmId: 'kontrapunkt', title: 'Concept Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-06-27' },

  // Wolff Olins (London / New York) — all new
  { id: 'wolff-olins-senior-designer', firmId: 'wolff-olins', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'wolff-olins-associate-creative-director', firmId: 'wolff-olins', title: 'Associate Creative Director', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-06-27' },
  { id: 'wolff-olins-design-director', firmId: 'wolff-olins', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-27' },
  { id: 'wolff-olins-creative-director', firmId: 'wolff-olins', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-27' },

  // DN&CO (London) — all new
  { id: 'dn-co-senior-brand-and-motion-designer', firmId: 'dn-co', title: 'Senior Brand and Motion Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'dn-co-design-director', firmId: 'dn-co', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-27' },

  // Moving Brands (London) — new
  { id: 'moving-brands-designer', firmId: 'moving-brands', title: 'Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-27' },

  // Mutabor (Hamburg) — 3 Art Directors kept; 3 Creative Director roles new; Art Director Corp. Id removed
  { id: 'mutabor-art-director-interior-design-retail-design-f-m-d', firmId: 'mutabor', title: 'Art Director Interior Design / Retail Design (f/m/d)', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-27' },
  { id: 'mutabor-art-director-design-f-m-d', firmId: 'mutabor', title: 'Art Director Design (f/m/d)', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-27' },
  { id: 'mutabor-junior-art-director-digital-f-m-d', firmId: 'mutabor', title: 'Junior Art Director Digital (f/m/d)', discipline: 'Art Director', seniority: 'Junior', postedAt: '2026-06-27' },
  { id: 'mutabor-design-director-f-m-d', firmId: 'mutabor', title: 'Design Director (f/m/d)', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-27' },
  { id: 'mutabor-creative-director-identity-m-w-d', firmId: 'mutabor', title: 'Creative Director Identity (m/w/d)', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'mutabor-creative-director-fmcg-m-w-d', firmId: 'mutabor', title: 'Creative Director (m/w/d) – Schwerpunkt FMCG', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-27' },

  // Edenspiekermann (Berlin / Amsterdam) — roster replaced (8 new roles)
  { id: 'edenspiekermann-design-director-all-genders', firmId: 'edenspiekermann', title: 'Design Director (all genders)', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-27' },
  { id: 'edenspiekermann-senior-brand-visual-designer-m-f-x', firmId: 'edenspiekermann', title: 'Senior Brand / Visual Designer (m/f/x)', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'edenspiekermann-senior-ui-ux-designer-m-f-x', firmId: 'edenspiekermann', title: 'Senior UI/UX Designer (m/f/x)', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'edenspiekermann-senior-interaction-designer', firmId: 'edenspiekermann', title: 'Senior Interaction Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'edenspiekermann-senior-conceptual-visual-designer', firmId: 'edenspiekermann', title: 'Senior Conceptual Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'edenspiekermann-senior-designer-m-f-d', firmId: 'edenspiekermann', title: 'Senior Designer (m/f/d)', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'edenspiekermann-ui-ux-designer-m-f-x', firmId: 'edenspiekermann', title: 'UI/UX Designer (m/f/x)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-27' },
  { id: 'edenspiekermann-digital-visual-designer', firmId: 'edenspiekermann', title: 'Digital Visual Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-27' },

  // Random Studio (Amsterdam) — Senior Spatial Designer new
  { id: 'random-studio-creative-lead', firmId: 'random-studio', title: 'Creative Lead', discipline: 'Creative Director', seniority: 'Lead', postedAt: '2026-06-27' },
  { id: 'random-studio-ux-lead', firmId: 'random-studio', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-27' },
  { id: 'random-studio-senior-spatial-designer', firmId: 'random-studio', title: 'Senior Spatial Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'random-studio-medior-graphic-designer', firmId: 'random-studio', title: 'Medior Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-27' },

  // Collins (New York)
  { id: 'collins-senior-designer-ny-sf', firmId: 'collins', title: 'Senior Designer / NY + SF', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-27' },

  // Mother Design — Creative Director removed
  { id: 'mother-design-senior-branding-designer-london', firmId: 'mother-design', title: 'Senior Branding Designer - London', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-27' },

  // Gretel (New York) — titles simplified
  { id: 'gretel-senior-designer', firmId: 'gretel', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'gretel-designer', firmId: 'gretel', title: 'Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-27' },

  // Instrument (Portland) — Associate Design Director discipline updated
  { id: 'instrument-creative-director', firmId: 'instrument', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'instrument-associate-creative-director', firmId: 'instrument', title: 'Associate Creative Director', discipline: 'Creative Director', seniority: 'Junior', postedAt: '2026-06-27' },
  { id: 'instrument-associate-design-director-contract', firmId: 'instrument', title: 'Associate Design Director (Contract)', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-06-27' },
  { id: 'instrument-brand-visual-designer-join-our-freelance-roster', firmId: 'instrument', title: 'Brand/Visual Designer (Join Our Freelance Roster)', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-27' },

  // MetaLab (Victoria, Canada) — roster rebuilt (9 roles)
  { id: 'metalab-executive-design-director-brand-product-experience', firmId: 'metalab', title: 'Executive Design Director (Brand, Product & Experience)', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-27' },
  { id: 'metalab-principal-product-designer', firmId: 'metalab', title: 'Principal Product Designer', discipline: 'UX Designer', seniority: 'Principal', postedAt: '2026-06-27' },
  { id: 'metalab-senior-product-designer', firmId: 'metalab', title: 'Senior Product Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'metalab-product-designer', firmId: 'metalab', title: 'Product Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-27' },
  { id: 'metalab-principal-brand-designer', firmId: 'metalab', title: 'Principal Brand Designer', discipline: 'Brand Designer', seniority: 'Principal', postedAt: '2026-06-27' },
  { id: 'metalab-brand-designer', firmId: 'metalab', title: 'Brand Designer', discipline: 'Brand Designer', seniority: 'Mid', postedAt: '2026-06-27' },
  { id: 'metalab-senior-brand-designer-marketing', firmId: 'metalab', title: 'Senior Brand Designer (Marketing)', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'metalab-ai-native-sr-product-designer', firmId: 'metalab', title: 'AI Native Sr. Product Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-05-21' },
  { id: 'metalab-design-specialist-studio', firmId: 'metalab', title: 'Design Specialist, Studio', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-27' },

  // Sid Lee (Montreal) — reduced to 6 roles
  { id: 'sid-lee-directeur-trice-artistique-senior-senior-art-director', firmId: 'sid-lee', title: 'Directeur.trice Artistique Senior - Senior Art Director', discipline: 'Art Director', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'sid-lee-creative-director-ny', firmId: 'sid-lee', title: 'Creative Director, NY', discipline: 'Creative Director', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'sid-lee-art-director', firmId: 'sid-lee', title: 'Art Director', discipline: 'Art Director', seniority: 'Mid', postedAt: '2026-06-27' },
  { id: 'sid-lee-designer-ui-ui-designer', firmId: 'sid-lee', title: 'Designer UI - UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-27' },
  { id: 'sid-lee-designer-graphique-graphic-designer', firmId: 'sid-lee', title: 'Designer Graphique - Graphic Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-27' },
  { id: 'sid-lee-junior-creative-team', firmId: 'sid-lee', title: 'Junior Creative Team', discipline: 'Art Director', seniority: 'Junior', postedAt: '2026-06-27' },

  // Method (San Francisco) — new firm entry
  { id: 'method-senior-product-designer', firmId: 'method', title: 'Senior Product Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-27' },

  // For The People (Sydney) — discipline + seniority updated
  { id: 'for-the-people-design-director', firmId: 'for-the-people', title: 'Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-27' },

  // Frontify Creative (St. Gallen) — all new
  { id: 'frontify-creative-senior-designer', firmId: 'frontify-creative', title: 'Senior Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'frontify-creative-principal-product-designer-guidelines-finder', firmId: 'frontify-creative', title: 'Principal Product Designer - Group Guidelines & Finder', discipline: 'UX Designer', seniority: 'Principal', postedAt: '2026-06-27' },
  { id: 'frontify-creative-principal-product-designer-design-systems', firmId: 'frontify-creative', title: 'Principal Product Designer - Design Systems', discipline: 'UX Designer', seniority: 'Principal', postedAt: '2026-06-27' },
  { id: 'frontify-creative-senior-product-designer', firmId: 'frontify-creative', title: 'Senior Product Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'frontify-creative-director-product-design', firmId: 'frontify-creative', title: 'Director, Product Design', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-27' },

  // AFRY (Sweden) — Stockholm title updated
  { id: 'afry-stockholm-ux-ui-designer-stockholm', firmId: 'afry-stockholm', title: 'UX/UI Designer Stockholm', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-27' },
  { id: 'afry-gothenburg-experienced-visualization-and-graphical-designer-lead', firmId: 'afry-gothenburg', title: 'Experienced Visualization and Graphical Designer lead', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-05-22' },

  // Nexer Group (Gothenburg) — postedAt updated
  { id: 'nexer-gothenburg-erfaren-service-designer-till-nexer-maverick', firmId: 'nexer-gothenburg', title: 'Erfaren Service Designer till Nexer Maverick', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-04-28' },

  // Tietoevry — Stockholm Senior new; Banktech discipline updated to UI Designer
  { id: 'tietoevry-helsinki-junior-ux-designer-tietoevry-create-m-f-d', firmId: 'tietoevry-helsinki', title: 'Junior UX Designer - Tietoevry Create (m/f/d)', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-06-27' },
  { id: 'tietoevry-stockholm-senior-ux-ui-designer-tech-services-sweden', firmId: 'tietoevry-stockholm', title: 'Senior UX/UI Designer - Tietoevry Tech Services Sweden', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'tietoevry-stockholm-ux-ui-designer-tieto-banktech-m-f-d', firmId: 'tietoevry-stockholm', title: 'UX/UI Designer - Tieto Banktech (m/f/d)', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-27' },

  // Cognizant — New York entry new
  { id: 'cognizant-london-senior-product-designer', firmId: 'cognizant-london', title: 'Senior Product Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'cognizant-newyork-digital-product-designer', firmId: 'cognizant-newyork', title: 'Digital Product Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-08' },

  // Infosys WongDoody (London) — UX Director + Product Designer new; Design Lead discipline updated
  { id: 'infosys-wongdoody-london-ux-lead', firmId: 'infosys-wongdoody-london', title: 'UX Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-27' },
  { id: 'infosys-wongdoody-london-ux-director', firmId: 'infosys-wongdoody-london', title: 'UX Director', discipline: 'UX Designer', seniority: 'Head of', postedAt: '2026-01-13' },
  { id: 'infosys-wongdoody-london-design-lead', firmId: 'infosys-wongdoody-london', title: 'Design Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-27' },
  { id: 'infosys-wongdoody-london-creative-director-visual-design', firmId: 'infosys-wongdoody-london', title: 'Creative Director - Visual Design', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-27' },
  { id: 'infosys-wongdoody-london-product-designer', firmId: 'infosys-wongdoody-london', title: 'Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-04-01' },

  // Accenture Song — London all new; Dublin keeps 2026-06-09 (scraped date older); Stockholm no jobs
  { id: 'accenture-song-london-junior-product-designer', firmId: 'accenture-song-london', title: 'Junior Product Designer', discipline: 'UI Designer', seniority: 'Junior', postedAt: '2026-05-19' },
  { id: 'accenture-song-london-digital-product-designer', firmId: 'accenture-song-london', title: 'Digital Product Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-05-19' },
  { id: 'accenture-song-london-product-design-lead', firmId: 'accenture-song-london', title: 'Product Design Lead', discipline: 'UI Designer', seniority: 'Lead', postedAt: '2026-06-27' },
  { id: 'accenture-song-london-service-design-consultant', firmId: 'accenture-song-london', title: 'Service Design Consultant', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-03-02' },
  { id: 'accenture-song-london-ux-designer-senior', firmId: 'accenture-song-london', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'accenture-song-london-ux-designer-mid', firmId: 'accenture-song-london', title: 'UX Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-06' },
  { id: 'accenture-song-dublin-design-system-specialist-ux-ui', firmId: 'accenture-song-dublin', title: 'Design System Specialist - UX/UI', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // Deloitte Digital — NYC 3 roles; London 4 roles; Stockholm unchanged
  { id: 'deloitte-digital-newyork-ux-ui-designer-consultant', firmId: 'deloitte-digital-newyork', title: 'UX/UI Designer – Consultant', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-27' },
  { id: 'deloitte-digital-newyork-ux-ui-design-lead-senior-consultant', firmId: 'deloitte-digital-newyork', title: 'UX/UI Design Lead Senior Consultant', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-27' },
  { id: 'deloitte-digital-newyork-senior-ux-designer-nyc', firmId: 'deloitte-digital-newyork', title: 'Senior UX Designer – NYC', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'deloitte-digital-london-senior-user-experience-designer', firmId: 'deloitte-digital-london', title: 'Senior User Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'deloitte-digital-london-creative-designer-consultant-to-manager', firmId: 'deloitte-digital-london', title: 'Deloitte Digital Creative Designer – Consultant to Manager', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-27' },
  { id: 'deloitte-digital-london-ux-designer-consultant', firmId: 'deloitte-digital-london', title: 'UX Designer – Consultant', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-27' },
  { id: 'deloitte-digital-london-experience-designer-service-designer-defence-security', firmId: 'deloitte-digital-london', title: 'Experience Designer / Service Designer – Senior Consultant', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'deloitte-digital-stockholm-ux-designer-to-deloitte-digital', firmId: 'deloitte-digital-stockholm', title: 'UX Designer to Deloitte Digital', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-02-20' },

  // IDEO — SF and London new; Tokyo Visual Interaction new
  { id: 'ideo-sanfrancisco-industrial-designer', firmId: 'ideo-sanfrancisco', title: 'Industrial Designer', discipline: 'Industrial Designer', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'ideo-sanfrancisco-senior-visual-communication-designer', firmId: 'ideo-sanfrancisco', title: 'Senior Visual Communication Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'ideo-london-communication-designer', firmId: 'ideo-london', title: 'Communication Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-27' },
  { id: 'ideo-tokyo-interaction-designer', firmId: 'ideo-tokyo', title: 'Interaction Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-27' },
  { id: 'ideo-tokyo-visual-interaction-designer-d4v', firmId: 'ideo-tokyo', title: 'Visual Interaction Designer (D4V)', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-27' },

  // McKinsey Design — NYC 5 roles; Stockholm new
  { id: 'mckinsey-design-newyork-senior-user-experience-designer', firmId: 'mckinsey-design-newyork', title: 'Senior User Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'mckinsey-design-newyork-design-lead', firmId: 'mckinsey-design-newyork', title: 'Design Lead', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2026-06-27' },
  { id: 'mckinsey-design-newyork-senior-experience-designer-mckinsey-digital', firmId: 'mckinsey-design-newyork', title: 'Senior Experience Designer – McKinsey Digital', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'mckinsey-design-newyork-digital-designer-ux-ui-build-by-mckinsey', firmId: 'mckinsey-design-newyork', title: 'Digital Designer (UX/UI) – Build by McKinsey', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-27' },
  { id: 'mckinsey-design-newyork-junior-experience-designer-mckinsey-digital', firmId: 'mckinsey-design-newyork', title: 'Junior Experience Designer – McKinsey Digital', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-06-27' },
  { id: 'mckinsey-design-stockholm-senior-designer-mckinsey-design', firmId: 'mckinsey-design-stockholm', title: 'Senior Designer – McKinsey Design', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-27' },

  // Designit — London 2 new; Munich role replaced
  { id: 'designit-london-senior-service-designer', firmId: 'designit-london', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'designit-london-strategic-design-director', firmId: 'designit-london', title: 'Strategic Design Director', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-27' },
  { id: 'designit-munich-digital-design-director-m-f-d', firmId: 'designit-munich', title: 'Digital Design Director (m/f/d)', discipline: 'Creative Director', seniority: 'Head of', postedAt: '2026-06-27' },

  // Frog Design — SF Sr. Design Technologist removed; London roster replaced; Munich Experience Designer new
  { id: 'frog-sanfrancisco-senior-visual-designer', firmId: 'frog-sanfrancisco', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'frog-sanfrancisco-senior-service-designer', firmId: 'frog-sanfrancisco', title: 'Senior Service Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'frog-london-creative-director', firmId: 'frog-london', title: 'Creative Director', discipline: 'Creative Director', seniority: 'Mid', postedAt: '2026-03-24' },
  { id: 'frog-london-midweight-public-sector-service-designer', firmId: 'frog-london', title: 'Midweight Public Sector Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-27' },
  { id: 'frog-london-senior-brand-designer', firmId: 'frog-london', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'frog-munich-senior-experience-designer', firmId: 'frog-munich', title: 'Senior Experience Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'frog-munich-experience-designer', firmId: 'frog-munich', title: 'Experience Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-27' },

  // IBM iX (New York) — discipline updated; Senior UX Designer new
  { id: 'ibm-ix-newyork-associate-designer-2026', firmId: 'ibm-ix-newyork', title: 'Associate Designer 2026', discipline: 'UX Designer', seniority: 'Junior', postedAt: '2026-06-27' },
  { id: 'ibm-ix-newyork-senior-ux-designer-ibm-ix', firmId: 'ibm-ix-newyork', title: 'Senior UX Designer, IBM iX', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-27' },

  // Publicis Sapient (London) — all new; New York no jobs
  { id: 'publicis-sapient-london-senior-ux-designer', firmId: 'publicis-sapient-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'publicis-sapient-london-experience-lead-visual-design', firmId: 'publicis-sapient-london', title: 'Experience Lead - Visual Design', discipline: 'Visual Designer', seniority: 'Lead', postedAt: '2026-06-27' },
  { id: 'publicis-sapient-london-ux-ui-designer-saas', firmId: 'publicis-sapient-london', title: 'UX/UI Designer - SaaS', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-27' },

  // Capgemini Invent Paris (frog) — all new
  { id: 'capgemini-invent-paris-frog-ui-designer-f-h', firmId: 'capgemini-invent-paris', title: 'frog – UI Designer F/H', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-27' },
  { id: 'capgemini-invent-paris-frog-senior-ux-designer-f-h', firmId: 'capgemini-invent-paris', title: 'frog – Senior UX Designer F/H', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'capgemini-invent-paris-experience-designer-ii', firmId: 'capgemini-invent-paris', title: 'Experience Designer II', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-27' },

  // Sopra Steria Paris — Lead UX and expérimenté(e) roles new
  { id: 'sopra-steria-paris-ux-ui-designer-confirme-editeur-logiciels-ile-de-france', firmId: 'sopra-steria-paris', title: 'UX/UI Designer confirmé/e – Editeur de logiciels – Ile-de-France', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'sopra-steria-paris-lead-ux-ui-designer-aeroline-ile-de-france', firmId: 'sopra-steria-paris', title: 'Lead UX/UI Designer – Aeroline – Île-de-France', discipline: 'UX Designer', seniority: 'Lead', postedAt: '2025-11-14' },
  { id: 'sopra-steria-paris-ux-ui-designer-experimente-bl-solutions-ile-de-france', firmId: 'sopra-steria-paris', title: 'UX/UI Designer expérimenté(e) – BL Solutions & Expertises – Île-de-France', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-27' },

  // Cinode / Nordic IT firms
  { id: 'consid-senior-ux-writer-content-designer', firmId: 'consid', title: 'Senior UX-writer / Content Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'consid-ux-ui-designer', firmId: 'consid', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-27' },
  { id: 'hiq-ux-ui-designer', firmId: 'hiq', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-27' },
  { id: 'twoday-ux-designer', firmId: 'twoday', title: 'UX designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-27' },
  { id: 'nitor-senior-ux-designer', firmId: 'nitor', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'nitor-senior-digital-designer', firmId: 'nitor', title: 'Senior Digital Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'telia-ux-ui-designer', firmId: 'telia', title: 'UX/UI Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-27' },
  { id: 'telia-ux-designer-halebop', firmId: 'telia', title: 'UX Designer - Halebop', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-27' },
  { id: 'knightec-senior-interaktionsdesigner', firmId: 'knightec', title: 'Senior Interaktionsdesigner', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'knightec-service-designer', firmId: 'knightec', title: 'Service Designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-27' },
  { id: 'fujitsu-tokyo-visual-designer', firmId: 'fujitsu-tokyo', title: 'Visual Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-27' },
  { id: 'hm-ux-ui-designer', firmId: 'hm', title: 'UX/UI Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-27' },
  { id: 'hm-ui-ux-designer', firmId: 'hm', title: 'UI/UX Designer', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-27' },
  { id: 'hm-digital-experience-designer', firmId: 'hm', title: 'Digital Experience Designer (UX)', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-27' },
  { id: 'forefront-ux-designer', firmId: 'forefront', title: 'UX-designer', discipline: 'UX Designer', seniority: 'Mid', postedAt: '2026-06-27' },
  { id: 'castra-senior-ux-designer', firmId: 'castra', title: 'Senior UX-designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-27' },
  { id: 'softhouse-ux-ui-designer-smaland', firmId: 'softhouse', title: 'UX/UI-designer till Softhouse Småland', discipline: 'UI Designer', seniority: 'Mid', postedAt: '2026-06-27' },

  // ----------------------------------------------------------------
  // Kept from previous refresh — careers pages unreachable on 2026-06-09
  // ----------------------------------------------------------------

  // latigre.net — no careers page found
  { id: 'j-32', firmId: 'la-tigre', title: 'Visual Designer', discipline: 'Visual Designer', seniority: 'Mid', postedAt: '2026-06-09' },

  // charactersf.com — site not accessible
  { id: 'j-40', firmId: 'character-sf', title: 'Senior Brand Designer', discipline: 'Brand Designer', seniority: 'Senior', postedAt: '2026-06-09' },

  // ueno.co — acquired by X, no active careers page
  { id: 'j-45', firmId: 'ueno', title: 'Senior UI Designer', discipline: 'UI Designer', seniority: 'Senior', postedAt: '2026-06-09' },

  // tcs.com — no TCS Interactive London design roles found
  { id: 'j-61', firmId: 'tcs-interactive-london', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },

  // doberman.co — site returns 403; no active design roles found
  { id: 'j-84', firmId: 'ey-doberman-stockholm', title: 'Senior Visual Designer', discipline: 'Visual Designer', seniority: 'Senior', postedAt: '2026-06-09' },
  { id: 'j-85', firmId: 'ey-doberman-newyork', title: 'Senior UX Designer', discipline: 'UX Designer', seniority: 'Senior', postedAt: '2026-06-09' },
];
