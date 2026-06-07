import { BarChart2, Bell, Car, CreditCard, HelpCircle, Lock } from 'lucide-react';
import { profile as t } from '@/locales';
import { ProfileMenuConfig } from './profile.types';

export const PROFILE_MENU: ProfileMenuConfig[] = [
  { Icon: Car, label: t.menu.vehicle.label, desc: t.menu.vehicle.desc, screenTarget: 'vehicle' },
  { Icon: BarChart2, label: t.menu.emissions.label, desc: t.menu.emissions.desc, screenTarget: 'pollution' },
  { Icon: CreditCard, label: t.menu.payment.label, desc: t.menu.payment.desc },
  { Icon: Bell, label: t.menu.notifications.label, desc: t.menu.notifications.desc },
  { Icon: Lock, label: t.menu.security.label, desc: t.menu.security.desc },
  { Icon: HelpCircle, label: t.menu.help.label, desc: t.menu.help.desc },
];

export const PROFILE_STATS = [
  { value: '47', label: t.stats.trips },
  { value: '2.1t', label: t.stats.co2 },
  { value: '4.9★', label: t.stats.rating },
];
