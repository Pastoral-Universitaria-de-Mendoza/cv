import { RubroId } from '../types/cv';

export const MENDOZA_LOCATIONS: string[] = [
  'Ciudad de Mendoza',
  'Godoy Cruz, Mendoza',
  'Guaymallén, Mendoza',
  'Las Heras, Mendoza',
  'Luján de Cuyo, Mendoza',
  'Maipú, Mendoza',
  'San Martín, Mendoza',
  'Rivadavia, Mendoza',
  'Junín, Mendoza',
  'Santa Rosa, Mendoza',
  'La Paz, Mendoza',
  'Lavalle, Mendoza',
  'Tunuyán, Mendoza',
  'Tupungato, Mendoza',
  'San Carlos, Mendoza',
  'San Rafael, Mendoza',
  'General Alvear, Mendoza',
  'Malargüe, Mendoza',
];

export interface RubroOption {
  id: RubroId;
  label: string;
  profileTitle: string;
}

export const RUBRO_OPTIONS: RubroOption[] = [
  { id: 'comercio', label: 'Atención al público / Comercio', profileTitle: 'atención al público y comercio' },
  { id: 'gastronomia', label: 'Gastronomía / Cocina', profileTitle: 'gastronomía y cocina' },
  { id: 'construccion', label: 'Albañilería / Construcción', profileTitle: 'albañilería y construcción' },
  { id: 'limpieza', label: 'Limpieza / Mantenimiento', profileTitle: 'limpieza y mantenimiento' },
  { id: 'reparto', label: 'Reparto / Logística', profileTitle: 'reparto y logística' },
  { id: 'rural', label: 'Cosecha / Trabajo Rural', profileTitle: 'cosecha y trabajo rural' },
  { id: 'cuidado', label: 'Cuidado de personas', profileTitle: 'cuidado de personas' },
  { id: 'otros', label: 'Otros', profileTitle: 'servicios generales' },
];

export const STRENGTH_OPTIONS: string[] = [
  'Puntual',
  'Responsable',
  'Trabajo en equipo',
  'Rápido aprendizaje',
  'Trato cordial',
  'Honesto/a',
  'Buena presencia',
  'Organizado/a',
  'Ordenado/a y prolijo/a',
  'Proactivo/a',
  'Comprometido/a',
  'Resistencia al trabajo físico',
  'Buena comunicación',
  'Paciencia con las personas',
  'Ganas de progresar',
];

export const DIGITAL_TOOLS_OPTIONS: string[] = [
  'WhatsApp Business',
  'Mercado Pago',
  'Excel básico',
  'Caja registradora',
  'Manejo de redes',
  'Celular y aplicaciones',
  'Word / Documentos',
  'Facturación electrónica',
  'Posnet / Terminal de cobro',
  'Google Maps / Apps de reparto',
];

export interface TaskChip {
  chip: string;
  formal: string;
}

export const TASK_TRANSLATIONS: Record<RubroId, TaskChip[]> = {
  comercio: [
    {
      chip: 'Cobraba en caja',
      formal: 'Manejo de caja, cobros en efectivo y medios de pago digitales.',
    },
    {
      chip: 'Atendía gente',
      formal: 'Atención al cliente y asesoramiento en mostrador.',
    },
    {
      chip: 'Ordenaba mercadería',
      formal: 'Reposición de mercadería, control de stock y orden del salón.',
    },
    {
      chip: 'Limpiaba el local',
      formal: 'Mantenimiento general, higiene y orden del espacio de trabajo.',
    },
    {
      chip: 'Tomaba pedidos por WhatsApp',
      formal: 'Gestión de pedidos, consultas y ventas por canales digitales.',
    },
    {
      chip: 'Atendía por teléfono',
      formal: 'Atención telefónica, registro de pedidos y resolución de consultas.',
    },
    {
      chip: 'Armaba vidrieras / exhibidores',
      formal: 'Armado de exhibidores y presentación de productos.',
    },
    {
      chip: 'Hacía inventario',
      formal: 'Control de inventario y registro de faltantes.',
    },
  ],
  gastronomia: [
    {
      chip: 'Ayudaba en la cocina',
      formal: 'Asistencia en cocina, preparación de ingredientes y mise en place.',
    },
    {
      chip: 'Lavaba platos',
      formal: 'Bacha, limpieza de utensilios y desinfección de áreas de cocina.',
    },
    {
      chip: 'Atendía mesas',
      formal: 'Atención de salón, toma de comandas y servicio al cliente.',
    },
    {
      chip: 'Preparaba comidas rápidas',
      formal: 'Elaboración de minutas, despacho ágil y control de calidad.',
    },
    {
      chip: 'Limpiaba la cocina',
      formal: 'Cumplimiento de normas de higiene, bromatología y orden.',
    },
    {
      chip: 'Armaba pizzas / empanadas',
      formal: 'Elaboración de productos de panadería y rotisería según receta.',
    },
    {
      chip: 'Atendía la barra',
      formal: 'Atención de barra, preparación de bebidas y cobro.',
    },
    {
      chip: 'Hacía delivery',
      formal: 'Preparación y despacho de pedidos para entrega a domicilio.',
    },
  ],
  construccion: [
    {
      chip: 'Ayudante de albañil',
      formal: 'Asistencia en obra, preparación de mezclas y traslado de materiales.',
    },
    {
      chip: 'Pintura y arreglos',
      formal: 'Trabajos de pintura, terminaciones y mantenimiento edilicio.',
    },
    {
      chip: 'Levantaba paredes / revoque',
      formal: 'Tareas de albañilería general, mampostería y revoques.',
    },
    {
      chip: 'Cuidaba herramientas',
      formal: 'Control, limpieza y resguardo de herramientas e insumos de obra.',
    },
    {
      chip: 'Plomería o electricidad básica',
      formal: 'Instalaciones y reparaciones básicas de mantenimiento.',
    },
    {
      chip: 'Armaba andamios / hormigón',
      formal: 'Armado de andamios, preparación de hormigón y colado.',
    },
    {
      chip: 'Colocaba pisos / cerámicos',
      formal: 'Colocación de pisos, revestimientos y cerámicos.',
    },
    {
      chip: 'Herrería o soldadura',
      formal: 'Tareas de herrería y soldadura básica.',
    },
  ],
  limpieza: [
    {
      chip: 'Limpieza de casas u oficinas',
      formal: 'Limpieza integral, desinfección y orden de ambientes.',
    },
    {
      chip: 'Mantenimiento de parques o patios',
      formal: 'Cuidado de espacios verdes, corte de césped y limpieza exterior.',
    },
    {
      chip: 'Lavado y planchado',
      formal: 'Cuidado de indumentaria, lavado y organización textil.',
    },
    {
      chip: 'Control de productos',
      formal: 'Uso responsable de insumos de limpieza y control de stock.',
    },
    {
      chip: 'Limpieza de vidrios',
      formal: 'Limpieza de vidrios y superficies en altura con seguridad.',
    },
    {
      chip: 'Limpieza de baños y sanitarios',
      formal: 'Higiene y desinfección de sanitarios según protocolo.',
    },
    {
      chip: 'Mantenimiento de piletas',
      formal: 'Mantenimiento y limpieza de piletas.',
    },
  ],
  reparto: [
    {
      chip: 'Entregaba pedidos',
      formal: 'Reparto y entrega puntual de pedidos a domicilio en tiempo y forma.',
    },
    {
      chip: 'Cargaba y descargaba',
      formal: 'Carga, descarga y acomodamiento seguro de mercadería.',
    },
    {
      chip: 'Cobraba entregas',
      formal: 'Cobranza en destino, rendición de valores y trato con clientes.',
    },
    {
      chip: 'Conozco las calles de Mendoza',
      formal: 'Amplio conocimiento de recorridos y zonas del Gran Mendoza.',
    },
    {
      chip: 'Reparto en moto',
      formal: 'Reparto en moto cumpliendo tiempos y normas de tránsito.',
    },
    {
      chip: 'Armaba pedidos / depósito',
      formal: 'Preparación de pedidos y orden de depósito.',
    },
    {
      chip: 'Manejaba camioneta / utilitario',
      formal: 'Conducción de vehículo utilitario para entregas.',
    },
  ],
  rural: [
    {
      chip: 'Cosecha de uva / fruta',
      formal: 'Cosecha manual, selección y cuidado de la producción.',
    },
    {
      chip: 'Poda y atado',
      formal: 'Tareas culturales de viñedo y frutales: poda, atado y desbrote.',
    },
    {
      chip: 'Embalaje y empaque',
      formal: 'Clasificación, embalaje y preparación de cajones para despacho.',
    },
    {
      chip: 'Riego y mantenimiento',
      formal: 'Control de riego, limpieza de acequias y mantenimiento de finca.',
    },
    {
      chip: 'Manejo de tractor',
      formal: 'Operación de tractor y maquinaria agrícola básica.',
    },
    {
      chip: 'Fumigación / tratamientos',
      formal: 'Aplicación de tratamientos fitosanitarios con elementos de protección.',
    },
    {
      chip: 'Trabajo en finca / viñedo',
      formal: 'Tareas generales de finca y viñedo durante toda la temporada.',
    },
  ],
  cuidado: [
    {
      chip: 'Cuidado de niños',
      formal: 'Acompañamiento, cuidado y recreación de niños con responsabilidad.',
    },
    {
      chip: 'Cuidado de adultos mayores',
      formal: 'Asistencia diaria, acompañamiento y apoyo a adultos mayores.',
    },
    {
      chip: 'Preparaba comidas',
      formal: 'Preparación de alimentos y asistencia en tareas del hogar.',
    },
    {
      chip: 'Acompañaba a turnos médicos',
      formal: 'Organización de horarios, medicación y acompañamiento a trámites.',
    },
    {
      chip: 'Ayuda con higiene personal',
      formal: 'Asistencia en higiene y cuidado personal con respeto y paciencia.',
    },
    {
      chip: 'Ayuda escolar',
      formal: 'Apoyo en tareas escolares y rutinas diarias.',
    },
    {
      chip: 'Limpieza del hogar',
      formal: 'Limpieza y orden del hogar.',
    },
  ],
  otros: [
    {
      chip: 'Atendía clientes',
      formal: 'Atención cordial al público y resolución de consultas.',
    },
    {
      chip: 'Trabajos varios por cuenta propia',
      formal: 'Realización de tareas operativas generales de forma independiente, con rápida adaptación.',
    },
    {
      chip: 'Carga y orden',
      formal: 'Organización de materiales, carga y mantenimiento del orden.',
    },
    {
      chip: 'Manejo de dinero',
      formal: 'Cobros, manejo responsable de efectivo y rendición diaria.',
    },
    {
      chip: 'Ventas puerta a puerta',
      formal: 'Venta directa y trato personalizado con clientes.',
    },
    {
      chip: 'Trabajo en eventos',
      formal: 'Colaboración en armado, atención y desarmado de eventos.',
    },
    {
      chip: 'Seguridad / control de acceso',
      formal: 'Control de ingreso, rondas y registro de novedades.',
    },
  ],
};

export function translateTaskChip(rubro: RubroId, chipText: string): string {
  const list = TASK_TRANSLATIONS[rubro] || TASK_TRANSLATIONS.otros;
  const found = list.find((item) => item.chip === chipText);
  return found ? found.formal : chipText;
}
