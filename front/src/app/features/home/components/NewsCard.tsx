import { NewsItem } from '../home.types';

export function NewsCard({ item }: { item: NewsItem }) {
  return (
    <div className="bg-card rounded-2xl p-4 border border-border cursor-pointer transition-shadow shadow-[0_1px_6px_rgba(45,106,79,0.05)] hover:shadow-[0_4px_12px_rgba(45,106,79,0.1)]">
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
        style={{ background: item.color + '18' }}
      >
        <item.Icon size={20} style={{ color: item.color }} />
      </div>
      <span
        className="text-[10px] font-bold px-2 py-0.5 rounded-full inline-block mb-2"
        style={{ background: item.color + '18', color: item.color }}
      >
        {item.tag}
      </span>
      <p className="font-semibold text-foreground leading-snug mb-1.5">{item.title}</p>
      <p className="text-[11px] text-muted-foreground">{item.sub}</p>
    </div>
  );
}
