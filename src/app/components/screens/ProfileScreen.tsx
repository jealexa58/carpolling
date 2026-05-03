interface ProfileScreenProps {
  setScreen: (screen: string) => void;
}

export function ProfileScreen({ setScreen }: ProfileScreenProps) {
  return (
    <div className="flex-1 overflow-y-auto bg-background">
      <div
        className="px-12 py-10"
        style={{
          background: 'linear-gradient(135deg, #2D6A4F, #1B4332)',
        }}
      >
        <div className="max-w-[1100px] mx-auto flex items-center gap-6">
          <div className="w-20 h-20 rounded-full bg-accent flex items-center justify-center text-[40px] border-[3px] border-white/30">
            👩‍💻
          </div>
          <div className="flex-1">
            <h1 className="text-white text-2xl font-extrabold">
              Camila Torres
            </h1>
            <p className="text-white/65 mt-0.5">
              camila@email.com · Miembro desde Ene 2024
            </p>
          </div>
          <div className="flex gap-8">
            {[
              ['47', 'Viajes'],
              ['2.1t', 'CO₂ evitado'],
              ['4.9★', 'Rating'],
            ].map(([v, l]) => (
              <div key={l} className="text-center">
                <p className="text-white text-[22px] font-extrabold">{v}</p>
                <p className="text-white/55 text-xs">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="max-w-[1100px] mx-auto px-12 py-8 grid grid-cols-2 gap-5">
        {[
          {
            icon: '🚗',
            label: 'Mi vehículo',
            desc: 'Toyota Corolla · ABC 123',
            action: () => setScreen('vehicle'),
          },
          {
            icon: '📊',
            label: 'Mis emisiones',
            desc: 'Ver historial de CO₂',
            action: () => setScreen('pollution'),
          },
          {
            icon: '💳',
            label: 'Métodos de pago',
            desc: 'Nequi, PSE, Efecty',
            action: () => {},
          },
          {
            icon: '🔔',
            label: 'Notificaciones',
            desc: 'Gestionar alertas',
            action: () => {},
          },
          {
            icon: '🔒',
            label: 'Seguridad',
            desc: 'Contraseña y verificación',
            action: () => {},
          },
          {
            icon: '❓',
            label: 'Ayuda y soporte',
            desc: 'Centro de ayuda, chat',
            action: () => {},
          },
        ].map((item) => (
          <button
            key={item.label}
            onClick={item.action}
            className="flex items-center gap-4 bg-card border border-border rounded-[14px] px-5 py-4 cursor-pointer text-left transition-shadow shadow-[0_1px_6px_rgba(45,106,79,0.05)] hover:shadow-[0_4px_12px_rgba(45,106,79,0.1)]"
          >
            <div className="w-11 h-11 rounded-xl bg-accent flex items-center justify-center text-[22px] shrink-0">
              {item.icon}
            </div>
            <div className="flex-1">
              <p className="font-semibold text-foreground">{item.label}</p>
              <p className="text-xs text-text-sub mt-0.5">{item.desc}</p>
            </div>
            <span className="text-muted-foreground">›</span>
          </button>
        ))}
        <button
          onClick={() => setScreen('auth')}
          className="col-span-2 py-3.5 rounded-xl border-[1.5px] border-[#E63946] bg-transparent text-[#E63946] font-semibold cursor-pointer"
        >
          Cerrar sesión
        </button>
      </div>
    </div>
  );
}
