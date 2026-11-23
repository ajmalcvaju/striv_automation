export type EnquiryStatus = "new" | "in_progress" | "quoted" | "closed";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  description: string;
  image: string;
  gallery?: string[];
  variants?: string[];
  applications: string[];
  highlights: string[];
  specifications?: ProductSpec[];
  featured?: boolean;
  order?: number;
  seoTitle?: string;
  seoDescription?: string;
}

export interface ServiceSolution {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  description: string;
  image: string;
  benefits: string[];
  applications: string[];
  relatedProducts?: string[];
  featured?: boolean;
  order?: number;
  seoTitle?: string;
  seoDescription?: string;
}

export interface IndustryItem {
  id: string;
  slug: string;
  name: string;
  summary: string;
  image: string;
  challenges: string[];
  solutions: string[];
  benefits: string[];
  order?: number;
}

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  title: string;
  industry: string;
  location?: string;
  image: string;
  overview: string;
  solutionImplemented: string;
  results?: string[];
  featured?: boolean;
  createdAt?: string;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
  featured?: boolean;
  order?: number;
}

export interface Enquiry {
  id: string;
  name: string;
  companyName: string;
  email: string;
  phone: string;
  industry: string;
  solution: string;
  description: string;
  productName?: string;
  sourcePage?: string;
  status: EnquiryStatus;
  notes?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface MediaAsset {
  id: string;
  publicId: string;
  url: string;
  resourceType: "image" | "video";
  format?: string;
  width?: number;
  height?: number;
  bytes?: number;
  alt?: string;
  folder?: string;
  createdAt: string;
}

export interface SiteSettings {
  companyName: string;
  tagline: string;
  phone: string;
  phoneDisplay: string;
  whatsappNumber: string;
  email: string;
  address: string;
  heroTitle: string;
  heroSubtitle: string;
  heroEyebrow: string;
  seoTitle: string;
  seoDescription: string;
  updatedAt?: string;
}
