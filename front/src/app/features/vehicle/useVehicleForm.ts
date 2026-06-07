import { useState } from 'react';
import { VehicleFormData } from './vehicle.types';
import { isVehicleFormComplete } from './vehicle.validation';

const INITIAL: VehicleFormData = { placa: '', marca: '', modelo: '', soatUploaded: false };

export function useVehicleForm() {
  const [formData, setFormData] = useState<VehicleFormData>(INITIAL);
  const [saved, setSaved] = useState(false);

  function updateField(field: keyof VehicleFormData, value: string | boolean) {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }

  function handleSave() {
    if (isVehicleFormComplete(formData)) setSaved(true);
  }

  return {
    formData,
    saved,
    isComplete: isVehicleFormComplete(formData),
    updateField,
    handleSave,
    resetSaved: () => setSaved(false),
  };
}
