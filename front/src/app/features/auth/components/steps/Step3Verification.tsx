import { Camera, CheckCircle2 } from 'lucide-react';
import { auth as t } from '@/locales';

interface Step3VerificationProps {
  verified: boolean;
  error?: string;
  onToggle: () => void;
}

export function Step3Verification({ verified, error, onToggle }: Step3VerificationProps) {
  return (
    <div className="flex flex-col gap-2">
      <div
        onClick={onToggle}
        className={`h-[120px] rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-2 cursor-pointer transition-all ${
          verified ? 'border-primary bg-accent' : 'border-mint-dark bg-background'
        }`}
      >
        {verified
          ? <CheckCircle2 size={32} className="text-primary" />
          : <Camera size={32} className="text-text-sub" />
        }
        <p className={`font-semibold ${verified ? 'text-primary' : 'text-text-sub'}`}>
          {verified ? t.register.step3.uploadDone : t.register.step3.uploadPrompt}
        </p>
      </div>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
