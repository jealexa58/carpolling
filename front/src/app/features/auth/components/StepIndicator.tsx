import { Check } from 'lucide-react';

interface StepIndicatorProps {
  currentStep: number;
  steps: readonly string[];
}

export function StepIndicator({ currentStep, steps }: StepIndicatorProps) {
  return (
    <div className="flex items-center gap-1.5 mb-6">
      {steps.map((lbl, i) => {
        const isCompleted = i + 1 < currentStep;
        const isActive = i + 1 <= currentStep;
        return (
          <div key={lbl} className="contents">
            <div className="flex items-center gap-1.5">
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                  isActive ? 'bg-primary text-white' : 'bg-mint text-muted-foreground'
                }`}
              >
                {isCompleted ? <Check size={12} strokeWidth={3} /> : i + 1}
              </div>
              <span className={`text-[11px] ${isActive ? 'text-primary font-semibold' : 'text-muted-foreground'}`}>
                {lbl}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={`flex-1 h-px ${isCompleted ? 'bg-primary' : 'bg-border'}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}
