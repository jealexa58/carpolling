export const auth = {
  tabs: {
    login: 'Iniciar sesión',
    register: 'Registrarse',
  },
  sidebar: {
    tagline: 'Movilidad sostenible compartida',
    description: 'Únete a miles de personas que comparten viajes, reducen emisiones y ahorran dinero en Bogotá.',
    stats: [
      '3.2M kg CO₂ evitados',
      '18.400 viajes compartidos',
      '4.200 conductores activos',
    ],
  },
  login: {
    title: 'Bienvenido de vuelta',
    emailLabel: 'Correo electrónico',
    emailPlaceholder: 'tu@correo.com',
    passwordLabel: 'Contraseña',
    passwordPlaceholder: '••••••••',
    submitButton: 'Ingresar',
    forgotPassword: '¿Olvidaste tu contraseña?',
    recoverLink: 'Recuperar',
  },
  register: {
    steps: ['Datos', 'Seguridad', 'Verificación'],
    step1: {
      nameLabel: 'Nombre completo',
      namePlaceholder: 'María García',
      emailLabel: 'Correo',
      emailPlaceholder: 'tu@correo.com',
    },
    step2: {
      passwordLabel: 'Contraseña',
      passwordPlaceholder: 'Mínimo 8 caracteres',
      confirmLabel: 'Confirmar contraseña',
      confirmPlaceholder: 'Repite tu contraseña',
    },
    step3: {
      uploadPrompt: 'Capturar documento de identidad',
      uploadDone: 'Documento verificado',
    },
    continueButton: 'Continuar',
    backButton: 'Atrás',
    submitButton: 'Crear cuenta',
  },
  validation: {
    nameRequired: 'El nombre es requerido',
    nameMinLength: 'Mínimo 3 caracteres',
    emailRequired: 'El correo es requerido',
    emailInvalid: 'Correo no válido',
    passwordRequired: 'La contraseña es requerida',
    passwordMinLength: 'Mínimo 8 caracteres',
    passwordComplexity: 'Debe incluir letras y números',
    confirmRequired: 'Confirma tu contraseña',
    confirmMismatch: 'Las contraseñas no coinciden',
    kycRequired: 'Debes verificar tu documento para continuar',
  },
} as const;
