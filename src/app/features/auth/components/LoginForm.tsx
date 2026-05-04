import { auth as t } from '@/locales';
import { WebInput } from '../../../components/shared/WebInput';
import { FormErrors, LoginFormData } from '../auth.types';

interface LoginFormProps {
  data: LoginFormData;
  errors: FormErrors;
  onChangeField: (field: keyof LoginFormData, value: string) => void;
  onSubmit: () => void;
}

export function LoginForm({ data, errors, onChangeField, onSubmit }: LoginFormProps) {
  return (
    <div className="flex flex-col gap-3.5">
      <h3 className="text-xl font-bold text-foreground mb-1">{t.login.title}</h3>
      <WebInput
        label={t.login.emailLabel}
        value={data.email}
        onChange={(v) => onChangeField('email', v)}
        type="email"
        placeholder={t.login.emailPlaceholder}
        error={errors.email}
      />
      <WebInput
        label={t.login.passwordLabel}
        value={data.password}
        onChange={(v) => onChangeField('password', v)}
        type="password"
        placeholder={t.login.passwordPlaceholder}
        error={errors.password}
      />
      <button
        onClick={onSubmit}
        className="px-4 py-3 rounded-xl border-none bg-primary text-white font-bold cursor-pointer mt-1"
        style={{ boxShadow: '0 4px 16px rgba(45,106,79,0.27)' }}
      >
        {t.login.submitButton}
      </button>
      <p className="text-center text-xs text-text-sub">
        {t.login.forgotPassword}{' '}
        <span className="text-blue font-semibold cursor-pointer">{t.login.recoverLink}</span>
      </p>
    </div>
  );
}
