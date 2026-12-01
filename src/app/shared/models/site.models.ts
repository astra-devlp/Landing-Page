export interface NavLink {
  label: string;
  fragment: string;
}

export type ServiceGroup = 'manage' | 'sell' | 'automate';

export interface ServiceItem {
  icon: string;
  group: ServiceGroup;
  /** Highlighted with a "most requested" badge. */
  popular?: boolean;
  /** Dedicated landing page (e.g. 'pos' -> /pos), when there is one. */
  page?: 'pos' | 'bot' | 'ia';
  title: string;
  description: string;
  idealFor: string;
  href: string;
}

export interface SectorItem {
  icon: string;
  title: string;
  description: string;
}

export interface AiCapability {
  icon: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  icon: string;
  title: string;
  description: string;
  /** What the client walks away with from this step. */
  deliverable: string;
}

export interface AboutPillar {
  icon: string;
  title: string;
  description: string;
}

/** Stable key of a project, shared by every language. */
export type ProjectId = 'dr-cristian' | 'table-assistant' | 'chatbot' | 'pos';

export interface ProjectItem {
  kind: 'client' | 'product' | 'offer';
  code: string;
  sector: string;
  title: string;
  description: string;
  features: string[];
  image: string;
  imageAlt: string;
  imageFit?: 'cover' | 'contain';
  imageAnchor?: 'center' | 'right';
  /** Wide screenshot for the clients section, when it differs from `image`. */
  cover?: string;
  href: string;
  liveUrl?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ChatMessage {
  from: 'client' | 'business';
  text: string;
}

export interface ContactChannel {
  icon: string;
  label: string;
  value: string;
  href?: string;
}
