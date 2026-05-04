import { CompareItem } from './pollution.types';

export const BRANDS = ['Toyota', 'Chevrolet', 'Renault', 'Mazda', 'Kia'];

export const MODELS_BY_BRAND: Record<string, string[]> = {
  Toyota: ['Corolla 2023', 'RAV4 2023', 'Prius 2024'],
  Chevrolet: ['Spark 2023', 'Tracker 2023'],
  Renault: ['Sandero 2023', 'Duster 2023'],
  Mazda: ['CX-5 2023', 'Mazda3 2023'],
  Kia: ['Picanto 2023', 'Sportage 2023'],
};

export const CO2_DATA: Record<string, number> = {
  'Corolla 2023': 102,
  'RAV4 2023': 148,
  'Prius 2024': 60,
  'Spark 2023': 88,
  'Tracker 2023': 132,
  'Sandero 2023': 94,
  'Duster 2023': 155,
  'CX-5 2023': 142,
  'Mazda3 2023': 108,
  'Picanto 2023': 86,
  'Sportage 2023': 138,
};

export const REFERENCE_COMPARISONS: CompareItem[] = [
  { label: 'Promedio Colombia', value: 134, color: '#F4A261' },
  { label: 'Referencia Unión Europea', value: 95, color: '#0077B6' },
  { label: 'Meta 2030 Colombia', value: 80, color: '#2D6A4F' },
];
