import { auth as t } from '@/locales';
import { FormErrors, LoginFormData, RegisterFormData } from './auth.types';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLogin(data: LoginFormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.email.trim()) errors.email = t.validation.emailRequired;
  else if (!EMAIL_REGEX.test(data.email)) errors.email = t.validation.emailInvalid;
  if (!data.password) errors.password = t.validation.passwordRequired;
  return errors;
}

export function validateStep1(data: Pick<RegisterFormData, 'name' | 'email'>): FormErrors {
  const errors: FormErrors = {};
  if (!data.name.trim()) errors.name = t.validation.nameRequired;
  else if (data.name.trim().length < 3) errors.name = t.validation.nameMinLength;
  if (!data.email.trim()) errors.email = t.validation.emailRequired;
  else if (!EMAIL_REGEX.test(data.email)) errors.email = t.validation.emailInvalid;
  return errors;
}

export function validateStep2(data: Pick<RegisterFormData, 'password' | 'confirmPassword'>): FormErrors {
  const errors: FormErrors = {};
  if (!data.password) errors.password = t.validation.passwordRequired;
  else if (data.password.length < 8) errors.password = t.validation.passwordMinLength;
  else if (!/[a-zA-Z]/.test(data.password) || !/[0-9]/.test(data.password))
    errors.password = t.validation.passwordComplexity;
  if (!data.confirmPassword) errors.confirmPassword = t.validation.confirmRequired;
  else if (data.confirmPassword !== data.password) errors.confirmPassword = t.validation.confirmMismatch;
  return errors;
}

export function validateStep3(kycVerified: boolean): FormErrors {
  if (!kycVerified) return { kyc: t.validation.kycRequired };
  return {};
}
