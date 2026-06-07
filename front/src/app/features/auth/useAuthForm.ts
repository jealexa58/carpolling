import { useState } from 'react';
import { AuthMode, FormErrors, LoginFormData, RegisterFormData } from './auth.types';
import { validateLogin, validateStep1, validateStep2, validateStep3 } from './auth.validation';

const INITIAL_LOGIN: LoginFormData = { email: '', password: '' };
const INITIAL_REGISTER: RegisterFormData = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  kycVerified: false,
};

export function useAuthForm(onSuccess: () => void) {
  const [mode, setMode] = useState<AuthMode>('login');
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<FormErrors>({});
  const [loginData, setLoginData] = useState<LoginFormData>(INITIAL_LOGIN);
  const [registerData, setRegisterData] = useState<RegisterFormData>(INITIAL_REGISTER);

  function clearFieldError(field: string) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function updateLoginField(field: keyof LoginFormData, value: string) {
    setLoginData((prev) => ({ ...prev, [field]: value }));
    clearFieldError(field);
  }

  function updateRegisterField(field: keyof RegisterFormData, value: string | boolean) {
    setRegisterData((prev) => ({ ...prev, [field]: value }));
    clearFieldError(field as string);
  }

  function switchMode(newMode: AuthMode) {
    setMode(newMode);
    setStep(1);
    setErrors({});
  }

  function handleLogin() {
    const errs = validateLogin(loginData);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    onSuccess();
  }

  function handleContinue() {
    const validators: Record<number, () => FormErrors> = {
      1: () => validateStep1(registerData),
      2: () => validateStep2(registerData),
      3: () => validateStep3(registerData.kycVerified),
    };

    const errs = validators[step]();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});

    if (step === 3) { onSuccess(); return; }
    setStep((s) => s + 1);
  }

  function handleBack() {
    setStep((s) => s - 1);
    setErrors({});
  }

  return {
    mode,
    step,
    errors,
    loginData,
    registerData,
    switchMode,
    updateLoginField,
    updateRegisterField,
    handleLogin,
    handleContinue,
    handleBack,
  };
}
