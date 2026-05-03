import { useState } from 'react';
import { WebInput } from '../shared/WebInput';

interface AuthScreenProps {
  setScreen: (screen: string) => void;
}

export function AuthScreen({ setScreen }: AuthScreenProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [name, setName] = useState('');
  const [kyc, setKyc] = useState(false);

  return (
    <div className="flex-1 overflow-y-auto bg-background flex items-center justify-center min-h-[600px] p-10">
      <div className="grid grid-cols-2 gap-0 max-w-[900px] w-full bg-card rounded-[20px] overflow-hidden shadow-[0_8px_48px_rgba(45,106,79,0.12)] border border-border">
        <div
          className="px-11 py-13 flex flex-col justify-between"
          style={{
            background: 'linear-gradient(145deg, #2D6A4F 0%, #1B4332 100%)',
          }}
        >
          <div>
            <div className="flex items-center gap-2.5 mb-12">
              <div className="w-9 h-9 rounded-[10px] bg-white/20 flex items-center justify-center">
                🌿
              </div>
              <span className="text-white font-extrabold">Carpolling</span>
            </div>
            <h2 className="text-white text-[28px] font-extrabold leading-snug mb-4 tracking-tight">
              Movilidad sostenible compartida
            </h2>
            <p className="text-white/65 leading-relaxed">
              Únete a miles de personas que comparten viajes, reducen emisiones
              y ahorran dinero en Bogotá.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            {[
              ['🌍', '3.2M kg CO₂ evitados'],
              ['🚗', '18.400 viajes compartidos'],
              ['👥', '4.200 conductores activos'],
            ].map(([icon, txt]) => (
              <div key={txt} className="flex items-center gap-2.5">
                <span>{icon}</span>
                <span className="text-white/80">{txt}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="px-11 py-13 flex flex-col justify-center">
          <div className="flex bg-background rounded-[10px] p-1 mb-7">
            {(['login', 'register'] as const).map((m) => (
              <button
                key={m}
                onClick={() => {
                  setMode(m);
                  setStep(1);
                }}
                className={`flex-1 py-2 rounded-lg border-none cursor-pointer transition-all ${
                  mode === m
                    ? 'bg-card text-primary font-bold shadow-[0_1px_4px_rgba(0,0,0,0.08)]'
                    : 'bg-transparent text-text-sub font-medium'
                }`}
              >
                {m === 'login' ? 'Iniciar sesión' : 'Registrarse'}
              </button>
            ))}
          </div>

          {mode === 'login' ? (
            <div className="flex flex-col gap-3.5">
              <h3 className="text-xl font-bold text-foreground mb-1">
                Bienvenido de vuelta
              </h3>
              <WebInput
                label="Correo electrónico"
                value={email}
                onChange={setEmail}
                type="email"
                placeholder="tu@correo.com"
              />
              <WebInput
                label="Contraseña"
                value={pass}
                onChange={setPass}
                type="password"
                placeholder="••••••••"
              />
              <button
                onClick={() => setScreen('home')}
                className="px-4 py-3 rounded-xl border-none bg-primary text-white font-bold cursor-pointer mt-1"
                style={{
                  boxShadow: '0 4px 16px rgba(45,106,79,0.27)',
                }}
              >
                Ingresar
              </button>
              <p className="text-center text-xs text-text-sub">
                ¿Olvidaste tu contraseña?{' '}
                <span className="text-blue font-semibold cursor-pointer">
                  Recuperar
                </span>
              </p>
            </div>
          ) : (
            <div>
              <div className="flex items-center gap-1.5 mb-6">
                {['Datos', 'Seguridad', 'Verificación'].map((lbl, i) => (
                  <>
                    <div key={lbl} className="flex items-center gap-1.5">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                          i + 1 <= step
                            ? 'bg-primary text-white'
                            : 'bg-mint text-muted-foreground'
                        }`}
                      >
                        {i + 1 < step ? '✓' : i + 1}
                      </div>
                      <span
                        className={`text-[11px] ${
                          i + 1 <= step
                            ? 'text-primary font-semibold'
                            : 'text-muted-foreground'
                        }`}
                      >
                        {lbl}
                      </span>
                    </div>
                    {i < 2 && (
                      <div
                        className={`flex-1 h-px ${
                          i + 1 < step ? 'bg-primary' : 'bg-border'
                        }`}
                      ></div>
                    )}
                  </>
                ))}
              </div>

              <div className="flex flex-col gap-3">
                {step === 1 && (
                  <>
                    <WebInput
                      label="Nombre completo"
                      value={name}
                      onChange={setName}
                      placeholder="María García"
                    />
                    <WebInput
                      label="Correo"
                      value={email}
                      onChange={setEmail}
                      type="email"
                      placeholder="tu@correo.com"
                    />
                  </>
                )}
                {step === 2 && (
                  <>
                    <WebInput
                      label="Contraseña"
                      value={pass}
                      onChange={setPass}
                      type="password"
                      placeholder="Mínimo 8 caracteres"
                    />
                    <WebInput
                      label="Confirmar"
                      value={''}
                      onChange={() => {}}
                      type="password"
                      placeholder="Repite tu contraseña"
                    />
                  </>
                )}
                {step === 3 && (
                  <div
                    onClick={() => setKyc(!kyc)}
                    className={`h-[120px] rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-2 cursor-pointer transition-all ${
                      kyc
                        ? 'border-primary bg-accent'
                        : 'border-mint-dark bg-background'
                    }`}
                  >
                    <span className="text-[28px]">{kyc ? '✅' : '📷'}</span>
                    <p
                      className={`font-semibold ${
                        kyc ? 'text-primary' : 'text-text-sub'
                      }`}
                    >
                      {kyc
                        ? 'Documento verificado'
                        : 'Capturar documento de identidad'}
                    </p>
                  </div>
                )}
              </div>
              <div className="flex gap-2.5 mt-5">
                {step > 1 && (
                  <button
                    onClick={() => setStep((s) => s - 1)}
                    className="flex-1 py-3 rounded-xl border-[1.5px] border-primary bg-transparent text-primary font-semibold cursor-pointer"
                  >
                    Atrás
                  </button>
                )}
                <button
                  onClick={() =>
                    step < 3 ? setStep((s) => s + 1) : setScreen('home')
                  }
                  className="flex-[2] py-3 rounded-xl border-none bg-primary text-white font-bold cursor-pointer"
                  style={{
                    boxShadow: '0 4px 14px rgba(45,106,79,0.27)',
                  }}
                >
                  {step < 3 ? 'Continuar' : 'Crear cuenta'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
