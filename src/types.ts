export interface TalentCategory {
  id: string;
  name: string;
  slug: string;
}

export interface ServiceCard {
  id: string;
  title: string;
  description: string;
  details: string[];
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
}

export interface ApplicationInput {
  fullName: string;
  email: string;
  phone: string;
  instagram: string;
  tiktok: string;
  youtube: string;
  primaryNiche: string;
  about: string;
  portfolioLink?: string;
}
