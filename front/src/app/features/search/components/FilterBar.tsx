interface FilterBarProps {
  filters: string[];
  activeFilter: string;
  onSelectFilter: (filter: string) => void;
}

export function FilterBar({ filters, activeFilter, onSelectFilter }: FilterBarProps) {
  return (
    <div className="flex gap-2">
      {filters.map((f) => (
        <button
          key={f}
          onClick={() => onSelectFilter(f)}
          className={`px-3.5 py-1.5 rounded-full border transition-all cursor-pointer ${
            activeFilter === f
              ? 'border-primary bg-accent text-primary font-semibold'
              : 'border-border bg-card text-text-sub'
          }`}
        >
          {f}
        </button>
      ))}
    </div>
  );
}
