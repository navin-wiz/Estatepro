export type Language = 'en' | 'hi' | 'bn' | 'mr' | 'te' | 'ta';

export interface Property {
  id: string;
  title: string;
  location: string;
  type: 'Residential' | 'Commercial' | 'Industrial';
  price: number;
  size: number; // in sq ft
  bedrooms: number;
  bathrooms: number;
  amenities: string[];
  landmarks: string[];
  images: string[];
  virtualTourUrl: string;
  description: string;
  investmentValue: string;
  lifestyleBenefits: string;
}

export interface Lead {
  id: string;
  name: string;
  budget: number;
  preferredLocation: string;
  propertyType: string;
  history: string[];
  intentScore: number;
  category: 'Hot' | 'Warm' | 'Cold';
}
