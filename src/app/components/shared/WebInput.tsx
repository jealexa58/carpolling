import { useState } from 'react';

interface WebInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
  error?: string;
}

export function WebInput({ label, value, onChange, type = 'text', placeholder, error }: WebInputProps) {
  const [focused, setFocused] = useState(false);

  return (
    <div>
      <label className="block mb-1.5 text-xs font-semibold text-text-sub">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={placeholder}
        className={`w-full px-3.5 py-2.5 rounded-lg border-[1.5px] transition-all outline-none ${
          error
            ? 'border-red-400 shadow-[0_0_0_3px_rgba(239,68,68,0.1)]'
            : focused
            ? 'border-primary shadow-[0_0_0_3px_rgba(45,106,79,0.1)]'
            : 'border-border'
        }`}
        style={{ background: 'var(--input-background)' }}
      />
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}
