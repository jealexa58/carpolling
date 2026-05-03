import { useState } from 'react';
import { WebInput } from '../shared/WebInput';

export function VehicleScreen() {
  const [placa, setPlaca] = useState('');
  const [marca, setMarca] = useState('');
  const [modelo, setModelo] = useState('');
  const [soat, setSoat] = useState(false);
  const [saved, setSaved] = useState(false);

  if (saved) {
    return (
      <div className="flex-1 bg-background flex items-center justify-center p-12">
        <div className="bg-card rounded-[20px] px-14 py-12 max-w-[500px] w-full text-center border border-border shadow-[0_4px_32px_rgba(45,106,79,0.10)]">
          <div className="w-[72px] h-[72px] rounded-full bg-accent flex items-center justify-center text-4xl mx-auto mb-5">
            ✅
          </div>
          <h2 className="text-[22px] font-extrabold text-foreground mb-2">
            ¡Vehículo registrado!
          </h2>
          <p className="text-text-sub leading-relaxed mb-7">
            Tu vehículo fue verificado exitosamente. Ya puedes ofrecer viajes
            compartidos.
          </p>
          <div className="bg-background rounded-xl px-5 py-4 text-left mb-6">
            {[
              ['Placa', placa.toUpperCase()],
              ['Marca', marca],
              ['Modelo', modelo],
              ['SOAT', '✓ Verificado'],
            ].map(([k, v]) => (
              <div
                key={k}
                className="flex justify-between py-2 border-b border-border"
              >
                <span className="text-text-sub">{k}</span>
                <span
                  className={`font-semibold ${
                    k === 'SOAT' ? 'text-primary' : 'text-foreground'
                  }`}
                >
                  {v}
                </span>
              </div>
            ))}
          </div>
          <button
            onClick={() => setSaved(false)}
            className="px-7 py-3 rounded-xl border-[1.5px] border-primary bg-transparent text-primary font-semibold cursor-pointer"
          >
            Editar vehículo
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto bg-background">
      <div className="max-w-[1100px] mx-auto px-12 py-9">
        <h1 className="text-2xl font-extrabold text-foreground mb-1.5">
          Inscribir Vehículo
        </h1>
        <p className="text-text-sub mb-9">
          Registra tu vehículo para comenzar a ofrecer viajes compartidos
        </p>

        <div className="grid grid-cols-[560px_1fr] gap-7">
          <div>
            <div className="bg-card rounded-2xl p-7 border border-border mb-5">
              <h3 className="text-[15px] font-bold text-foreground mb-5">
                Datos del vehículo
              </h3>
              <div className="grid grid-cols-2 gap-3.5 mb-3.5">
                <WebInput
                  label="Placa"
                  value={placa}
                  onChange={setPlaca}
                  placeholder="ABC 123"
                />
                <WebInput
                  label="Marca"
                  value={marca}
                  onChange={setMarca}
                  placeholder="Toyota"
                />
              </div>
              <WebInput
                label="Modelo y año"
                value={modelo}
                onChange={setModelo}
                placeholder="Corolla 2023"
              />
            </div>

            <div className="bg-card rounded-2xl p-7 border border-border">
              <h3 className="text-[15px] font-bold text-foreground mb-4">
                SOAT Digital
              </h3>
              <div
                onClick={() => setSoat(!soat)}
                className={`p-5 rounded-xl border-2 border-dashed flex items-center gap-4 cursor-pointer transition-all ${
                  soat
                    ? 'border-primary bg-accent'
                    : 'border-mint-dark bg-background'
                }`}
              >
                <div
                  className={`w-[52px] h-16 rounded-[10px] flex items-center justify-center text-[26px] shrink-0 relative ${
                    soat ? 'bg-primary/15' : 'bg-accent'
                  }`}
                >
                  {soat ? '📄' : '📷'}
                  {soat && (
                    <div className="absolute -bottom-1 -right-1 w-[18px] h-[18px] rounded-full bg-primary border-2 border-white flex items-center justify-center text-[9px] text-white">
                      ✓
                    </div>
                  )}
                </div>
                <div>
                  <p
                    className={`font-semibold ${
                      soat ? 'text-primary' : 'text-text-sub'
                    }`}
                  >
                    {soat ? 'SOAT_2024.pdf · Verificado' : 'Subir SOAT Digital'}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {soat ? '248 KB' : 'PDF, JPG o PNG · Haz clic para cargar'}
                  </p>
                </div>
              </div>
              <div
                className="mt-3.5 rounded-[10px] px-4 py-3 flex gap-2.5"
                style={{
                  background: '#0077B6' + '0e',
                  border: '1px solid #0077B6' + '22',
                }}
              >
                <span>🔒</span>
                <p className="text-xs text-[#0077B6] leading-relaxed">
                  Tu información es encriptada. Cumplimos con la Ley 1581 de
                  habeas data.
                </p>
              </div>
            </div>

            <button
              onClick={() =>
                placa && marca && modelo && soat && setSaved(true)
              }
              disabled={!(placa && marca && modelo && soat)}
              className={`w-full mt-5 py-4 rounded-xl border-none font-bold transition-all ${
                placa && marca && modelo && soat
                  ? 'bg-primary text-white cursor-pointer shadow-[0_4px_16px_rgba(45,106,79,0.27)]'
                  : 'bg-accent text-muted-foreground cursor-default'
              }`}
            >
              Registrar vehículo
            </button>
          </div>

          <div className="flex flex-col gap-4">
            <div className="bg-card rounded-2xl p-6 border border-border">
              <h3 className="font-bold text-foreground mb-4">
                ¿Cómo funciona?
              </h3>
              {[
                {
                  num: '01',
                  title: 'Registra tu vehículo',
                  desc: 'Completa los datos y carga tu SOAT vigente para validación.',
                },
                {
                  num: '02',
                  title: 'Ofrece viajes',
                  desc: 'Publica rutas con horario, precio y asientos disponibles.',
                },
                {
                  num: '03',
                  title: 'Conecta y viaja',
                  desc: 'Los pasajeros te contactan por WhatsApp y coordinan el viaje.',
                },
              ].map((s) => (
                <div key={s.num} className="flex gap-3.5 mb-4">
                  <div className="w-8 h-8 rounded-[10px] bg-accent flex items-center justify-center text-[11px] font-extrabold text-primary shrink-0">
                    {s.num}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-0.5">
                      {s.title}
                    </p>
                    <p className="text-xs text-text-sub leading-snug">
                      {s.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div
              className="rounded-2xl p-6"
              style={{
                background: 'linear-gradient(135deg, #2D6A4F, #1B4332)',
              }}
            >
              <p className="text-[#95D5B2] text-xs mb-1">
                Conductores verificados ganan en promedio
              </p>
              <p className="text-white text-[28px] font-extrabold mb-1">
                $320.000
              </p>
              <p className="text-white/65">
                al mes compartiendo su ruta diaria 🚀
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
