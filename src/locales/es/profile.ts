export const profile = {
  header: {
    name: 'Camila Torres',
    email: 'camila@email.com',
    memberSince: 'Miembro desde Ene 2024',
  },
  stats: {
    trips: 'Viajes',
    co2: 'CO₂ evitado',
    rating: 'Rating',
  },
  menu: {
    vehicle: { label: 'Mi vehículo', desc: 'Toyota Corolla · ABC 123' },
    emissions: { label: 'Mis emisiones', desc: 'Ver historial de CO₂' },
    payment: { label: 'Métodos de pago', desc: 'Nequi, PSE, Efecty' },
    notifications: { label: 'Notificaciones', desc: 'Gestionar alertas' },
    security: { label: 'Seguridad', desc: 'Contraseña y verificación' },
    help: { label: 'Ayuda y soporte', desc: 'Centro de ayuda, chat' },
  },
} as const;
