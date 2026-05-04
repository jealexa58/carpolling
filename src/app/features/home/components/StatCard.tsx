import { StatItem } from '../home.types';

export function StatCard({ item }: { item: StatItem }) {
  return (
    <div className="bg-card rounded-2xl px-5 py-5 border border-border shadow-[0_1px_8px_rgba(45,106,79,0.06)]">
      <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center mb-3">
        <item.Icon size={20} className="text-primary" />
      </div>
      <p className="text-2xl font-extrabold text-foreground tracking-tight mb-0.5">{item.value}</p>
      <p className="text-xs text-text-sub">{item.label}</p>
    </div>
  );
}
