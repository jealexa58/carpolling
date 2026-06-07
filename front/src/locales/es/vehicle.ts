export const vehicle = {
  title: 'Inscribir Vehículo',
  subtitle: 'Registra tu vehículo para comenzar a ofrecer viajes compartidos',
  form: {
    title: 'Datos del vehículo',
    placaLabel: 'Placa',
    placaPlaceholder: 'ABC 123',
    marcaLabel: 'Marca',
    marcaPlaceholder: 'Toyota',
    modeloLabel: 'Modelo y año',
    modeloPlaceholder: 'Corolla 2023',
  },
  soat: {
    title: 'SOAT Digital',
    uploadPrompt: 'Subir SOAT Digital',
    uploadHint: 'PDF, JPG o PNG · Haz clic para cargar',
    uploadDone: 'SOAT_2024.pdf · Verificado',
    uploadSize: '248 KB',
    privacyNotice: 'Tu información es encriptada. Cumplimos con la Ley 1581 de habeas data.',
  },
  registerButton: 'Registrar vehículo',
  success: {
    title: '¡Vehículo registrado!',
    description: 'Tu vehículo fue verificado exitosamente. Ya puedes ofrecer viajes compartidos.',
    fields: {
      placa: 'Placa',
      marca: 'Marca',
      modelo: 'Modelo',
      soat: 'SOAT',
      soatValue: '✓ Verificado',
    },
    editButton: 'Editar vehículo',
  },
  howItWorks: {
    title: '¿Cómo funciona?',
    steps: [
      { num: '01', title: 'Registra tu vehículo', desc: 'Completa los datos y carga tu SOAT vigente para validación.' },
      { num: '02', title: 'Ofrece viajes', desc: 'Publica rutas con horario, precio y asientos disponibles.' },
      { num: '03', title: 'Conecta y viaja', desc: 'Los pasajeros te contactan por WhatsApp y coordinan el viaje.' },
    ],
    earningsLabel: 'Conductores verificados ganan en promedio',
    earningsAmount: '$320.000',
    earningsDesc: 'al mes compartiendo su ruta diaria 🚀',
  },
  validation: {
    placaRequired: 'La placa es requerida',
    placaFormat: 'Formato inválido (ej: ABC 123)',
  },
} as const;
