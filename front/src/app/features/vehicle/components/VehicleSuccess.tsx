import { CheckCircle2 } from 'lucide-react';
import { vehicle as t } from '@/locales';
import { VehicleFormData } from '../vehicle.types';

interface VehicleSuccessProps {
  data: VehicleFormData;
  onEdit: () => void;
}

export function VehicleSuccess({ data, onEdit }: VehicleSuccessProps) {
  const details = [
    [t.success.fields.placa, data.placa.toUpperCase()],
    [t.success.fields.marca, data.marca],
    [t.success.fields.modelo, data.modelo],
    [t.success.fields.soat, t.success.fields.soatValue],
  ];

  return (
    <div className="flex-1 bg-background flex items-center justify-center p-12">
      <div className="bg-card rounded-[20px] px-14 py-12 max-w-[500px] w-full text-center border border-border shadow-[0_4px_32px_rgba(45,106,79,0.10)]">
        <div className="w-[72px] h-[72px] rounded-full bg-accent flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 size={40} className="text-primary" />
        </div>
        <h2 className="text-[22px] font-extrabold text-foreground mb-2">{t.success.title}</h2>
        <p className="text-text-sub leading-relaxed mb-7">{t.success.description}</p>
        <div className="bg-background rounded-xl px-5 py-4 text-left mb-6">
          {details.map(([k, v]) => (
            <div key={k} className="flex justify-between py-2 border-b border-border">
              <span className="text-text-sub">{k}</span>
              <span className={`font-semibold ${k === t.success.fields.soat ? 'text-primary' : 'text-foreground'}`}>{v}</span>
            </div>
          ))}
        </div>
        <button
          onClick={onEdit}
          className="px-7 py-3 rounded-xl border-[1.5px] border-primary bg-transparent text-primary font-semibold cursor-pointer"
        >
          {t.success.editButton}
        </button>
      </div>
    </div>
  );
}
