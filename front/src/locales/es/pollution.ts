export const pollution = {
  title: 'Consulta de Emisiones',
  subtitle: 'Conoce el índice de CO₂ de cualquier vehículo y compáralo con estándares nacionales e internacionales',
  selector: {
    title: 'Buscar vehículo',
    brandLabel: 'Marca',
    brandPlaceholder: 'Selecciona marca',
    modelLabel: 'Modelo y año',
    modelPlaceholder: 'Selecciona modelo',
    consultButton: 'Consultar emisiones',
  },
  result: {
    co2Unit: 'g CO₂/km',
    categoryLabel: 'Categoría:',
    categoryLow: 'Baja',
    categoryMid: 'Moderada',
    categoryHigh: 'Alta',
    messageLow: 'Por debajo del promedio nacional. ¡Excelente elección!',
    messageMid: 'Cerca del promedio nacional.',
    messageHigh: 'Por encima del promedio. Considera alternativas más limpias.',
  },
  comparison: {
    title: 'Comparativa de referencia',
    unit: 'g/km',
  },
  topModels: {
    title: 'Top 5 vehículos más limpios',
  },
} as const;
