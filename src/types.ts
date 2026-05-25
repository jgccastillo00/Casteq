export enum ServiceCategory {
  IT_NETWORKING = "IT & Networking",
  SECURITY_CCTV = "CCTV & Security",
  ELECTRICAL_ENG = "Electrical Engineering",
  SOLAR_POWER = "Solar PV Energy",
  HVAC_COOLING = "HVAC & Cooling",
  SMART_AUTOMATION = "Smart Automation"
}

export interface Service {
  id: string;
  title: string;
  category: ServiceCategory;
  shortDesc: string;
  longDesc: string;
  features: string[];
  specs: string[];
  benefits: string[];
  ctaText: string;
  iconName: string; // Dynamic rendering
  marketSectors: string[]; // e.g. ["Residential", "Commercial", "Industrial"]
  estPriceRange: string;
}

export interface Project {
  id: string;
  title: string;
  category: ServiceCategory;
  client: string;
  location: string;
  year: string;
  description: string;
  results: string[];
  galleryText: string; // Placeholder description or style
  stats: { label: string; value: string }[];
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
}

export interface Lead {
  id: string;
  name: string;
  company?: string;
  email: string;
  phone: string;
  preferredContact: "email" | "phone" | "whatsapp";
  interest: string;
  message: string;
  status: "new" | "contacted" | "completed";
  source: string;
  createdAt: string;
}

export interface EstimationRequest {
  category: ServiceCategory | "general";
  sector: "residential" | "commercial" | "industrial";
  scale: string; // e.g., square meters, number of outlets, number of CCTV cameras
  requirements: string[];
  details: string;
}
