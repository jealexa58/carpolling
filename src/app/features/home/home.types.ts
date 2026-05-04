import { LucideIcon } from 'lucide-react';

export interface NewsItem {
  id: number;
  Icon: LucideIcon;
  tag: string;
  title: string;
  sub: string;
  color: string;
}

export interface StatItem {
  value: string;
  label: string;
  Icon: LucideIcon;
}
