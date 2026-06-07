import { Camera, Check, FileText, Lock } from 'lucide-react';
import { vehicle as t } from '@/locales';

interface SoatUploadProps {
  uploaded: boolean;
  onToggle: () => void;
}

export function SoatUpload({ uploaded, onToggle }: SoatUploadProps) {
  return (
    <div className="bg-card rounded-2xl p-7 border border-border">
      <h3 className="text-[15px] font-bold text-foreground mb-4">{t.soat.title}</h3>
      <div
        onClick={onToggle}
        className={`p-5 rounded-xl border-2 border-dashed flex items-center gap-4 cursor-pointer transition-all ${
          uploaded ? 'border-primary bg-accent' : 'border-mint-dark bg-background'
        }`}
      >
        <div className={`w-[52px] h-16 rounded-[10px] flex items-center justify-center shrink-0 relative ${uploaded ? 'bg-primary/15' : 'bg-accent'}`}>
          {uploaded
            ? <FileText size={26} className="text-primary" />
            : <Camera size={26} className="text-text-sub" />
          }
          {uploaded && (
            <div className="absolute -bottom-1 -right-1 w-[18px] h-[18px] rounded-full bg-primary border-2 border-white flex items-center justify-center">
              <Check size={10} strokeWidth={3} className="text-white" />
            </div>
          )}
        </div>
        <div>
          <p className={`font-semibold ${uploaded ? 'text-primary' : 'text-text-sub'}`}>
            {uploaded ? t.soat.uploadDone : t.soat.uploadPrompt}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            {uploaded ? t.soat.uploadSize : t.soat.uploadHint}
          </p>
        </div>
      </div>
      <div className="mt-3.5 rounded-[10px] px-4 py-3 flex gap-2.5" style={{ background: '#0077B60e', border: '1px solid #0077B622' }}>
        <Lock size={14} className="text-[#0077B6] shrink-0 mt-0.5" />
        <p className="text-xs text-[#0077B6] leading-relaxed">{t.soat.privacyNotice}</p>
      </div>
    </div>
  );
}
