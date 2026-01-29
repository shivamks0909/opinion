
import React from 'react';
import { 
  Building2, 
  Users, 
  Stethoscope, 
  Cpu, 
  Baby, 
  BarChart3,
  Globe,
  Zap,
  ShieldCheck,
  TrendingUp
} from 'lucide-react';
import { ServiceType, ServiceData } from './types';

export const SITE_NAME = "OpinionInsights";

export const SERVICES: ServiceData[] = [
  {
    id: ServiceType.B2B,
    title: "B2B Market Intelligence",
    shortDesc: "Comprehensive analysis of business environments and decision-maker behaviors.",
    fullDesc: "Our B2B research goes beyond basic demographics. We map complex organizational structures, procurement processes, and stakeholder influence networks to give you a competitive edge in enterprise markets.",
    features: ["Stakeholder Mapping", "Competitive Intelligence", "Supply Chain Analysis", "Firmographic Profiling"],
    icon: "Building2"
  },
  {
    id: ServiceType.B2C,
    title: "B2C Consumer Insights",
    shortDesc: "Understanding the emotional and rational drivers of modern consumer behavior.",
    fullDesc: "We leverage advanced psychological profiling and behavioral data to understand not just what consumers buy, but why. Our deep-dive ethnographies and panel studies reveal the heartbeat of the market.",
    features: ["Customer Journey Mapping", "Brand Sentiment Analysis", "Segmentation & Persona Building", "Usage & Attitude Studies"],
    icon: "Users"
  },
  {
    id: ServiceType.HEALTHCARE,
    title: "Healthcare & Life Sciences",
    shortDesc: "High-precision data from medical professionals, patients, and healthcare leaders.",
    fullDesc: "Navigating the complex healthcare landscape requires specialized expertise. We connect you with verified HCPs (Healthcare Professionals) and patient populations across diverse therapeutic areas.",
    features: ["KOL Engagement", "Patient Experience Studies", "Market Access Research", "Regulatory Compliance Data"],
    icon: "Stethoscope"
  },
  {
    id: ServiceType.ITDM,
    title: "ITDM (Tech Decision Makers)",
    shortDesc: "Insights from the architects of digital transformation and enterprise technology.",
    fullDesc: "The tech buying cycle is faster than ever. We provide real-time feedback from CIOs, CTOs, and IT Managers on emerging technologies, software adoption, and cybersecurity priorities.",
    features: ["Tech Stack Audits", "Digital Transformation Trends", "SaaS Purchase Drivers", "Cloud Strategy Analysis"],
    icon: "Cpu"
  },
  {
    id: ServiceType.MOTHERS_INFANT,
    title: "Mothers & Infant Care",
    shortDesc: "Sensitive research into the priorities and needs of new parents and caregivers.",
    fullDesc: "Specialized qualitative and quantitative studies focusing on the maternal health and infant care sectors. We understand the unique trust factors and safety concerns in this critical demographic.",
    features: ["Maternal Health Trends", "Pediatric Product Testing", "Caregiver Pain-Point Analysis", "Safety Perception Studies"],
    icon: "Baby"
  },
  {
    id: ServiceType.CUSTOM,
    title: "Custom Research Solutions",
    shortDesc: "Tailor-made data intelligence strategies for unique business challenges.",
    fullDesc: "When off-the-shelf solutions aren't enough, we build bespoke research frameworks. From specialized localized studies to multi-country longitudinal tracking, we design for your specific KPI.",
    features: ["Bespoke Frameworks", "Hybrid Methodologies", "Exclusive Panel Access", "Advanced Data Synthesis"],
    icon: "BarChart3"
  }
];

export const getIcon = (iconName: string, className?: string) => {
  switch (iconName) {
    case "Building2": return <Building2 className={className} />;
    case "Users": return <Users className={className} />;
    case "Stethoscope": return <Stethoscope className={className} />;
    case "Cpu": return <Cpu className={className} />;
    case "Baby": return <Baby className={className} />;
    case "BarChart3": return <BarChart3 className={className} />;
    case "Globe": return <Globe className={className} />;
    case "Zap": return <Zap className={className} />;
    case "ShieldCheck": return <ShieldCheck className={className} />;
    case "TrendingUp": return <TrendingUp className={className} />;
    default: return <BarChart3 className={className} />;
  }
};
