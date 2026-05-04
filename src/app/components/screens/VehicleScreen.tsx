import { vehicle as t } from '@/locales';
import { HowItWorks } from '../../features/vehicle/components/HowItWorks';
import { SoatUpload } from '../../features/vehicle/components/SoatUpload';
import { VehicleForm } from '../../features/vehicle/components/VehicleForm';
import { VehicleSuccess } from '../../features/vehicle/components/VehicleSuccess';
import { useVehicleForm } from '../../features/vehicle/useVehicleForm';

export function VehicleScreen() {
  const { formData, saved, isComplete, updateField, handleSave, resetSaved } = useVehicleForm();

  if (saved) {
    return <VehicleSuccess data={formData} onEdit={resetSaved} />;
  }

  return (
    <div className="flex-1 overflow-y-auto bg-background">
      <div className="max-w-[1100px] mx-auto px-12 py-9">
        <h1 className="text-2xl font-extrabold text-foreground mb-1.5">{t.title}</h1>
        <p className="text-text-sub mb-9">{t.subtitle}</p>

        <div className="grid grid-cols-[560px_1fr] gap-7">
          <div>
            <VehicleForm
              data={formData}
              onChangeField={(field, value) => updateField(field, value as string)}
            />
            <SoatUpload
              uploaded={formData.soatUploaded}
              onToggle={() => updateField('soatUploaded', !formData.soatUploaded)}
            />
            <button
              onClick={handleSave}
              disabled={!isComplete}
              className={`w-full mt-5 py-4 rounded-xl border-none font-bold transition-all ${
                isComplete
                  ? 'bg-primary text-white cursor-pointer shadow-[0_4px_16px_rgba(45,106,79,0.27)]'
                  : 'bg-accent text-muted-foreground cursor-default'
              }`}
            >
              {t.registerButton}
            </button>
          </div>
          <HowItWorks />
        </div>
      </div>
    </div>
  );
}
