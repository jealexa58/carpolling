interface WebSelectProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder: string;
}

export function WebSelect({ label, value, onChange, options, placeholder }: WebSelectProps) {
  return (
    <div>
      <label className="block mb-1.5 text-xs font-semibold text-text-sub">
        {label}
      </label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full px-3.5 py-2.5 pr-9 rounded-lg border-[1.5px] outline-none appearance-none cursor-pointer ${
            value ? 'border-primary text-foreground' : 'border-border text-muted-foreground'
          }`}
          style={{ background: 'var(--input-background)' }}
        >
          <option value="">{placeholder}</option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground">
          ▾
        </span>
      </div>
    </div>
  );
}
