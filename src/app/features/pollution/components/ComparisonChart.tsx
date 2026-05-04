import { pollution as t } from '@/locales';
import { getCO2Color } from '../../../utils/emissions.utils';
import { CompareItem, EmissionResult } from '../pollution.types';

interface ComparisonChartProps {
  references: CompareItem[];
  result: EmissionResult | null;
}

export function ComparisonChart({ references, result }: ComparisonChartProps) {
  const items: CompareItem[] = [
    ...(result ? [{ label: result.model, value: result.co2, color: getCO2Color(result.co2) }] : []),
    ...references,
  ];

  return (
    <div className="bg-card rounded-2xl p-6 border border-border">
      <h3 className="text-[15px] font-bold text-foreground mb-4">{t.comparison.title}</h3>
      {items.map((d) => (
        <div key={d.label} className="mb-3.5">
          <div className="flex justify-between mb-1.5">
            <span className={`text-foreground ${result && d.label === result.model ? 'font-bold' : ''}`}>
              {d.label}
            </span>
            <span className="font-bold" style={{ color: d.color }}>{d.value} {t.comparison.unit}</span>
          </div>
          <div className="h-2.5 bg-accent rounded-[5px] overflow-hidden">
            <div
              className="h-full rounded-[5px] transition-all duration-700 ease-out"
              style={{ width: `${Math.min(d.value / 1.8, 100)}%`, background: d.color }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
