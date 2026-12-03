/**
 * All public website content, taken from the company brochure
 * (ABHYSHIV Engineering & Projects Pvt. Ltd.). Do not add claims, figures
 * or descriptions that are not in the brochure without company approval.
 */

export const COMPANY = {
  name: 'ABHYSHIV',
  legalName: 'ABHYSHIV Engineering & Projects Pvt. Ltd.',
  subName: 'Engineering & Projects Pvt. Ltd.',
  tagline: 'Engineering with Purpose. Power with Precision.',
  slogan: 'Find your best product with ABHYSHIV',
  email: 'sales@aeprojects.in',
  website: 'www.aeprojects.in',
  siteUrl: 'https://aeprojects.in',
} as const;

export const ABOUT = {
  intro:
    'ABHYSHIV Engineering & Projects Pvt. Ltd. is a multidisciplinary company specializing in Instrumentation, Automation, Electrical, and Mechanical works. We deliver customized industrial and laboratory solutions with a strong focus on turnkey execution, safety, and reliability.',
  services:
    'With real-time industry expertise, we provide end-to-end services from design, supply, installation, commissioning, calibration, to after-sales support across process industries, laboratories, plants, and automation environments. Committed to innovation and quality, we engineer solutions that ensure efficiency and customer satisfaction.',
  team:
    'Backed by 25 years of combined expertise, our skilled engineering team brings real-time experience in Instrumentation, Automation, Electrical, and Mechanical projects. With strong hands-on knowledge in turnkey execution, commissioning, calibration, and system integration, we deliver accurate, safe, and reliable solutions driven by innovation and quality.',
  mission:
    'To deliver reliable and innovative engineering solutions that enhance industrial performance while building long-term value for our clients through quality service and ethical practices.',
  vision:
    'To be a trusted partner and a leading engineering solutions provider recognized for expertise, innovation, and excellence across global industrial and laboratory projects.',
} as const;

export const DISCIPLINES = ['Instrumentation', 'Automation', 'Electrical', 'Mechanical'] as const;

export const SERVICE_STAGES = [
  'Design',
  'Supply',
  'Installation',
  'Commissioning',
  'Calibration',
  'After-sales support',
] as const;

export const CORE_COMPETENCIES = [
  'Industrial Instrumentation & Calibration',
  'Process & Factory Automation',
  'Electrical Installations, Power Systems & Fabrication Works',
  'Turnkey Laboratory Setup & Equipment Integration',
  'Annual Maintenance Contracts (AMC) & Service Support',
  'Customized Engineering Solutions',
] as const;

/** "We Deal In" strip from the brochure cover. */
export const BRANDS = [
  'HACH',
  'Adwa',
  'Aczet',
  'Tempo',
  'Thermo Fisher Scientific',
  'Riviera',
  'Borosil Scientific',
  'Wensar',
  'Labman',
  'Lutron',
] as const;

export interface EquipmentCategory {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  items: string[];
}

export const EQUIPMENT_CATEGORIES: EquipmentCategory[] = [
  {
    id: 'water-analysis',
    title: 'Water Analysis',
    image: '/images/brochure/water-lab.webp',
    imageAlt: 'Water analysis laboratory bench with meters and spectrophotometers',
    items: [
      'pH Meter',
      'Conductivity / TDS Meter',
      'Dissolved Oxygen Meter',
      'Turbidity Meter',
      'Colorimeter / Photometer',
      'Visible and UV Visible Spectrophotometers',
      'Ion Selective (ISE) Meter (Fluoride, Nitrate, Sodium, etc.)',
      'COD / Kjeldahl Digestion Apparatus',
      'COD Analyzer',
      'BOD Incubator',
      'BOD Analyzer (with DO Probes)',
      'TOC Analyzer',
      'Hot Plate / Magnetic Stirrers',
      'Ion Chromatography',
      'Digital Titrators',
      'Analytical Balance',
      'Millipore Water System',
      'AAS / GC / GC-MS',
      'ICP / ICP-OES / ICP-MS',
      'All General Equipment',
    ],
  },
  {
    id: 'oil-analysis',
    title: 'Oil Analysis',
    image: '/images/brochure/oil-lab.webp',
    imageAlt: 'Oil analysis laboratory with centrifuge and analysers',
    items: [
      'Viscosity Baths',
      'Laboratory Centrifuge',
      'Density Meter / Hydrometer Set',
      'Oil Content Analyser',
      'Oil Color Colorimeter',
      'Oxidation Stability Tester',
      'Sulphur Analyzer (XRF)',
      'Specific Gravity Meter',
      'Karl Fischer Moisture Titrator',
      'Dissolved Gas Analysis (DGA) System',
      'Automatic Potentiometric Titrator (TAN/TBN)',
      'Automatic Particle Counter',
      'Vacuum Filtration Assembly',
      'Flash Point Tester (Pensky-Martens / Abel Cup)',
      'Pour Point & Cloud Point Apparatus',
    ],
  },
  {
    id: 'bacteriology-lab',
    title: 'Bacteriology Lab',
    image: '/images/brochure/bacteriology.webp',
    imageAlt: 'Bacteriology laboratory with microscopes and culture plates',
    items: [
      'Laminar Air Flow Unit',
      'Autoclave',
      'Bacteriological Incubator',
      'Hot Air Oven',
      'Membrane Filtration Assembly',
      'Colony Counter',
      'Microscope',
      'Water Bath',
      'Refrigerators / Deep Freezers',
      'Magnetic Stirrer with Hot Plate',
      'Vortex Mixer',
      'Vacuum Pump',
      'Inoculation Loops & Needles',
      'Petri Dishes (Glass / Disposable)',
      'Filtration Funnels & Membranes',
      'Micropipettes & Tips',
      'Culture Media (Agar / Broth)',
      'Glassware Set (Test Tubes, Flasks, Beakers, Pipettes)',
    ],
  },
  {
    id: 'coal-analysis',
    title: 'Coal Analysis',
    image: '/images/brochure/coal-lab.webp',
    imageAlt: 'Coal sample analysis with moisture balance and muffle furnace',
    items: [
      'Proximate Analyzer',
      'Bomb Calorimeter',
      'CHNS/O Analyzer',
      'Total Sulphur Analyzer',
      'Ash Fusion Analyzer',
      'Drying Oven',
      'Muffle Furnace',
      'Moisture Balance (Infrared Analyzer)',
      'Hot Air Oven',
      'Analytical Balance',
      'Desiccators',
      'Jaw Crusher',
      'Roll / Double Roll Crusher',
      'Pulverizer / Grinder',
      'Laboratory Mini Mill',
      'Sieve Shaker',
      'Sample Divider / Riffle Divider',
      'Hardgrove Grindability Index (HGI) Machine',
    ],
  },
];

export interface AnalyzerApplication {
  plant: string;
  parameters: string;
}

export const ONLINE_ANALYZERS: AnalyzerApplication[] = [
  {
    plant: 'Power Plant – Boiler Feedwater / Cooling / Condensate / Blow-down',
    parameters:
      'Conductivity/TDS, pH/ORP, Silica, Sodium, Dissolved Oxygen (for corrosion), Flow Meter, Resistivity, Ion-Selective sensors as needed.',
  },
  {
    plant: 'WTP (Water Treatment Plant)',
    parameters:
      'pH, Conductivity/TDS, Residual Chlorine, Turbidity, DO, Ion/Nutrient sensors (if required), Flow Meter, Multi-Parameter Monitoring Panel.',
  },
  {
    plant: 'STP / ETP / Wastewater & Effluent Treatment',
    parameters:
      'pH/ORP, COD/BOD/TSS Analyzers, Turbidity/TSS Sensor, DO Sensor (for biological treatment), Conductivity/TDS, Ion/Nutrient sensors (Ammonia, Nitrate, Phosphate, etc.), Chlorine (if disinfection), Flow Meter, Data Logging & Compliance Output.',
  },
  {
    plant: 'General Environmental / Discharge Monitoring',
    parameters:
      'Multi-Parameter Online Water Quality Monitoring System (pH, DO, TSS, COD/BOD, Ion sensors, Flow), Remote Data Output for Regulatory Compliance Reports.',
  },
];

export interface TurnkeyProject {
  id: string;
  title: string;
  images: { src: string; alt: string }[];
}

export const TURNKEY_PROJECTS: TurnkeyProject[] = [
  {
    id: 'complete-laboratory-setup',
    title: 'Complete Laboratory Setup',
    images: [
      { src: '/images/brochure/lab-setup.webp', alt: 'Complete laboratory with work benches and instruments' },
      { src: '/images/brochure/lab-instr.webp', alt: 'Analytical instruments installed on a laboratory bench' },
      { src: '/images/brochure/lab-safety.webp', alt: 'Laboratory storage and emergency safety shower' },
    ],
  },
  {
    id: 'mobile-laboratory',
    title: 'Mobile Laboratory',
    images: [
      { src: '/images/brochure/mobile-van.webp', alt: 'Mobile laboratory vehicle' },
      { src: '/images/brochure/mobile-inside.webp', alt: 'Equipped interior of a mobile laboratory vehicle' },
    ],
  },
  {
    id: 'automation-works',
    title: 'Automation Works',
    images: [{ src: '/images/brochure/automation.webp', alt: 'Control room, automation panel and automated production line' }],
  },
  {
    id: 'swas-systems',
    title: 'SWAS Systems',
    images: [{ src: '/images/brochure/swas.webp', alt: 'Steam and water analysis system (SWAS) panel' }],
  },
  {
    id: 'quality-analysis-systems',
    title: 'Quality Analysis Systems',
    images: [{ src: '/images/brochure/qas.webp', alt: 'Online quality analysis system panels at a power plant' }],
  },
];

/** "Instrumentation / Automation / Electrical / Mechanical" project sectors from the brochure. */
export const PROJECT_SECTORS = ['Pharma', 'Power', 'STP', 'ETP', 'WTP'] as const;

export interface OfficeContact {
  id: string;
  region: string;
  location: string;
  phoneDisplay: string;
  phoneHref: string;
}

export const OFFICES: OfficeContact[] = [
  {
    id: 'andhra-pradesh',
    region: 'Andhra Pradesh',
    location: 'Amaravathi, AP - 522 237',
    phoneDisplay: '+91 799 727 8343',
    phoneHref: 'tel:+917997278343',
  },
  {
    id: 'telangana',
    region: 'Telangana',
    location: 'Warangal, TS - 506 001',
    phoneDisplay: '+91 756 941 1114',
    phoneHref: 'tel:+917569411114',
  },
  {
    id: 'hyderabad',
    region: 'Hyderabad',
    location: 'Hyderabad, TS - 500 035',
    phoneDisplay: '+91 949 256 4321',
    phoneHref: 'tel:+919492564321',
  },
];

export interface NavItem {
  label: string;
  to: string;
}

export const PRIMARY_NAV: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Laboratory Equipment', to: '/laboratory-equipment' },
  { label: 'Online Analyzers', to: '/online-analyzers' },
  { label: 'Turnkey Projects', to: '/turnkey-projects' },
  { label: 'Contact Us', to: '/contact' },
];

/** Enquiry categories; must match AreaOfInterest in backend/app/schemas/enquiry.py. */
export const ENQUIRY_INTERESTS = [
  'Industrial Instrumentation & Calibration',
  'Process & Factory Automation',
  'Electrical Installations, Power Systems & Fabrication Works',
  'Turnkey Laboratory Setup & Equipment Integration',
  'Laboratory Equipment',
  'Online Analyzers',
  'Annual Maintenance Contracts (AMC) & Service Support',
  'Customized Engineering Solutions',
  'Other',
] as const;

export type EnquiryInterest = (typeof ENQUIRY_INTERESTS)[number];

export function buildMailtoHref(subject: string, body?: string): string {
  const params = new URLSearchParams();
  params.set('subject', subject);
  if (body) params.set('body', body);
  return `mailto:${COMPANY.email}?${params.toString().replace(/\+/g, '%20')}`;
}
