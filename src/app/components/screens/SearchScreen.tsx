import { useState } from 'react';

export function SearchScreen() {
  const [query, setQuery] = useState('');
  const [searched, setSearched] = useState(false);
  const [filter, setFilter] = useState('todos');

  const rides = [
    {
      id: 1,
      driver: 'Juan Martínez',
      rating: 4.9,
      reviews: 87,
      car: 'Toyota Corolla 2023',
      time: '07:30 AM',
      seats: 2,
      co2: 102,
      price: '$8.000',
      verified: true,
      avatar: '👨‍💼',
      route: 'Chapinero → Salitre',
      tags: ['Música suave', 'Sin mascotas'],
    },
    {
      id: 2,
      driver: 'Ana Ramírez',
      rating: 5.0,
      reviews: 134,
      car: 'Renault Sandero 2023',
      time: '07:45 AM',
      seats: 3,
      co2: 94,
      price: '$7.500',
      verified: true,
      avatar: '👩‍💻',
      route: 'Usaquén → Salitre',
      tags: ['Silencio preferido', 'A/C'],
    },
    {
      id: 3,
      driver: 'Carlos Vega',
      rating: 4.7,
      reviews: 52,
      car: 'Kia Picanto 2023',
      time: '08:00 AM',
      seats: 1,
      co2: 86,
      price: '$6.000',
      verified: false,
      avatar: '🧑‍🎤',
      route: 'Chapinero → Salitre',
      tags: ['Conversación'],
    },
    {
      id: 4,
      driver: 'Lucía Herrera',
      rating: 4.8,
      reviews: 71,
      car: 'Mazda3 2023',
      time: '08:15 AM',
      seats: 2,
      co2: 108,
      price: '$8.500',
      verified: true,
      avatar: '👩‍🏫',
      route: 'Teusaquillo → Salitre',
      tags: ['Música suave', 'A/C'],
    },
  ];

  const filters = [
    'todos',
    'más baratos',
    'menos CO₂',
    'mejor rating',
    'más asientos',
  ];
  const getColor = (v: number) =>
    v < 100 ? '#2D6A4F' : v < 140 ? '#F4A261' : '#E63946';

  return (
    <div className="flex-1 overflow-y-auto bg-background">
      <div className="bg-card border-b border-border px-12 py-5">
        <div className="max-w-[1100px] mx-auto">
          <div className="flex gap-3 items-center mb-3.5">
            <div className="flex-1 flex items-center gap-3 bg-background border-[1.5px] border-border rounded-[10px] px-4 py-3">
              <span>📍</span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && query && setSearched(true)}
                placeholder="¿A dónde quieres ir? (ej: Salitre, Zona Rosa...)"
                className="flex-1 border-none bg-transparent outline-none text-foreground"
              />
            </div>
            <div className="flex items-center gap-3 bg-background border-[1.5px] border-border rounded-[10px] px-4 py-3 min-w-[140px]">
              <span>🕐</span>
              <span className="text-text-sub">Hoy, 07:30</span>
            </div>
            <button
              onClick={() => query && setSearched(true)}
              className="px-7 py-3 rounded-[10px] border-none bg-primary text-white font-bold cursor-pointer shadow-[0_4px_14px_rgba(45,106,79,0.25)]"
            >
              Buscar
            </button>
          </div>
          {searched && (
            <div className="flex gap-2">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3.5 py-1.5 rounded-full border transition-all cursor-pointer ${
                    filter === f
                      ? 'border-primary bg-accent text-primary font-semibold'
                      : 'border-border bg-card text-text-sub'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="max-w-[1100px] mx-auto px-12 py-7">
        {!searched ? (
          <div className="flex flex-col items-center pt-15 gap-2">
            <span className="text-[52px]">🗺️</span>
            <h3 className="font-bold text-foreground mt-2">
              ¿A dónde vas hoy?
            </h3>
            <p className="text-text-sub">
              Ingresa tu destino arriba para encontrar viajes disponibles
            </p>
          </div>
        ) : (
          <>
            <p className="text-text-sub mb-5">
              <strong className="text-foreground">{rides.length} viajes</strong>{' '}
              disponibles hacia{' '}
              <strong className="text-primary">{query}</strong> · Mañana, 07:30
            </p>
            <div className="grid grid-cols-2 gap-4">
              {rides.map((ride) => (
                <div
                  key={ride.id}
                  className="bg-card rounded-2xl p-5 border border-border shadow-[0_2px_10px_rgba(45,106,79,0.06)]"
                >
                  <div className="flex gap-3.5 mb-3.5">
                    <div className="relative shrink-0">
                      <div className="w-[52px] h-[52px] rounded-[14px] bg-accent flex items-center justify-center text-[26px]">
                        {ride.avatar}
                      </div>
                      {ride.verified && (
                        <div className="absolute -bottom-0.5 -right-0.5 w-[18px] h-[18px] rounded-full bg-blue border-2 border-white flex items-center justify-center text-[9px] text-white">
                          ✓
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <span className="text-[15px] font-bold text-foreground">
                          {ride.driver}
                        </span>
                        {ride.verified && (
                          <span className="bg-blue/10 text-blue text-[9px] font-bold px-1.5 py-0.5 rounded">
                            VERIFICADO
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-0.5 mb-0.5">
                        {'★★★★★'.split('').map((s, i) => (
                          <span
                            key={i}
                            className="text-[11px]"
                            style={{
                              color:
                                i < Math.round(ride.rating)
                                  ? '#F4A261'
                                  : '#B7E4C7',
                            }}
                          >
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
                      <p className="font-extrabold text-primary">
                        {ride.price}
                      </p>
                      <p className="text-[11px] text-muted-foreground">
                        por persona
                      </p>
                    </div>
                  </div>

                  <div className="bg-background rounded-[10px] px-3.5 py-2.5 mb-3 flex gap-5">
                    <div className="flex items-center gap-1.5">
                      <span>🕐</span>
                      <span className="text-xs text-foreground font-medium">
                        {ride.time}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span>💺</span>
                      <span className="text-xs text-foreground font-medium">
                        {ride.seats} {ride.seats === 1 ? 'asiento' : 'asientos'}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ background: getColor(ride.co2) }}
                      ></div>
                      <span
                        className="text-xs font-semibold"
                        style={{ color: getColor(ride.co2) }}
                      >
                        {ride.co2}g CO₂/km
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2 mb-3.5 flex-wrap">
                    {ride.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] bg-accent text-primary px-2 py-0.5 rounded-full font-medium"
                      >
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
                    <span>💬</span> Contactar por WhatsApp
                  </a>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
