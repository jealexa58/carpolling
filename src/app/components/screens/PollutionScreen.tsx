import { useState } from 'react';
import { WebSelect } from '../shared/WebSelect';

export function PollutionScreen() {
  const [marca, setMarca] = useState('');
  const [modelo, setModelo] = useState('');
  const [result, setResult] = useState<{ co2: number } | null>(null);

  const marcas = ['Toyota', 'Chevrolet', 'Renault', 'Mazda', 'Kia'];
  const modelos: Record<string, string[]> = {
    Toyota: ['Corolla 2023', 'RAV4 2023', 'Prius 2024'],
    Chevrolet: ['Spark 2023', 'Tracker 2023'],
    Renault: ['Sandero 2023', 'Duster 2023'],
    Mazda: ['CX-5 2023', 'Mazda3 2023'],
    Kia: ['Picanto 2023', 'Sportage 2023'],
  };
  const co2Data: Record<string, number> = {
    'Corolla 2023': 102,
    'RAV4 2023': 148,
    'Prius 2024': 60,
    'Spark 2023': 88,
    'Tracker 2023': 132,
    'Sandero 2023': 94,
    'Duster 2023': 155,
    'CX-5 2023': 142,
    'Mazda3 2023': 108,
    'Picanto 2023': 86,
    'Sportage 2023': 138,
  };
  const getColor = (v: number) =>
    v < 100 ? '#2D6A4F' : v < 140 ? '#F4A261' : '#E63946';
  const getLabel = (v: number) =>
    v < 100 ? 'Baja' : v < 140 ? 'Moderada' : 'Alta';
  const compare = [
    { label: 'Promedio Colombia', value: 134, color: '#F4A261' },
    { label: 'Referencia Unión Europea', value: 95, color: '#0077B6' },
    { label: 'Meta 2030 Colombia', value: 80, color: '#2D6A4F' },
  ];

  const topModels = Object.entries(co2Data)
    .sort((a, b) => a[1] - b[1])
    .slice(0, 5);

  return (
    <div className="flex-1 overflow-y-auto bg-background">
      <div className="max-w-[1100px] mx-auto px-12 py-9">
        <h1 className="text-2xl font-extrabold text-foreground mb-1.5 tracking-tight">
          Consulta de Emisiones
        </h1>
        <p className="text-text-sub mb-8">
          Conoce el índice de CO₂ de cualquier vehículo y compáralo con
          estándares nacionales e internacionales
        </p>

        <div className="grid grid-cols-[380px_1fr] gap-7">
          <div className="bg-card rounded-2xl p-6 border border-border h-fit">
            <h3 className="text-[15px] font-bold text-foreground mb-4">
              Buscar vehículo
            </h3>
            <div className="flex flex-col gap-3.5">
              <WebSelect
                label="Marca"
                value={marca}
                onChange={(v) => {
                  setMarca(v);
                  setModelo('');
                  setResult(null);
                }}
                options={marcas}
                placeholder="Selecciona marca"
              />
              <WebSelect
                label="Modelo y año"
                value={modelo}
                onChange={(v) => {
                  setModelo(v);
                  setResult(null);
                }}
                options={marca ? modelos[marca] || [] : []}
                placeholder="Selecciona modelo"
              />
            </div>
            <button
              onClick={() => modelo && setResult({ co2: co2Data[modelo] })}
              disabled={!modelo}
              className={`w-full mt-4 py-3 rounded-xl border-none font-bold transition-all ${
                modelo
                  ? 'bg-primary text-white cursor-pointer shadow-[0_4px_14px_rgba(45,106,79,0.25)]'
                  : 'bg-accent text-muted-foreground cursor-default'
              }`}
            >
              Consultar emisiones
            </button>

            {result && (
              <div className="mt-5 border-t border-border pt-5">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-xs text-text-sub mb-0.5">{modelo}</p>
                    <p className="text-[28px] font-extrabold text-foreground tracking-tight">
                      {result.co2}{' '}
                      <span className="font-medium text-text-sub">
                        g CO₂/km
                      </span>
                    </p>
                  </div>
                  <div
                    className="w-[52px] h-[52px] rounded-[14px] flex items-center justify-center"
                    style={{
                      background: getColor(result.co2) + '18',
                    }}
                  >
                    <span className="text-2xl font-extrabold">
                      {result.co2 < 100 ? '🟢' : result.co2 < 140 ? '🟡' : '🔴'}
                    </span>
                  </div>
                </div>
                <div
                  className="px-3.5 py-2.5 rounded-[10px] border"
                  style={{
                    background: getColor(result.co2) + '12',
                    borderColor: getColor(result.co2) + '30',
                  }}
                >
                  <p
                    className="font-bold"
                    style={{ color: getColor(result.co2) }}
                  >
                    Categoría: {getLabel(result.co2)}
                  </p>
                  <p className="text-xs text-text-sub mt-0.5">
                    {result.co2 < 100
                      ? 'Por debajo del promedio nacional. ¡Excelente elección!'
                      : result.co2 < 140
                      ? 'Cerca del promedio nacional.'
                      : 'Por encima del promedio. Considera alternativas más limpias.'}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-5">
            <div className="bg-card rounded-2xl p-6 border border-border">
              <h3 className="text-[15px] font-bold text-foreground mb-4">
                Comparativa de referencia
              </h3>
              {[
                ...(result
                  ? [
                      {
                        label: modelo,
                        value: result.co2,
                        color: getColor(result.co2),
                      },
                    ]
                  : []),
                ...compare,
              ].map((d) => (
                <div key={d.label} className="mb-3.5">
                  <div className="flex justify-between mb-1.5">
                    <span
                      className={`text-foreground ${
                        result && d.label === modelo ? 'font-bold' : ''
                      }`}
                    >
                      {d.label}
                    </span>
                    <span className="font-bold" style={{ color: d.color }}>
                      {d.value} g/km
                    </span>
                  </div>
                  <div className="h-2.5 bg-accent rounded-[5px] overflow-hidden">
                    <div
                      className="h-full rounded-[5px] transition-all duration-700 ease-out"
                      style={{
                        width: `${Math.min(d.value / 1.8, 100)}%`,
                        background: d.color,
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-card rounded-2xl p-6 border border-border">
              <h3 className="text-[15px] font-bold text-foreground mb-4">
                🏆 Top 5 vehículos más limpios
              </h3>
              <div className="flex flex-col gap-2.5">
                {topModels.map(([name, val], i) => (
                  <div
                    key={name}
                    className="flex items-center gap-3 px-3.5 py-2.5 bg-background rounded-[10px]"
                  >
                    <span
                      className={`font-extrabold min-w-[18px] ${
                        i === 0 ? 'text-[#F4A261]' : 'text-muted-foreground'
                      }`}
                    >
                      #{i + 1}
                    </span>
                    <span className="flex-1 font-medium text-foreground">
                      {name}
                    </span>
                    <span
                      className="font-bold"
                      style={{ color: getColor(val) }}
                    >
                      {val} g/km
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
