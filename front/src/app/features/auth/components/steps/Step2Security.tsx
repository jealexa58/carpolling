import { auth as t } from '@/locales';
import { WebInput } from '../../../../components/shared/WebInput';
import { FormErrors } from '../../auth.types';

interface Step2SecurityProps {
  password: string;
  confirmPassword: string;
  errors: FormErrors;
  onChangePassword: (value: string) => void;
  onChangeConfirmPassword: (value: string) => void;
}

export function Step2Security({
  password, confirmPassword, errors,
  onChangePassword, onChangeConfirmPassword,
}: Step2SecurityProps) {
  return (
    <>
      <WebInput
        label={t.register.step2.passwordLabel}
        value={password}
        onChange={onChangePassword}
        type="password"
        placeholder={t.register.step2.passwordPlaceholder}
        error={errors.password}
      />
      <WebInput
        label={t.register.step2.confirmLabel}
        value={confirmPassword}
        onChange={onChangeConfirmPassword}
        type="password"
        placeholder={t.register.step2.confirmPlaceholder}
        error={errors.confirmPassword}
      />
    </>
  );
}
