import { pollution as t } from '@/locales';
import { ComparisonChart } from '../../features/pollution/components/ComparisonChart';
import { EmissionResult } from '../../features/pollution/components/EmissionResult';
import { TopModels } from '../../features/pollution/components/TopModels';
import { VehicleSelector } from '../../features/pollution/components/VehicleSelector';
import { BRANDS, REFERENCE_COMPARISONS } from '../../features/pollution/pollution.data';
import { usePollutionForm } from '../../features/pollution/usePollutionForm';

export function PollutionScreen() {
  const { brand, model, result, availableModels, topModels, selectBrand, selectModel, consult } = usePollutionForm();

  return (
    <div className="flex-1 overflow-y-auto bg-background">
      <div className="max-w-[1100px] mx-auto px-12 py-9">
        <h1 className="text-2xl font-extrabold text-foreground mb-1.5 tracking-tight">{t.title}</h1>
        <p className="text-text-sub mb-8">{t.subtitle}</p>

        <div className="grid grid-cols-[380px_1fr] gap-7">
          <div className="bg-card rounded-2xl p-6 border border-border h-fit">
            <VehicleSelector
              brand={brand}
              model={model}
              brands={BRANDS}
              availableModels={availableModels}
              onSelectBrand={selectBrand}
              onSelectModel={selectModel}
              onConsult={consult}
            />
            {result && <EmissionResult result={result} />}
          </div>

          <div className="flex flex-col gap-5">
            <ComparisonChart references={REFERENCE_COMPARISONS} result={result} />
            <TopModels models={topModels} />
          </div>
        </div>
      </div>
    </div>
  );
}
