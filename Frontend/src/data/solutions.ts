export type CapabilityIconName =
  | 'gauge'
  | 'cpu'
  | 'zap'
  | 'flask'
  | 'activity'
  | 'wrench';

export interface CapabilityItem {
  id: string;
  title: string;
  summary: string;
  icon: CapabilityIconName;
}

export interface SolutionDetail {
  id: string;
  title: string;
  summary: string;
  scopePoints: string[];
  enquirySubject: string;
}

export interface ProcessStage {
  step: string;
  title: string;
  description: string;
}

export interface ProjectCapabilityArea {
  id: string;
  title: string;
  category: string;
  description: string;
  highlights: string[];
}

export const CORE_CAPABILITIES: CapabilityItem[] = [
  {
    id: 'instrumentation-calibration',
    title: 'Instrumentation & Calibration',
    summary:
      'Industrial field instrumentation, measurement loops, calibration services, and commissioning support for process accuracy.',
    icon: 'gauge',
  },
  {
    id: 'process-automation',
    title: 'Process & Factory Automation',
    summary:
      'Control panels, automated process monitoring, PLC/SCADA integration, and factory automation systems tailored to operations.',
    icon: 'cpu',
  },
  {
    id: 'electrical-power',
    title: 'Electrical & Power Systems',
    summary:
      'Electrical installations, power distribution systems, panel works, and supporting mechanical fabrication.',
    icon: 'zap',
  },
  {
    id: 'turnkey-laboratory',
    title: 'Turnkey Laboratory Solutions',
    summary:
      'Complete laboratory setup, mobile laboratories, utility integration, and analytical equipment commissioning.',
    icon: 'flask',
  },
  {
    id: 'online-analyzers',
    title: 'Online Analyzers & Monitoring',
    summary:
      'Continuous water and effluent quality monitoring panels for power plants, WTP, STP/ETP, and environmental compliance.',
    icon: 'activity',
  },
  {
    id: 'amc-service',
    title: 'AMC & Service Support',
    summary:
      'Annual Maintenance Contracts (AMC), preventive calibration, troubleshooting, and post-commissioning after-sales support.',
    icon: 'wrench',
  },
];

export const SOLUTIONS_LIST: SolutionDetail[] = [
  {
    id: 'instrumentation',
    title: 'Industrial Instrumentation & Calibration',
    summary:
      'End-to-end instrumentation engineering covering selection, supply, installation, loop checks, calibration, and ongoing verification.',
    scopePoints: [
      'Field instrumentation integration across process plants and utilities',
      'Calibration and commissioning support for measurement accuracy',
      'Customized engineering support for plant instrumentation upgrades',
    ],
    enquirySubject: 'Enquiry: Industrial Instrumentation & Calibration',
  },
  {
    id: 'automation',
    title: 'Process & Factory Automation',
    summary:
      'Automation works designed to improve process visibility, operational safety, and repeatability across industrial environments.',
    scopePoints: [
      'Control room interfaces, monitoring panels, and automated workflows',
      'Integration of field sensors, analyzers, and control equipment',
      'Commissioning and handover support for plant operations teams',
    ],
    enquirySubject: 'Enquiry: Process & Factory Automation',
  },
  {
    id: 'electrical-mechanical',
    title: 'Electrical Installations, Power Systems & Fabrication',
    summary:
      'Electrical, power, and mechanical fabrication works executed alongside instrumentation and plant project requirements.',
    scopePoints: [
      'Electrical installations and industrial power distribution systems',
      'Supporting mechanical fabrication and structural integration works',
      'Coordinated multidisciplinary site execution and safety checks',
    ],
    enquirySubject: 'Enquiry: Electrical Installations & Power Systems',
  },
  {
    id: 'turnkey-laboratories',
    title: 'Turnkey Laboratory Setup & Equipment Integration',
    summary:
      'Integrated laboratory solutions covering layout planning, analytical equipment supply, installation, and operational readiness.',
    scopePoints: [
      'Complete stationary laboratories for water, oil, coal, and bacteriology testing',
      'Mobile laboratory configurations for field and remote sampling',
      'Analytical instrument integration, calibration, and user orientation',
    ],
    enquirySubject: 'Enquiry: Turnkey Laboratory Setup',
  },
  {
    id: 'online-monitoring',
    title: 'Online Analyzers, SWAS & Quality Analysis Systems',
    summary:
      'Continuous online analytical panels including Steam and Water Analysis Systems (SWAS) and environmental discharge monitoring.',
    scopePoints: [
      'Power plant boiler feedwater, cooling, condensate, and blow-down monitoring',
      'WTP, STP, and ETP multi-parameter online analyzer panels',
      'Data logging and remote telemetry outputs for compliance reporting',
    ],
    enquirySubject: 'Enquiry: Online Analyzers & SWAS Systems',
  },
  {
    id: 'amc-support',
    title: 'Annual Maintenance Contracts (AMC) & Service Support',
    summary:
      'Structured maintenance and after-sales support to keep analytical instruments, automation panels, and plant systems reliable.',
    scopePoints: [
      'Scheduled preventive maintenance and calibration visits',
      'Diagnostic troubleshooting for online analyzers and lab equipment',
      'After-sales technical support across installed project sites',
    ],
    enquirySubject: 'Enquiry: Annual Maintenance Contract (AMC) & Support',
  },
];

export const WORKING_PROCESS: ProcessStage[] = [
  {
    step: '01',
    title: 'Understand Requirements',
    description:
      'Review plant conditions, testing parameters, utility constraints, and project scope with your technical and procurement teams.',
  },
  {
    step: '02',
    title: 'Engineer & Supply',
    description:
      'Specify and supply suitable instrumentation, analyzers, electrical panels, and laboratory equipment aligned with application needs.',
  },
  {
    step: '03',
    title: 'Install & Commission',
    description:
      'Execute on-site installation, system integration, calibration, and commissioning checks with safety and operational clarity.',
  },
  {
    step: '04',
    title: 'Maintain & Support',
    description:
      'Provide after-sales assistance and Annual Maintenance Contracts (AMC) to sustain measurement reliability over time.',
  },
];

export const TURNKEY_FEATURES: string[] = [
  'Complete Laboratory Setup',
  'Mobile Laboratory Configurations',
  'Process & Plant Automation Works',
  'Steam & Water Analysis Systems (SWAS)',
  'Online Quality Analysis Systems',
  'Integrated Instrumentation, Electrical & Mechanical Execution',
];

export const PROJECT_CAPABILITY_AREAS: ProjectCapabilityArea[] = [
  {
    id: 'complete-lab',
    title: 'Complete Laboratory Setup',
    category: 'Turnkey Laboratory',
    description:
      'End-to-end execution of industrial analytical and quality control laboratories, covering bench layouts, instrument supply, utilities, and commissioning.',
    highlights: [
      'Water, oil, coal, and bacteriology testing bays',
      'Analytical instrumentation and glassware integration',
      'Safety fixtures and laboratory workspace readiness',
    ],
  },
  {
    id: 'mobile-lab',
    title: 'Mobile Laboratory Systems',
    category: 'Field Testing',
    description:
      'Vehicle-mounted mobile laboratories engineered for on-site water and environmental analysis across distributed field locations.',
    highlights: [
      'Compact benching and secure instrument mounting',
      'On-board power and sample handling provisions',
      'Ready for rapid field testing deployment',
    ],
  },
  {
    id: 'swas-quality',
    title: 'SWAS & Quality Analysis Systems',
    category: 'Power & Process Plants',
    description:
      'Steam and Water Analysis Systems (SWAS) and integrated quality monitoring racks for thermal power and process steam cycles.',
    highlights: [
      'Boiler feedwater, condensate, cooling, and blow-down monitoring',
      'Conductivity, pH/ORP, silica, sodium, and dissolved oxygen measurement',
      'Panel-mounted conditioning and analyzer integration',
    ],
  },
  {
    id: 'automation-works',
    title: 'Automation & Control Room Works',
    category: 'Industrial Automation',
    description:
      'Control room instrumentation, PLC/HMI panels, and automated monitoring systems for industrial plants and treatment facilities.',
    highlights: [
      'Control desk and operator display integration',
      'Panel wiring, signal conditioning, and field interfacing',
      'Testing, calibration, and commissioning support',
    ],
  },
  {
    id: 'water-effluent',
    title: 'WTP, STP & ETP Monitoring & Engineering',
    category: 'Water & Wastewater',
    description:
      'Instrumentation, online analyzers, and electrical/automation works supporting Water Treatment, Sewage Treatment, and Effluent Treatment plants.',
    highlights: [
      'Online COD, BOD, TSS, turbidity, pH, DO, and chlorine monitoring',
      'Flow metering and compliance data logging outputs',
      'Plant instrumentation and control integration',
    ],
  },
  {
    id: 'pharma-power-mep',
    title: 'Power, Pharma & Multidisciplinary Plant Works',
    category: 'Multidisciplinary Execution',
    description:
      'Coordinated Instrumentation, Automation, Electrical, and Mechanical works tailored for power generation, pharmaceutical, and process industries.',
    highlights: [
      'Single-point coordination across engineering disciplines',
      'Electrical installations, power systems, and fabrication works',
      'Post-handover AMC and calibration support',
    ],
  },
];
