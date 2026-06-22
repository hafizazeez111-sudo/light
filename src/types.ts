/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  name: string;
  tagline?: string;
  category: 'Commercial' | 'Residential' | 'Hospitality';
  location: string;
  year: string;
  imageUrl: string;
  description: string;
  challenge?: string;
  solution?: string;
  lightingSpecs?: {
    fixtures?: string[];
    colorTemperature?: string;
    controlSystem?: string;
    energySaved?: string;
  };
}

export interface Service {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  iconName: string; // Used to dynamic map components from lucide-react
  keyPoints: string[];
  technicalAspects: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  projectAssociated: string;
  rating: number;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  message: string;
}
