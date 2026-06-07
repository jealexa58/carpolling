import { useState } from 'react';
import { EmissionResult } from './pollution.types';
import { MODELS_BY_BRAND, CO2_DATA } from './pollution.data';

export function usePollutionForm() {
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [result, setResult] = useState<EmissionResult | null>(null);

  const availableModels = brand ? MODELS_BY_BRAND[brand] ?? [] : [];
  const topModels = Object.entries(CO2_DATA).sort((a, b) => a[1] - b[1]).slice(0, 5);

  function selectBrand(value: string) {
    setBrand(value);
    setModel('');
    setResult(null);
  }

  function selectModel(value: string) {
    setModel(value);
    setResult(null);
  }

  function consult() {
    if (model) setResult({ co2: CO2_DATA[model], model });
  }

  return { brand, model, result, availableModels, topModels, selectBrand, selectModel, consult };
}
