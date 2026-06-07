import { pollution as t } from '@/locales';
import { getCO2Color, getCO2Label } from '../../../utils/emissions.utils';
import { EmissionResult as EmissionResultType } from '../pollution.types';

export function EmissionResult({ result }: { result: EmissionResultType }) {
  const color = getCO2Color(result.co2);
  const label = getCO2Label(result.co2);

  const message =
    result.co2 < 100 ? t.result.messageLow
    : result.co2 < 140 ? t.result.messageMid
    : t.result.messageHigh;

  return (
    <div className="mt-5 border-t border-border pt-5">
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="text-xs text-text-sub mb-0.5">{result.model}</p>
          <p className="text-[28px] font-extrabold text-foreground tracking-tight">
            {result.co2} <span className="font-medium text-text-sub">{t.result.co2Unit}</span>
          </p>
        </div>
        <div className="w-[52px] h-[52px] rounded-[14px] flex items-center justify-center" style={{ background: color + '18' }}>
          <span className="text-2xl font-extrabold">
            {result.co2 < 100 ? '🟢' : result.co2 < 140 ? '🟡' : '🔴'}
          </span>
        </div>
      </div>
      <div className="px-3.5 py-2.5 rounded-[10px] border" style={{ background: color + '12', borderColor: color + '30' }}>
        <p className="font-bold" style={{ color }}>{t.result.categoryLabel} {label}</p>
        <p className="text-xs text-text-sub mt-0.5">{message}</p>
      </div>
    </div>
  );
}
