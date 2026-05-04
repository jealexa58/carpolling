import { vehicle as t } from '@/locales';

export function HowItWorks() {
  return (
    <div className="flex flex-col gap-4">
      <div className="bg-card rounded-2xl p-6 border border-border">
        <h3 className="font-bold text-foreground mb-4">{t.howItWorks.title}</h3>
        {t.howItWorks.steps.map((s) => (
          <div key={s.num} className="flex gap-3.5 mb-4">
            <div className="w-8 h-8 rounded-[10px] bg-accent flex items-center justify-center text-[11px] font-extrabold text-primary shrink-0">
              {s.num}
            </div>
            <div>
              <p className="font-semibold text-foreground mb-0.5">{s.title}</p>
              <p className="text-xs text-text-sub leading-snug">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="rounded-2xl p-6" style={{ background: 'linear-gradient(135deg, #2D6A4F, #1B4332)' }}>
        <p className="text-[#95D5B2] text-xs mb-1">{t.howItWorks.earningsLabel}</p>
        <p className="text-white text-[28px] font-extrabold mb-1">{t.howItWorks.earningsAmount}</p>
        <p className="text-white/65">{t.howItWorks.earningsDesc}</p>
      </div>
    </div>
  );
}
