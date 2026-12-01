export interface OfficeContact {
  id: string;
  region: string;
  locationLabel: string;
  phoneDisplay: string;
  phoneHref: string;
  note: string;
}

export const COMPANY = {
  legalName: 'ABHYSHIV Engineering & Projects Pvt. Ltd.',
  shortName: 'AE Projects',
  tagline: 'Engineering with Purpose. Power with Precision.',
  domain: 'aeprojects.in',
  websiteUrl: 'https://www.aeprojects.in',
  email: 'sales@aeprojects.in',
  experienceStatement: '25 years of combined team expertise',
  overview:
    'ABHYSHIV Engineering & Projects Pvt. Ltd. is a multidisciplinary engineering company specializing in Instrumentation, Automation, Electrical, and Mechanical works. We deliver customized industrial and laboratory solutions with a strong focus on turnkey execution, safety, and reliability.',
  overviewExtended:
    'With real-time industry expertise, we provide end-to-end services from design, supply, installation, commissioning, and calibration to after-sales support across process industries, laboratories, plants, and automation environments.',
  teamDescription:
    'Backed by 25 years of combined expertise, our skilled engineering team brings real-time experience in Instrumentation, Automation, Electrical, and Mechanical projects. With strong hands-on knowledge in turnkey execution, commissioning, calibration, and system integration, we deliver accurate, safe, and reliable solutions driven by innovation and quality.',
  mission:
    'To deliver reliable and innovative engineering solutions that enhance industrial performance while building long-term value for our clients through quality service and ethical practices.',
  vision:
    'To be a trusted partner and leading engineering solutions provider recognized for expertise, innovation, and excellence across global industrial and laboratory projects.',
} as const;

export const OFFICE_CONTACTS: OfficeContact[] = [
  {
    id: 'hyderabad',
    region: 'Hyderabad',
    locationLabel: 'Hyderabad, TS – 500 035',
    phoneDisplay: '+91 94925 64321',
    phoneHref: 'tel:+919492564321',
    note: 'Brochure regional reference (Hyderabad)',
  },
  {
    id: 'telangana',
    region: 'Telangana',
    locationLabel: 'Warangal, TS – 506 001',
    phoneDisplay: '+91 756 941 1114',
    phoneHref: 'tel:+917569411114',
    note: 'Brochure regional reference (Warangal)',
  },
  {
    id: 'andhra-pradesh',
    region: 'Andhra Pradesh',
    locationLabel: 'Amaravathi, AP – 522 237',
    phoneDisplay: '+91 799 727 8343',
    phoneHref: 'tel:+917997278343',
    note: 'Brochure regional reference (Amaravathi)',
  },
];

export function buildMailtoHref(subject: string, body?: string): string {
  const params = new URLSearchParams();
  params.set('subject', subject);
  if (body) {
    params.set('body', body);
  }
  return `mailto:${COMPANY.email}?${params.toString().replace(/\+/g, '%20')}`;
}
