export interface IUserData {
  _id?: string;
  firstName: string;
  lastName: string;
  role: string;
  phoneNo: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface NavLink {
  title: string;
  href: string;
}

// src/types/index.ts

export interface Service {
  icon: string;
  title: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  title: string;
}

export interface Feature {
  text: string;
  included: boolean; // Use boolean for clearer conditional styling
}

export interface PricePlan {
  name: string;
  price: string;
  currency: string;
  period: string;
  description: string;
  features: Feature[];
  isHighlighted: boolean;
  ctaText: string;
  ctaLink: string;
}