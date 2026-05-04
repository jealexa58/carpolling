import { BadgeCheck, Clock, MessageCircle, Users } from 'lucide-react';
import { search as t } from '@/locales';
import { getCO2Color } from '../../../utils/emissions.utils';
import { Ride } from '../search.types';

export function RideCard({ ride }: { ride: Ride }) {
  const co2Color = getCO2Color(ride.co2);

  return (
    <div className="bg-card rounded-2xl p-5 border border-border shadow-[0_2px_10px_rgba(45,106,79,0.06)]">
      <div className="flex gap-3.5 mb-3.5">
        <div className="relative shrink-0">
          <div className="w-[52px] h-[52px] rounded-[14px] bg-accent flex items-center justify-center text-[26px]">
            {ride.avatar}
          </div>
          {ride.verified && (
            <div className="absolute -bottom-0.5 -right-0.5 w-[18px] h-[18px] rounded-full bg-blue border-2 border-white flex items-center justify-center">
              <BadgeCheck size={11} className="text-white" />
            </div>
          )}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-1.5 mb-0.5">
            <span className="text-[15px] font-bold text-foreground">{ride.driver}</span>
            {ride.verified && (
              <span className="bg-blue/10 text-blue text-[9px] font-bold px-1.5 py-0.5 rounded">
                {t.card.verified}
              </span>
            )}
          </div>
          <div className="flex items-center gap-0.5 mb-0.5">
            {'★★★★★'.split('').map((s, i) => (
              <span key={i} className="text-[11px]" style={{ color: i < Math.round(ride.rating) ? '#F4A261' : '#B7E4C7' }}>
                {s}
              </span>
            ))}
            <span className="text-[11px] text-muted-foreground ml-1">
              {ride.rating} ({ride.reviews} reseñas)
            </span>
          </div>
          <p className="text-xs text-text-sub">{ride.car}</p>
        </div>
        <div className="text-right">
          <p className="font-extrabold text-primary">{ride.price}</p>
          <p className="text-[11px] text-muted-foreground">{t.card.perPerson}</p>
        </div>
      </div>

      <div className="bg-background rounded-[10px] px-3.5 py-2.5 mb-3 flex gap-5">
        <div className="flex items-center gap-1.5">
          <Clock size={13} className="text-text-sub" />
          <span className="text-xs text-foreground font-medium">{ride.time}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Users size={13} className="text-text-sub" />
          <span className="text-xs text-foreground font-medium">
            {ride.seats} {ride.seats === 1 ? t.card.seatSingular : t.card.seatPlural}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full" style={{ background: co2Color }} />
          <span className="text-xs font-semibold" style={{ color: co2Color }}>
            {ride.co2}{t.card.co2Unit}
          </span>
        </div>
      </div>

      <div className="flex gap-2 mb-3.5 flex-wrap">
        {ride.tags.map((tag) => (
          <span key={tag} className="text-[11px] bg-accent text-primary px-2 py-0.5 rounded-full font-medium">
            {tag}
          </span>
        ))}
      </div>

      <a
        href={`https://wa.me/573000000000?text=Hola ${ride.driver}, vi tu viaje en Carpolling`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 w-full py-2.5 rounded-[10px] border-none bg-[#25D366] text-white font-bold cursor-pointer no-underline"
      >
        <MessageCircle size={16} /> {t.card.contactButton}
      </a>
    </div>
  );
}
