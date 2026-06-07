import { User } from 'lucide-react';
import { profile as t } from '@/locales';
import { PROFILE_STATS } from '../profile.data';

export function ProfileHeader() {
  return (
    <div className="px-12 py-10" style={{ background: 'linear-gradient(135deg, #2D6A4F, #1B4332)' }}>
      <div className="max-w-[1100px] mx-auto flex items-center gap-6">
        <div className="w-20 h-20 rounded-full bg-accent flex items-center justify-center border-[3px] border-white/30">
          <User size={40} className="text-primary" />
        </div>
        <div className="flex-1">
          <h1 className="text-white text-2xl font-extrabold">{t.header.name}</h1>
          <p className="text-white/65 mt-0.5">{t.header.email} · {t.header.memberSince}</p>
        </div>
        <div className="flex gap-8">
          {PROFILE_STATS.map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="text-white text-[22px] font-extrabold">{value}</p>
              <p className="text-white/55 text-xs">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
