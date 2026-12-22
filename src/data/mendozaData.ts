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
      formal: 'Operé caja registradora, cobros en efectivo y pagos digitales con arqueo diario.',
    },
    {
      chip: 'Atendía gente',
      formal: 'Atendí clientes en mostrador con asesoramiento sobre productos y medios de pago.',
    },
    {
      chip: 'Ordenaba mercadería',
      formal: 'Repuse mercadería, controlé stock y mantuve el orden del salón de ventas.',
    },
    {
      chip: 'Limpiaba el local',
      formal: 'Aseguré la higiene y limpieza diaria del local y depósito.',
    },
    {
      chip: 'Tomaba pedidos por WhatsApp',
      formal: 'Gestioné pedidos, consultas y ventas por WhatsApp y canales digitales.',
    },
    {
      chip: 'Atendía por teléfono',
      formal: 'Atendí llamadas telefónicas, registré pedidos y respondí consultas de clientes.',
    },
    {
      chip: 'Armaba vidrieras / exhibidores',
      formal: 'Armé vidrieras y exhibidores para mejorar la presentación de productos.',
    },
    {
      chip: 'Hacía inventario',
      formal: 'Registré inventarios, fechas de vencimiento y faltantes de mercadería.',
    },
  ],
  gastronomia: [
    {
      chip: 'Ayudaba en la cocina',
      formal: 'Asistí en cocina con lavado, corte de ingredientes y mise en place.',
    },
    {
      chip: 'Lavaba platos',
      formal: 'Realicé lavado de vajilla, limpieza de utensilios y desinfección de cocina.',
    },
    {
      chip: 'Atendía mesas',
      formal: 'Atendí mesas en salón, tomé comandas y coordiné entregas con cocina.',
    },
    {
      chip: 'Preparaba comidas rápidas',
      formal: 'Preparé minutas y comidas rápidas con despacho ágil y control de calidad.',
    },
    {
      chip: 'Limpiaba la cocina',
      formal: 'Apliqué normas de higiene, bromatología y orden en áreas de cocina.',
    },
    {
      chip: 'Armaba pizzas / empanadas',
      formal: 'Elaboré pizzas, empanadas y productos de rotisería según receta.',
    },
    {
      chip: 'Atendía la barra',
      formal: 'Atendí la barra con preparación de bebidas, servicio rápido y cobro.',
    },
    {
      chip: 'Hacía delivery',
      formal: 'Armé y despaché pedidos de delivery para entrega a domicilio.',
    },
  ],
  construccion: [
    {
      chip: 'Ayudante de albañil',
      formal: 'Asistí en obra con mezcla de materiales, acarreo y soporte general.',
    },
    {
      chip: 'Pintura y arreglos',
      formal: 'Ejecuté tareas de pintura, terminaciones y arreglos de mantenimiento.',
    },
    {
      chip: 'Levantaba paredes / revoque',
      formal: 'Realicé tareas de albañilería, mampostería, carga y revoques.',
    },
    {
      chip: 'Cuidaba herramientas',
      formal: 'Controlé, limpié y resguardé herramientas e insumos en obra.',
    },
    {
      chip: 'Plomería o electricidad básica',
      formal: 'Resolví arreglos e instalaciones básicas de plomería y electricidad.',
    },
    {
      chip: 'Armaba andamios / hormigón',
      formal: 'Armé andamios y preparé hormigón para llenado en obra.',
    },
    {
      chip: 'Colocaba pisos / cerámicos',
      formal: 'Coloqué pisos, cerámicos y revestimientos cuidando niveles y terminaciones.',
    },
    {
      chip: 'Herrería o soldadura',
      formal: 'Ejecuté trabajos básicos de herrería, corte y soldadura en taller u obra.',
    },
  ],
  limpieza: [
    {
      chip: 'Limpieza de casas u oficinas',
      formal: 'Limpié y desinfecté casas u oficinas cuidando orden y superficies.',
    },
    {
      chip: 'Mantenimiento de parques o patios',
      formal: 'Cuidé parques y patios con corte de césped y limpieza exterior.',
    },
    {
      chip: 'Lavado y planchado',
      formal: 'Realicé lavado, planchado y organización de prendas e indumentaria.',
    },
    {
      chip: 'Control de productos',
      formal: 'Administré insumos de limpieza con uso seguro y control de stock.',
    },
    {
      chip: 'Limpieza de vidrios',
      formal: 'Limpié vidrios y aberturas aplicando medidas básicas de seguridad.',
    },
    {
      chip: 'Limpieza de baños y sanitarios',
      formal: 'Higienicé y desinfecté baños y sanitarios según protocolo diario.',
    },
    {
      chip: 'Mantenimiento de piletas',
      formal: 'Mantuve y limpié piletas con control de agua, filtrado y fondos.',
    },
  ],
  reparto: [
    {
      chip: 'Entregaba pedidos',
      formal: 'Entregué pedidos a domicilio cumpliendo horarios y rutas asignadas.',
    },
    {
      chip: 'Cargaba y descargaba',
      formal: 'Cargué, descargué y ubiqué mercadería cuidando su estado y orden.',
    },
    {
      chip: 'Cobraba entregas',
      formal: 'Cobré pedidos en destino con rendición diaria de efectivo y pagos.',
    },
    {
      chip: 'Conozco las calles de Mendoza',
      formal: 'Optimicé recorridos gracias al conocimiento de calles del Gran Mendoza.',
    },
    {
      chip: 'Reparto en moto',
      formal: 'Repartí pedidos en moto respetando plazos y normas de tránsito.',
    },
    {
      chip: 'Armaba pedidos / depósito',
      formal: 'Armé pedidos y ordené mercadería en depósito para despacho diario.',
    },
    {
      chip: 'Manejaba camioneta / utilitario',
      formal: 'Conduje camioneta o utilitario para reparto y traslado de carga.',
    },
  ],
  rural: [
    {
      chip: 'Cosecha de uva / fruta',
      formal: 'Coseché uva y fruta de forma manual, con selección y cuidado del producto.',
    },
    {
      chip: 'Poda y atado',
      formal: 'Realicé tareas de viñedo y frutales: poda, atado y desbrote.',
    },
    {
      chip: 'Embalaje y empaque',
      formal: 'Clasifiqué, embalé y preparé cajones de producción para despacho.',
    },
    {
      chip: 'Riego y mantenimiento',
      formal: 'Controlé turnos de riego, limpieza de acequias y orden de finca.',
    },
    {
      chip: 'Manejo de tractor',
      formal: 'Operé tractor y maquinaria agrícola básica en tareas de campo.',
    },
    {
      chip: 'Fumigación / tratamientos',
      formal: 'Apliqué tratamientos fitosanitarios usando elementos de protección.',
    },
    {
      chip: 'Trabajo en finca / viñedo',
      formal: 'Apoyé tareas generales de finca y viñedo durante la temporada.',
    },
  ],
  cuidado: [
    {
      chip: 'Cuidado de niños',
      formal: 'Cuidé niños con apoyo en rutinas diarias, comidas y recreación.',
    },
    {
      chip: 'Cuidado de adultos mayores',
      formal: 'Asistí a adultos mayores en su rutina diaria, compañía y movilidad.',
    },
    {
      chip: 'Preparaba comidas',
      formal: 'Preparé comidas caseras y colaboré con tareas básicas del hogar.',
    },
    {
      chip: 'Acompañaba a turnos médicos',
      formal: 'Organicé horarios de medicación y acompañé a turnos médicos y trámites.',
    },
    {
      chip: 'Ayuda con higiene personal',
      formal: 'Asistí en higiene y cuidado personal con trato respetuoso.',
    },
    {
      chip: 'Ayuda escolar',
      formal: 'Acompañé tareas escolares, lectura y organización de horarios.',
    },
    {
      chip: 'Limpieza del hogar',
      formal: 'Limpié y ordené ambientes del hogar cuidando higiene y detalles.',
    },
  ],
  otros: [
    {
      chip: 'Atendía clientes',
      formal: 'Atendí clientes al público y resolví consultas con trato cordial.',
    },
    {
      chip: 'Trabajos varios por cuenta propia',
      formal: 'Ejecuté trabajos operativos por cuenta propia con orden y trato directo.',
    },
    {
      chip: 'Carga y orden',
      formal: 'Movilicé carga, ordené materiales y mantuve limpio el área de trabajo.',
    },
    {
      chip: 'Manejo de dinero',
      formal: 'Cobré servicios y rendí efectivo diario con control responsable.',
    },
    {
      chip: 'Ventas puerta a puerta',
      formal: 'Realicé venta directa y seguimiento personalizado de clientes.',
    },
    {
      chip: 'Trabajo en eventos',
      formal: 'Apoyé armado, atención al público y desarmado en eventos.',
    },
    {
      chip: 'Seguridad / control de acceso',
      formal: 'Controlé accesos, recorrí sectores y registré novedades de turno.',
    },
  ],
};

export function translateTaskChip(rubro: RubroId, chipText: string): string {
  const list = TASK_TRANSLATIONS[rubro] || TASK_TRANSLATIONS.otros;
  const found = list.find((item) => item.chip === chipText);
  if (found) return found.formal;
  // Keep formal translation if the user switched rubro after selecting chips
  for (const tasks of Object.values(TASK_TRANSLATIONS)) {
    const match = tasks.find((item) => item.chip === chipText);
    if (match) return match.formal;
  }
  return chipText;
}
