import { Leaf } from 'lucide-react';
import { auth as t, common as tc } from '@/locales';
import { useAuthForm } from '../../features/auth/useAuthForm';
import { LoginForm } from '../../features/auth/components/LoginForm';
import { RegisterForm } from '../../features/auth/components/RegisterForm';

interface AuthScreenProps {
  setScreen: (screen: string) => void;
}

export function AuthScreen({ setScreen }: AuthScreenProps) {
  const {
    mode, step, errors,
    loginData, registerData,
    switchMode, updateLoginField, updateRegisterField,
    handleLogin, handleContinue, handleBack,
  } = useAuthForm(() => setScreen('home'));

  return (
    <div className="flex-1 overflow-y-auto bg-background flex items-center justify-center min-h-[600px] p-10">
      <div className="grid grid-cols-2 gap-0 max-w-[900px] w-full bg-card rounded-[20px] overflow-hidden shadow-[0_8px_48px_rgba(45,106,79,0.12)] border border-border">

        <div
          className="px-11 py-13 flex flex-col justify-between"
          style={{ background: 'linear-gradient(145deg, #2D6A4F 0%, #1B4332 100%)' }}
        >
          <div>
            <div className="flex items-center gap-2.5 mb-12">
              <div className="w-9 h-9 rounded-[10px] bg-white/20 flex items-center justify-center">
                <Leaf size={18} className="text-white" />
              </div>
              <span className="text-white font-extrabold">{tc.app.name}</span>
            </div>
            <h2 className="text-white text-[28px] font-extrabold leading-snug mb-4 tracking-tight">
              {t.sidebar.tagline}
            </h2>
            <p className="text-white/65 leading-relaxed">{t.sidebar.description}</p>
          </div>
          <div className="flex flex-col gap-3">
            {t.sidebar.stats.map((stat) => (
              <div key={stat} className="flex items-center gap-2.5">
                <Leaf size={14} className="text-[#95D5B2]" />
                <span className="text-white/80">{stat}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="px-11 py-13 flex flex-col justify-center">
          <div className="flex bg-background rounded-[10px] p-1 mb-7">
            {(['login', 'register'] as const).map((m) => (
              <button
                key={m}
                onClick={() => switchMode(m)}
                className={`flex-1 py-2 rounded-lg border-none cursor-pointer transition-all ${
                  mode === m
                    ? 'bg-card text-primary font-bold shadow-[0_1px_4px_rgba(0,0,0,0.08)]'
                    : 'bg-transparent text-text-sub font-medium'
                }`}
              >
                {m === 'login' ? t.tabs.login : t.tabs.register}
              </button>
            ))}
          </div>

          {mode === 'login' ? (
            <LoginForm
              data={loginData}
              errors={errors}
              onChangeField={updateLoginField}
              onSubmit={handleLogin}
            />
          ) : (
            <RegisterForm
              step={step}
              data={registerData}
              errors={errors}
              onChangeField={updateRegisterField}
              onContinue={handleContinue}
              onBack={handleBack}
            />
          )}
        </div>

      </div>
    </div>
  );
}
