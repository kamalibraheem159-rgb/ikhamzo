// Fix: Import ElementType from 'react' to resolve the "Cannot find namespace 'React'" error.
import type { ElementType } from 'react';

export interface Service {
  icon: ElementType;
  title: string;
  description: string;
}

export interface Package {
  name: string;
  price: string;
  priceDetails: string;
  features: string[];
  isPopular: boolean;
}

export interface Testimonial {
  quote: string;
  author: string;
  location: string;
  avatarUrl: string;
}
