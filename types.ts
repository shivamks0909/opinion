
export enum ServiceType {
  B2B = 'b2b-research',
  B2C = 'b2c-research',
  HEALTHCARE = 'healthcare-research',
  ITDM = 'itdm-research',
  MOTHERS_INFANT = 'mothers-infant',
  CUSTOM = 'custom-research'
}

export interface ServiceData {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  icon: string;
}

export interface LeadSubmission {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  source_page: string;
}

export interface SiteConfig {
  name: string;
  industry: string;
  tagline: string;
}
