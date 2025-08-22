import type { LucideIcon } from 'lucide-react';

export type Service = {
  title: string;
  slug: string;
  description: string;
  longDescription: string;
  icon: LucideIcon;
  image: string;
  dataAiHint: string;
  useCases: { title: string; description: string; icon: LucideIcon }[];
  benefits: { title: string; description: string; icon: LucideIcon }[];
};

export type Product = {
  name: string;
  slug: string;
  description: string;
  image: string;
  dataAiHint: string;
};

export type TeamMember = {
  name: string;
  role: string;
  avatar: string;
  dataAiHint: string;
};

export type Job = {
  id: string;
  title: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract';
  description: string;
  requirements: string[];
};
