import { MapPin } from 'lucide-react';
import { search as t } from '@/locales';

export function EmptyState() {
  return (
    <div className="flex flex-col items-center pt-15 gap-2">
      <MapPin size={52} className="text-muted-foreground" />
      <h3 className="font-bold text-foreground mt-2">{t.emptyState.title}</h3>
      <p className="text-text-sub">{t.emptyState.description}</p>
    </div>
  );
}
