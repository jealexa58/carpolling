import { Wind } from 'lucide-react';
import { home as t } from '@/locales';

interface AQIWidgetProps {
  aqi: number;
  co2AvoidedToday: number;
}

export function AQIWidget({ aqi, co2AvoidedToday }: AQIWidgetProps) {
  const dashOffset = 220 - (aqi / 300) * 220;

  return (
    <div
      className="rounded-[20px] px-7 py-6 min-w-[240px] border border-white/20"
      style={{ background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(12px)' }}
    >
      <div className="flex items-center gap-1.5 mb-3.5">
        <Wind size={12} className="text-white/65" />
        <p className="text-white/65 text-xs">{t.aqi.sectionLabel}</p>
      </div>
      <div className="flex items-center gap-4">
        <svg width={80} height={80} viewBox="0 0 80 80">
          <circle cx={40} cy={40} r={35} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth={8} />
          <circle
            cx={40} cy={40} r={35} fill="none" stroke="#95D5B2" strokeWidth={8}
            strokeDasharray={220} strokeDashoffset={dashOffset}
            strokeLinecap="round" transform="rotate(-90 40 40)"
          />
          <text x={40} y={45} textAnchor="middle" fill="#fff" fontSize={20} fontWeight={800} fontFamily="Inter">
            {aqi}
          </text>
        </svg>
        <div>
          <p className="text-[#95D5B2] text-[22px] font-extrabold mb-0.5">{t.aqi.statusGood}</p>
          <p className="text-white/60 text-xs">{t.aqi.aqiRange}</p>
          <p className="text-white/50 text-[11px] mt-2">{t.aqi.avoidedToday}</p>
          <p className="text-white font-bold">{co2AvoidedToday} {t.aqi.co2Unit}</p>
        </div>
      </div>
    </div>
  );
}
