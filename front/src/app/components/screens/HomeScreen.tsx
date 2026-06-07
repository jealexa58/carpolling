import { Car, MapPin, Search } from 'lucide-react';
import { home as t } from '@/locales';
import { AQIWidget } from '../../features/home/components/AQIWidget';
import { NewsCard } from '../../features/home/components/NewsCard';
import { StatCard } from '../../features/home/components/StatCard';
import { FREQUENT_DESTINATIONS, NEWS, STATS } from '../../features/home/home.data';

const AQI = 48;
const CO2_AVOIDED_TODAY = 2.4;

interface HomeScreenProps {
  setScreen: (screen: string) => void;
}

export function HomeScreen({ setScreen }: HomeScreenProps) {
  return (
    <div className="flex-1 overflow-y-auto bg-background">
      <div className="px-12 pt-12 pb-14" style={{ background: 'linear-gradient(135deg, #2D6A4F 0%, #1B4332 100%)' }}>
        <div className="max-w-[1100px] mx-auto grid grid-cols-[1fr_auto] gap-10 items-center">
          <div>
            <p className="text-white/65 mb-2">{t.greeting}</p>
            <h1 className="text-white text-[34px] font-extrabold leading-tight mb-4 tracking-tight">
              {t.hero.title1}<br />
              <span style={{ color: '#95D5B2' }}>{t.hero.title2}</span>
            </h1>
            <p className="text-white/70 text-[15px] leading-relaxed max-w-[480px] mb-7">
              {t.hero.description}
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setScreen('search')}
                className="px-7 py-3 rounded-xl border-none bg-white text-primary font-bold cursor-pointer flex items-center gap-2 shadow-[0_4px_16px_rgba(0,0,0,0.15)]"
              >
                <Search size={16} /> {t.hero.searchButton}
              </button>
              <button
                onClick={() => setScreen('vehicle')}
                className="px-7 py-3 rounded-xl border-2 border-white/35 bg-transparent text-white font-semibold cursor-pointer flex items-center gap-2"
              >
                <Car size={16} /> {t.hero.offerButton}
              </button>
            </div>
          </div>
          <AQIWidget aqi={AQI} co2AvoidedToday={CO2_AVOIDED_TODAY} />
        </div>
      </div>

      <div className="max-w-[1100px] mx-auto px-12 pt-8 pb-12">
        <div className="grid grid-cols-4 gap-4 mb-10">
          {STATS.map((s) => <StatCard key={s.label} item={s} />)}
        </div>

        <div className="grid grid-cols-[1fr_380px] gap-7">
          <div>
            <h2 className="font-bold text-foreground mb-4">{t.news.title}</h2>
            <div className="grid grid-cols-2 gap-3.5">
              {NEWS.map((n) => <NewsCard key={n.id} item={n} />)}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="bg-card rounded-2xl p-5 border border-border">
              <h3 className="font-bold text-foreground mb-3.5">{t.destinations.title}</h3>
              {FREQUENT_DESTINATIONS.map((dest) => (
                <button
                  key={dest}
                  onClick={() => setScreen('search')}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-[10px] border border-border bg-background cursor-pointer mb-2 text-left transition-colors hover:bg-accent"
                >
                  <MapPin size={14} className="text-primary shrink-0" />
                  <span className="flex-1 font-medium text-foreground">{dest}</span>
                  <span className="text-xs text-muted-foreground">→</span>
                </button>
              ))}
            </div>

            <div className="rounded-2xl p-5" style={{ background: 'linear-gradient(135deg, #2D6A4F, #1B4332)' }}>
              <p className="text-white/70 text-xs mb-1">{t.impact.title}</p>
              <p className="text-white text-[28px] font-extrabold mb-1">47 viajes</p>
              <p className="text-[#95D5B2]">{t.impact.co2Label} 🌍</p>
              <div className="mt-3.5 h-1 bg-white/15 rounded-sm">
                <div className="h-full bg-[#95D5B2] rounded-sm" style={{ width: '62%' }} />
              </div>
              <p className="text-white/50 text-[11px] mt-1.5">{t.impact.progressLabel}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
