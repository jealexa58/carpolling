import { Car, Home, Leaf, Search, User, Wind } from 'lucide-react';
import { common as t } from '@/locales';

interface NavbarProps {
  screen: string;
  setScreen: (screen: string) => void;
}

const NAV_LINKS = [
  { id: 'home', label: t.nav.home, Icon: Home },
  { id: 'search', label: t.nav.search, Icon: Search },
  { id: 'pollution', label: t.nav.emissions, Icon: Wind },
  { id: 'vehicle', label: t.nav.vehicle, Icon: Car },
] as const;

export function Navbar({ screen, setScreen }: NavbarProps) {
  return (
    <nav className="bg-card border-b border-border flex items-center px-8 h-[60px] gap-2 sticky top-0 z-[200] shrink-0">
      <button
        onClick={() => setScreen('home')}
        className="flex items-center gap-2.5 cursor-pointer mr-8 bg-transparent border-none p-0"
      >
        <div className="w-8 h-8 rounded-[10px] bg-primary flex items-center justify-center">
          <Leaf size={16} className="text-white" />
        </div>
        <span className="font-extrabold text-primary tracking-tight">{t.app.name}</span>
      </button>

      <div className="flex gap-0.5 flex-1">
        {NAV_LINKS.map(({ id, label, Icon }) => (
          <button
            key={id}
            onClick={() => setScreen(id)}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border-none cursor-pointer transition-all ${
              screen === id
                ? 'bg-accent text-primary font-semibold'
                : 'bg-transparent text-text-sub font-medium'
            }`}
          >
            <Icon size={14} />
            {label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2.5">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-accent rounded-full">
          <Leaf size={14} className="text-primary" />
          <span className="text-xs font-semibold text-primary">2.1t {t.nav.co2EvitadoLabel}</span>
        </div>
        <button
          onClick={() => setScreen('profile')}
          className="w-9 h-9 rounded-full bg-accent flex items-center justify-center cursor-pointer border-2 border-mint-dark"
        >
          <User size={18} className="text-primary" />
        </button>
      </div>
    </nav>
  );
}
