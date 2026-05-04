export function getCO2Color(co2: number): string {
  if (co2 < 100) return '#2D6A4F';
  if (co2 < 140) return '#F4A261';
  return '#E63946';
}

export function getCO2Label(co2: number): string {
  if (co2 < 100) return 'Baja';
  if (co2 < 140) return 'Moderada';
  return 'Alta';
}
