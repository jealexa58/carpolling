import { auth as t } from '@/locales';
import { WebInput } from '../../../../components/shared/WebInput';
import { FormErrors } from '../../auth.types';

interface Step1DataProps {
  name: string;
  email: string;
  errors: FormErrors;
  onChangeName: (value: string) => void;
  onChangeEmail: (value: string) => void;
}

export function Step1Data({ name, email, errors, onChangeName, onChangeEmail }: Step1DataProps) {
  return (
    <>
      <WebInput
        label={t.register.step1.nameLabel}
        value={name}
        onChange={onChangeName}
        placeholder={t.register.step1.namePlaceholder}
        error={errors.name}
      />
      <WebInput
        label={t.register.step1.emailLabel}
        value={email}
        onChange={onChangeEmail}
        type="email"
        placeholder={t.register.step1.emailPlaceholder}
        error={errors.email}
      />
    </>
  );
}
