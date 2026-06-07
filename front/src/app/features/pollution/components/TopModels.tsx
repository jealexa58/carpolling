import { Trophy } from 'lucide-react';
import { pollution as t } from '@/locales';
import { getCO2Color } from '../../../utils/emissions.utils';

interface TopModelsProps {
  models: [string, number][];
}

export function TopModels({ models }: TopModelsProps) {
  return (
    <div className="bg-card rounded-2xl p-6 border border-border">
      <h3 className="text-[15px] font-bold text-foreground mb-4 flex items-center gap-2">
        <Trophy size={16} className="text-[#F4A261]" />
        {t.topModels.title}
      </h3>
      <div className="flex flex-col gap-2.5">
        {models.map(([name, val], i) => (
          <div key={name} className="flex items-center gap-3 px-3.5 py-2.5 bg-background rounded-[10px]">
            <span className={`font-extrabold min-w-[18px] ${i === 0 ? 'text-[#F4A261]' : 'text-muted-foreground'}`}>
              #{i + 1}
            </span>
            <span className="flex-1 font-medium text-foreground">{name}</span>
            <span className="font-bold" style={{ color: getCO2Color(val) }}>{val} g/km</span>
          </div>
        ))}
      </div>
    </div>
  );
}
