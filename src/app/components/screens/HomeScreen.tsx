interface HomeScreenProps {
  setScreen: (screen: string) => void;
}

export function HomeScreen({ setScreen }: HomeScreenProps) {
  const aqi = 48;
  const dashOffset = 220 - (aqi / 300) * 220;

  const news = [
    {
      id: 1,
      emoji: '🚗',
      tag: 'Movilidad',
      title: 'Bogotá reduce 12% emisiones con carpooling corporativo',
      sub: 'Ministerio de Transporte · hace 2h',
      color: '#2D6A4F',
    },
    {
      id: 2,
      emoji: '🌳',
      tag: 'Ambiente',
      title: 'Nuevas zonas libres de vehículos en Bogotá para 2026',
      sub: 'El Tiempo · hace 5h',
      color: '#52B788',
    },
    {
      id: 3,
      emoji: '🤖',
      tag: 'Tecnología',
      title: 'IA optimiza rutas compartidas y reduce tiempos 18%',
      sub: 'TechCrunch · ayer',
      color: '#0077B6',
    },
    {
      id: 4,
      emoji: '⚡',
      tag: 'Vehículos',
      title: 'Subsidios para vehículos eléctricos en Colombia 2026',
      sub: 'Semana · ayer',
      color: '#F4A261',
    },
  ];

  const stats = [
    { value: '3.2M', label: 'kg CO₂ evitados', icon: '🌍' },
    { value: '18.400', label: 'viajes compartidos', icon: '🚗' },
    { value: '4.200', label: 'conductores activos', icon: '👥' },
    { value: '92%', label: 'satisfacción', icon: '⭐' },
  ];

  return (
    <div className="flex-1 overflow-y-auto bg-background">
      <div
        className="px-12 pt-12 pb-14"
        style={{
          background: 'linear-gradient(135deg, #2D6A4F 0%, #1B4332 100%)',
        }}
      >
        <div className="max-w-[1100px] mx-auto grid grid-cols-[1fr_auto] gap-10 items-center">
          <div>
            <p className="text-white/65 mb-2">Buenos días, Camila 👋</p>
            <h1 className="text-white text-[34px] font-extrabold leading-tight mb-4 tracking-tight">
              Mueve Bogotá de forma
              <br />
              <span style={{ color: '#95D5B2' }}>más limpia e inteligente</span>
            </h1>
            <p className="text-white/70 text-[15px] leading-relaxed max-w-[480px] mb-7">
              Comparte tu viaje, reduce emisiones y conecta con personas de tu
              ruta.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setScreen('search')}
                className="px-7 py-3 rounded-xl border-none bg-white text-primary font-bold cursor-pointer flex items-center gap-2 shadow-[0_4px_16px_rgba(0,0,0,0.15)]"
              >
                <span>🔍</span> Buscar viaje
              </button>
              <button
                onClick={() => setScreen('vehicle')}
                className="px-7 py-3 rounded-xl border-2 border-white/35 bg-transparent text-white font-semibold cursor-pointer flex items-center gap-2"
              >
                <span>🚗</span> Ofrecer viaje
              </button>
            </div>
          </div>

          <div
            className="rounded-[20px] px-7 py-6 min-w-[240px] border border-white/20"
            style={{
              background: 'rgba(255,255,255,0.12)',
              backdropFilter: 'blur(12px)',
            }}
          >
            <p className="text-white/65 text-xs mb-3.5">
              CALIDAD DEL AIRE · BOGOTÁ
            </p>
            <div className="flex items-center gap-4">
              <svg width={80} height={80} viewBox="0 0 80 80">
                <circle
                  cx={40}
                  cy={40}
                  r={35}
                  fill="none"
                  stroke="rgba(255,255,255,0.15)"
                  strokeWidth={8}
                />
                <circle
                  cx={40}
                  cy={40}
                  r={35}
                  fill="none"
                  stroke="#95D5B2"
                  strokeWidth={8}
                  strokeDasharray={220}
                  strokeDashoffset={dashOffset}
                  strokeLinecap="round"
                  transform="rotate(-90 40 40)"
                />
                <text
                  x={40}
                  y={45}
                  textAnchor="middle"
                  fill="#fff"
                  fontSize={20}
                  fontWeight={800}
                  fontFamily="Inter"
                >
                  {aqi}
                </text>
              </svg>
              <div>
                <p className="text-[#95D5B2] text-[22px] font-extrabold mb-0.5">
                  Buena
                </p>
                <p className="text-white/60 text-xs">AQI 0-50</p>
                <p className="text-white/50 text-[11px] mt-2">Hoy evitaste</p>
                <p className="text-white font-bold">2.4 kg CO₂</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1100px] mx-auto px-12 pt-8 pb-12">
        <div className="grid grid-cols-4 gap-4 mb-10">
          {stats.map((s) => (
            <div
              key={s.label}
              className="bg-card rounded-2xl px-5 py-5 border border-border shadow-[0_1px_8px_rgba(45,106,79,0.06)]"
            >
              <div className="text-[28px] mb-2">{s.icon}</div>
              <p className="text-2xl font-extrabold text-foreground tracking-tight mb-0.5">
                {s.value}
              </p>
              <p className="text-xs text-text-sub">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-[1fr_380px] gap-7">
          <div>
            <h2 className="font-bold text-foreground mb-4">
              Sostenibilidad y movilidad
            </h2>
            <div className="grid grid-cols-2 gap-3.5">
              {news.map((n) => (
                <div
                  key={n.id}
                  className="bg-card rounded-2xl p-4 border border-border cursor-pointer transition-shadow shadow-[0_1px_6px_rgba(45,106,79,0.05)] hover:shadow-[0_4px_12px_rgba(45,106,79,0.1)]"
                >
                  <div className="text-[32px] mb-3">{n.emoji}</div>
                  <span
                    className="text-[10px] font-bold px-2 py-0.5 rounded-full inline-block mb-2"
                    style={{
                      background: n.color + '18',
                      color: n.color,
                    }}
                  >
                    {n.tag}
                  </span>
                  <p className="font-semibold text-foreground leading-snug mb-1.5">
                    {n.title}
                  </p>
                  <p className="text-[11px] text-muted-foreground">{n.sub}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="bg-card rounded-2xl p-5 border border-border">
              <h3 className="font-bold text-foreground mb-3.5">
                Destinos frecuentes
              </h3>
              {['Centro Salitre', 'Zona Rosa', 'Aeropuerto El Dorado'].map(
                (dest) => (
                  <button
                    key={dest}
                    onClick={() => setScreen('search')}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-[10px] border border-border bg-background cursor-pointer mb-2 text-left transition-colors hover:bg-accent"
                  >
                    <span>📍</span>
                    <span className="flex-1 font-medium text-foreground">
                      {dest}
                    </span>
                    <span className="text-xs text-muted-foreground">→</span>
                  </button>
                )
              )}
            </div>

            <div
              className="rounded-2xl p-5"
              style={{
                background: 'linear-gradient(135deg, #2D6A4F, #1B4332)',
              }}
            >
              <p className="text-white/70 text-xs mb-1">Tu impacto este mes</p>
              <p className="text-white text-[28px] font-extrabold mb-1">
                47 viajes
              </p>
              <p className="text-[#95D5B2]">= 89 kg CO₂ evitados 🌍</p>
              <div className="mt-3.5 h-1 bg-white/15 rounded-sm">
                <div
                  className="h-full bg-[#95D5B2] rounded-sm"
                  style={{ width: '62%' }}
                ></div>
              </div>
              <p className="text-white/50 text-[11px] mt-1.5">
                62% de tu meta mensual
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
