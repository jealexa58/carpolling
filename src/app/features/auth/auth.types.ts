export type AuthMode = 'login' | 'register';

export interface LoginFormData {
  email: string;
  password: string;
}

export interface RegisterFormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  kycVerified: boolean;
}

export type FormErrors = Partial<Record<string, string>>;
