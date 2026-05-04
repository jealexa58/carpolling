import { ChevronRight, LogOut } from 'lucide-react';
import { common as tc } from '@/locales';
import { PROFILE_MENU } from '../profile.data';

interface ProfileMenuProps {
  onNavigate: (screen: string) => void;
  onLogout: () => void;
}

export function ProfileMenu({ onNavigate, onLogout }: ProfileMenuProps) {
  return (
    <div className="max-w-[1100px] mx-auto px-12 py-8 grid grid-cols-2 gap-5">
      {PROFILE_MENU.map((item) => (
        <button
          key={item.label}
          onClick={() => item.screenTarget && onNavigate(item.screenTarget)}
          className="flex items-center gap-4 bg-card border border-border rounded-[14px] px-5 py-4 cursor-pointer text-left transition-shadow shadow-[0_1px_6px_rgba(45,106,79,0.05)] hover:shadow-[0_4px_12px_rgba(45,106,79,0.1)]"
        >
          <div className="w-11 h-11 rounded-xl bg-accent flex items-center justify-center shrink-0">
            <item.Icon size={22} className="text-primary" />
          </div>
          <div className="flex-1">
            <p className="font-semibold text-foreground">{item.label}</p>
            <p className="text-xs text-text-sub mt-0.5">{item.desc}</p>
          </div>
          <ChevronRight size={18} className="text-muted-foreground" />
        </button>
      ))}
      <button
        onClick={onLogout}
        className="col-span-2 py-3.5 rounded-xl border-[1.5px] border-[#E63946] bg-transparent text-[#E63946] font-semibold cursor-pointer flex items-center justify-center gap-2"
      >
        <LogOut size={16} />
        {tc.actions.logout}
      </button>
    </div>
  );
}
