import { Bot, Car, Globe, Leaf, Star, Users, Zap } from 'lucide-react';
import { NewsItem, StatItem } from './home.types';

export const NEWS: NewsItem[] = [
  { id: 1, Icon: Car,  tag: 'Movilidad',   title: 'Bogotá reduce 12% emisiones con carpooling corporativo',  sub: 'Ministerio de Transporte · hace 2h', color: '#2D6A4F' },
  { id: 2, Icon: Leaf, tag: 'Ambiente',    title: 'Nuevas zonas libres de vehículos en Bogotá para 2026',    sub: 'El Tiempo · hace 5h',                color: '#52B788' },
  { id: 3, Icon: Bot,  tag: 'Tecnología',  title: 'IA optimiza rutas compartidas y reduce tiempos 18%',      sub: 'TechCrunch · ayer',                  color: '#0077B6' },
  { id: 4, Icon: Zap,  tag: 'Vehículos',   title: 'Subsidios para vehículos eléctricos en Colombia 2026',    sub: 'Semana · ayer',                      color: '#F4A261' },
];

export const STATS: StatItem[] = [
  { value: '3.2M',    label: 'kg CO₂ evitados',     Icon: Globe },
  { value: '18.400',  label: 'viajes compartidos',   Icon: Car   },
  { value: '4.200',   label: 'conductores activos',  Icon: Users },
  { value: '92%',     label: 'satisfacción',         Icon: Star  },
];

export const FREQUENT_DESTINATIONS = ['Centro Salitre', 'Zona Rosa', 'Aeropuerto El Dorado'];
