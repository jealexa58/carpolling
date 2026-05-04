import { pollution as t } from '@/locales';
import { WebSelect } from '../../../components/shared/WebSelect';

interface VehicleSelectorProps {
  brand: string;
  model: string;
  brands: string[];
  availableModels: string[];
  onSelectBrand: (value: string) => void;
  onSelectModel: (value: string) => void;
  onConsult: () => void;
}

export function VehicleSelector({
  brand, model, brands, availableModels,
  onSelectBrand, onSelectModel, onConsult,
}: VehicleSelectorProps) {
  return (
    <>
      <h3 className="text-[15px] font-bold text-foreground mb-4">{t.selector.title}</h3>
      <div className="flex flex-col gap-3.5">
        <WebSelect
          label={t.selector.brandLabel}
          value={brand}
          onChange={onSelectBrand}
          options={brands}
          placeholder={t.selector.brandPlaceholder}
        />
        <WebSelect
          label={t.selector.modelLabel}
          value={model}
          onChange={onSelectModel}
          options={availableModels}
          placeholder={t.selector.modelPlaceholder}
        />
      </div>
      <button
        onClick={onConsult}
        disabled={!model}
        className={`w-full mt-4 py-3 rounded-xl border-none font-bold transition-all ${
          model
            ? 'bg-primary text-white cursor-pointer shadow-[0_4px_14px_rgba(45,106,79,0.25)]'
            : 'bg-accent text-muted-foreground cursor-default'
        }`}
      >
        {t.selector.consultButton}
      </button>
    </>
  );
}
