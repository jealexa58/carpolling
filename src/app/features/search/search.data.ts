import { Ride } from './search.types';

export const MOCK_RIDES: Ride[] = [
  { id: 1, driver: 'Juan Martínez', rating: 4.9, reviews: 87, car: 'Toyota Corolla 2023', time: '07:30 AM', seats: 2, co2: 102, price: '$8.000', verified: true, avatar: '👨‍💼', route: 'Chapinero → Salitre', tags: ['Música suave', 'Sin mascotas'] },
  { id: 2, driver: 'Ana Ramírez', rating: 5.0, reviews: 134, car: 'Renault Sandero 2023', time: '07:45 AM', seats: 3, co2: 94, price: '$7.500', verified: true, avatar: '👩‍💻', route: 'Usaquén → Salitre', tags: ['Silencio preferido', 'A/C'] },
  { id: 3, driver: 'Carlos Vega', rating: 4.7, reviews: 52, car: 'Kia Picanto 2023', time: '08:00 AM', seats: 1, co2: 86, price: '$6.000', verified: false, avatar: '🧑‍🎤', route: 'Chapinero → Salitre', tags: ['Conversación'] },
  { id: 4, driver: 'Lucía Herrera', rating: 4.8, reviews: 71, car: 'Mazda3 2023', time: '08:15 AM', seats: 2, co2: 108, price: '$8.500', verified: true, avatar: '👩‍🏫', route: 'Teusaquillo → Salitre', tags: ['Música suave', 'A/C'] },
];

export const SEARCH_FILTERS = ['todos', 'más baratos', 'menos CO₂', 'mejor rating', 'más asientos'];
