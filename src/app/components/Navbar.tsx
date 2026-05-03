interface NavbarProps {
  screen: string;
  setScreen: (screen: string) => void;
}

export function Navbar({ screen, setScreen }: NavbarProps) {
  const links = [
    { id: 'home', label: 'Inicio' },
    { id: 'search', label: 'Buscar viaje' },
    { id: 'pollution', label: 'Emisiones' },
    { id: 'vehicle', label: 'Mi vehículo' },
  ];

  return (
    <nav className="bg-card border-b border-border flex items-center px-8 h-[60px] gap-2 sticky top-0 z-[200] shrink-0">
      <div
        onClick={() => setScreen('home')}
        className="flex items-center gap-2.5 cursor-pointer mr-8"
      >
        <div className="w-8 h-8 rounded-[10px] bg-primary flex items-center justify-center">
          🌿
        </div>
        <span className="font-extrabold text-primary tracking-tight">
          Carpolling
        </span>
      </div>

      <div className="flex gap-0.5 flex-1">
        {links.map((l) => (
          <button
            key={l.id}
            onClick={() => setScreen(l.id)}
            className={`px-3.5 py-1.5 rounded-lg border-none cursor-pointer transition-all ${
              screen === l.id
                ? 'bg-accent text-primary font-semibold'
                : 'bg-transparent text-text-sub font-medium'
            }`}
          >
            {l.label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2.5">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-accent rounded-full">
          <span>🌿</span>
          <span className="text-xs font-semibold text-primary">
            2.1t CO₂ evitado
          </span>
        </div>
        <div
          onClick={() => setScreen('profile')}
          className="w-9 h-9 rounded-full bg-accent flex items-center justify-center cursor-pointer border-2 border-mint-dark"
        >
          👩‍💻
        </div>
      </div>
    </nav>
  );
}
