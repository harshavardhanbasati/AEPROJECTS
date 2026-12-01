export type ProductCategoryId =
  | 'water-analysis'
  | 'oil-analysis'
  | 'bacteriology-lab'
  | 'coal-analysis'
  | 'online-analyzers'
  | 'general-lab';

export interface OnlineApplicationRow {
  application: string;
  parameters: string;
}

export interface ProductCategory {
  id: ProductCategoryId;
  title: string;
  shortTitle: string;
  summary: string;
  items: string[];
  applications?: OnlineApplicationRow[];
  enquirySubject: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'water-analysis',
    title: 'Water Analysis Equipment',
    shortTitle: 'Water Analysis',
    summary:
      'Benchtop and advanced analytical instruments for physical, chemical, trace-element, and organic water quality testing.',
    items: [
      'pH Meter',
      'Conductivity / TDS Meter',
      'Dissolved Oxygen (DO) Meter',
      'Turbidity Meter',
      'Colorimeter / Photometer',
      'Visible and UV-Visible Spectrophotometers',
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
      'All General Water Lab Equipment',
    ],
    enquirySubject: 'Product Enquiry: Water Analysis Equipment',
  },
  {
    id: 'oil-analysis',
    title: 'Oil Analysis Equipment',
    shortTitle: 'Oil Analysis',
    summary:
      'Testing instruments for lubricant, transformer oil, and petroleum product properties, contamination, and stability analysis.',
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
      'Automatic Potentiometric Titrator (TAN / TBN)',
      'Automatic Particle Counter',
      'Vacuum Filtration Assembly',
      'Flash Point Tester (Pensky-Martens / Abel Cup)',
      'Pour Point & Cloud Point Apparatus',
    ],
    enquirySubject: 'Product Enquiry: Oil Analysis Equipment',
  },
  {
    id: 'bacteriology-lab',
    title: 'Bacteriology Laboratory Equipment',
    shortTitle: 'Bacteriology Lab',
    summary:
      'Microbiology and bacteriological testing equipment, sterile containment, incubation units, and laboratory consumables.',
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
    enquirySubject: 'Product Enquiry: Bacteriology Laboratory Equipment',
  },
  {
    id: 'coal-analysis',
    title: 'Coal Analysis & Sample Preparation',
    shortTitle: 'Coal Analysis',
    summary:
      'Thermal, elemental, and mechanical sample-preparation equipment for solid fuel and coal testing laboratories.',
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
    enquirySubject: 'Product Enquiry: Coal Analysis Equipment',
  },
  {
    id: 'online-analyzers',
    title: 'Online Analyzers & Continuous Monitoring',
    shortTitle: 'Online Analyzers',
    summary:
      'Continuous process and environmental monitoring panels engineered for power plants, water treatment, and effluent compliance.',
    items: [
      'Conductivity / TDS & Resistivity Analyzers',
      'pH / ORP Online Transmitters',
      'Silica & Sodium Analyzers',
      'Dissolved Oxygen (DO) Sensors',
      'Residual Chlorine Analyzers',
      'Turbidity & TSS Sensors',
      'Online COD / BOD / TSS Analyzers',
      'Ion & Nutrient Sensors (Ammonia, Nitrate, Phosphate)',
      'Flow Meters & Multi-Parameter Monitoring Panels',
      'Data Logging & Remote Compliance Output Systems',
    ],
    applications: [
      {
        application:
          'Power Plant — Boiler Feedwater / Cooling / Condensate / Blow-down',
        parameters:
          'Conductivity/TDS, pH/ORP, Silica, Sodium, Dissolved Oxygen (for corrosion), Flow Meter, Resistivity, Ion-Selective Sensors as needed.',
      },
      {
        application: 'WTP (Water Treatment Plant)',
        parameters:
          'pH, Conductivity/TDS, Residual Chlorine, Turbidity, DO, Ion/Nutrient Sensors (if required), Flow Meter, Multi-Parameter Monitoring Panel.',
      },
      {
        application: 'STP / ETP / Wastewater & Effluent Treatment',
        parameters:
          'pH/ORP, COD/BOD/TSS Analyzers, Turbidity/TSS Sensor, DO Sensor (for biological treatment), Conductivity/TDS, Ion/Nutrient Sensors (Ammonia, Nitrate, Phosphate, etc.), Chlorine (if disinfection), Flow Meter, Data Logging & Compliance Output.',
      },
      {
        application: 'General Environmental / Discharge Monitoring',
        parameters:
          'Multi-Parameter Online Water Quality Monitoring System (pH, DO, TSS, COD/BOD, Ion Sensors, Flow), Remote Data Output for Regulatory Compliance Reports.',
      },
    ],
    enquirySubject: 'Product Enquiry: Online Analyzers & Monitoring Systems',
  },
  {
    id: 'general-lab',
    title: 'General Laboratory Equipment',
    shortTitle: 'General Lab Equipment',
    summary:
      'Essential bench instruments, thermal equipment, sample handling tools, and laboratory glassware supporting daily testing.',
    items: [
      'Analytical Balances',
      'Hot Air Ovens & Drying Ovens',
      'Muffle Furnaces',
      'Water Baths & Heating Mantles',
      'Hot Plates & Magnetic Stirrers',
      'Digital Titrators & Micropipettes',
      'Vortex Mixers & Centrifuges',
      'Vacuum Pumps & Filtration Assemblies',
      'Desiccators & Sample Storage Refrigerators / Deep Freezers',
      'Laboratory Glassware Sets (Flasks, Beakers, Test Tubes, Pipettes)',
    ],
    enquirySubject: 'Product Enquiry: General Laboratory Equipment',
  },
];
