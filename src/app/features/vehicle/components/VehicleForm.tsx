import { vehicle as t } from '@/locales';
import { WebInput } from '../../../components/shared/WebInput';
import { VehicleFormData } from '../vehicle.types';

interface VehicleFormProps {
  data: VehicleFormData;
  onChangeField: (field: keyof VehicleFormData, value: string) => void;
}

export function VehicleForm({ data, onChangeField }: VehicleFormProps) {
  return (
    <div className="bg-card rounded-2xl p-7 border border-border mb-5">
      <h3 className="text-[15px] font-bold text-foreground mb-5">{t.form.title}</h3>
      <div className="grid grid-cols-2 gap-3.5 mb-3.5">
        <WebInput label={t.form.placaLabel} value={data.placa} onChange={(v) => onChangeField('placa', v)} placeholder={t.form.placaPlaceholder} />
        <WebInput label={t.form.marcaLabel} value={data.marca} onChange={(v) => onChangeField('marca', v)} placeholder={t.form.marcaPlaceholder} />
      </div>
      <WebInput label={t.form.modeloLabel} value={data.modelo} onChange={(v) => onChangeField('modelo', v)} placeholder={t.form.modeloPlaceholder} />
    </div>
  );
}
