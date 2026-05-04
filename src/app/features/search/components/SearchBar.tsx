import { Clock, MapPin, Search } from 'lucide-react';
import { search as t } from '@/locales';

interface SearchBarProps {
  query: string;
  onChangeQuery: (value: string) => void;
  onSearch: () => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
}

export function SearchBar({ query, onChangeQuery, onSearch, onKeyDown }: SearchBarProps) {
  return (
    <div className="flex gap-3 items-center mb-3.5">
      <div className="flex-1 flex items-center gap-3 bg-background border-[1.5px] border-border rounded-[10px] px-4 py-3">
        <MapPin size={16} className="text-text-sub shrink-0" />
        <input
          value={query}
          onChange={(e) => onChangeQuery(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder={t.bar.placeholder}
          className="flex-1 border-none bg-transparent outline-none text-foreground"
        />
      </div>
      <div className="flex items-center gap-2 bg-background border-[1.5px] border-border rounded-[10px] px-4 py-3 min-w-[140px]">
        <Clock size={16} className="text-text-sub shrink-0" />
        <span className="text-text-sub">{t.bar.timeLabel}</span>
      </div>
      <button
        onClick={onSearch}
        className="flex items-center gap-2 px-7 py-3 rounded-[10px] border-none bg-primary text-white font-bold cursor-pointer shadow-[0_4px_14px_rgba(45,106,79,0.25)]"
      >
        <Search size={16} /> {t.bar.button}
      </button>
    </div>
  );
}
