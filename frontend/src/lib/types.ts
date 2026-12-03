export type Industry =
  | 'REAL_ESTATE'
  | 'CAFE'
  | 'CLOTHING'
  | 'HEALTHCARE'
  | 'CRM'
  | 'ECOMMERCE'
  | 'OTHER';

export const INDUSTRY_LABELS: Record<Industry, string> = {
  REAL_ESTATE: 'Real Estate',
  CAFE: 'Cafe & Restaurant',
  CLOTHING: 'Clothing & Apparel',
  HEALTHCARE: 'Healthcare',
  CRM: 'CRM & SaaS',
  ECOMMERCE: 'E-commerce',
  OTHER: 'Custom Platforms',
};

export interface ProjectImage {
  url: string;
  publicId?: string;
}

export interface Project {
  _id: string;
  title: string;
  slug: string;
  industry: Industry;
  summary: string;
  problem: string;
  solution: string;
  result: string;
  coverImage: ProjectImage;
  gallery?: ProjectImage[];
  techStack: string[];
  liveUrl?: string;
  clientName?: string;
  year: number;
  featured: boolean;
  isPublished: boolean;
  isSample?: boolean;
  order?: number;
  nextProject?: {
    title: string;
    slug: string;
    industry: Industry;
    coverImage: ProjectImage;
  } | null;
}

export type EnquiryStatus = 'NEW' | 'READ' | 'REPLIED' | 'ARCHIVED';

export interface Enquiry {
  _id: string;
  name: string;
  email: string;
  company?: string;
  budget: string;
  service: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}
