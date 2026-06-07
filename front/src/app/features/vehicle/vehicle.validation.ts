import { vehicle as t } from '@/locales';
import { VehicleFormData } from './vehicle.types';

const PLACA_REGEX = /^[A-Za-z]{3}\s?\d{3}$/;

export function validatePlaca(placa: string): string | undefined {
  if (!placa.trim()) return t.validation.placaRequired;
  if (!PLACA_REGEX.test(placa.trim())) return t.validation.placaFormat;
}

export function isVehicleFormComplete(data: VehicleFormData): boolean {
  return !!(data.placa && data.marca && data.modelo && data.soatUploaded);
}
