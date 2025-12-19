import { LucideIcon } from 'lucide-react';

export interface Pillar {
  title: string;
  percentage: number;
  goal: string;
  description: string;
  examples: string[];
  icon: LucideIcon;
  tooltipText?: string; // Novo campo para o tooltip
}

export interface TimelinePhase {
  period: string;
  title: string;
  focus: string;
  description: string;
  cta: string;
  tooltipText?: string; // Novo campo para o tooltip
}

export interface Metric {
  label: string;
  description: string;
}