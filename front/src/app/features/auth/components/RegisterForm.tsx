import { auth as t } from '@/locales';
import { FormErrors, RegisterFormData } from '../auth.types';
import { StepIndicator } from './StepIndicator';
import { Step1Data } from './steps/Step1Data';
import { Step2Security } from './steps/Step2Security';
import { Step3Verification } from './steps/Step3Verification';

interface RegisterFormProps {
  step: number;
  data: RegisterFormData;
  errors: FormErrors;
  onChangeField: (field: keyof RegisterFormData, value: string | boolean) => void;
  onContinue: () => void;
  onBack: () => void;
}

export function RegisterForm({ step, data, errors, onChangeField, onContinue, onBack }: RegisterFormProps) {
  return (
    <div>
      <StepIndicator currentStep={step} steps={t.register.steps} />
      <div className="flex flex-col gap-3">
        {step === 1 && (
          <Step1Data
            name={data.name}
            email={data.email}
            errors={errors}
            onChangeName={(v) => onChangeField('name', v)}
            onChangeEmail={(v) => onChangeField('email', v)}
          />
        )}
        {step === 2 && (
          <Step2Security
            password={data.password}
            confirmPassword={data.confirmPassword}
            errors={errors}
            onChangePassword={(v) => onChangeField('password', v)}
            onChangeConfirmPassword={(v) => onChangeField('confirmPassword', v)}
          />
        )}
        {step === 3 && (
          <Step3Verification
            verified={data.kycVerified}
            error={errors.kyc}
            onToggle={() => onChangeField('kycVerified', !data.kycVerified)}
          />
        )}
      </div>
      <div className="flex gap-2.5 mt-5">
        {step > 1 && (
          <button
            onClick={onBack}
            className="flex-1 py-3 rounded-xl border-[1.5px] border-primary bg-transparent text-primary font-semibold cursor-pointer"
          >
            {t.register.backButton}
          </button>
        )}
        <button
          onClick={onContinue}
          className="flex-[2] py-3 rounded-xl border-none bg-primary text-white font-bold cursor-pointer"
          style={{ boxShadow: '0 4px 14px rgba(45,106,79,0.27)' }}
        >
          {step < 3 ? t.register.continueButton : t.register.submitButton}
        </button>
      </div>
    </div>
  );
}
