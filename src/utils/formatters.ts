import { CVData, WorkExperience } from '../types/cv';
import { RUBRO_OPTIONS, translateTaskChip } from '../data/mendozaData';

export function createId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function normalizeName(name: string): string {
  return name
    .trim()
    .replace(/\s+/g, ' ')
    .split(' ')
    .map((word) => (word ? word.charAt(0).toUpperCase() + word.slice(1).toLowerCase() : ''))
    .join(' ');
}

export function normalizePhoneDisplay(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return raw.trim();
  // Format common Mendoza 10-digit mobile numbers: 261 555 1234
  if (digits.length === 10 && digits.startsWith('26')) {
    return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`;
  }
  return raw.replace(/\s+/g, ' ').trim();
}

export function formatDni(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 8);
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function buildPdfFilename(fullName: string): string {
  const clean = normalizeName(fullName)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9\s]/g, '')
    .trim()
    .replace(/\s+/g, '_');

  return clean ? `CV_${clean}.pdf` : 'CV_Postulante.pdf';
}

const STRENGTH_NOUNS: Record<string, string> = {
  Puntual: 'puntualidad',
  Responsable: 'responsabilidad',
  'Trabajo en equipo': 'trabajo en equipo',
  'Rápido aprendizaje': 'rápido aprendizaje',
  'Trato cordial': 'trato cordial',
  'Honesto/a': 'honestidad',
  'Buena presencia': 'buena presencia',
  'Organizado/a': 'organización',
  'Ordenado/a y prolijo/a': 'orden y prolijidad',
  'Proactivo/a': 'proactividad',
  'Comprometido/a': 'compromiso',
  'Resistencia al trabajo físico': 'resistencia al trabajo físico',
  'Buena comunicación': 'buena comunicación',
  'Paciencia con las personas': 'trato paciente',
  'Ganas de progresar': 'motivación para crecer',
};

const MONTH_MAP: Record<string, { index: number; full: string }> = {
  ene: { index: 1, full: 'Enero' },
  enero: { index: 1, full: 'Enero' },
  feb: { index: 2, full: 'Febrero' },
  febrero: { index: 2, full: 'Febrero' },
  mar: { index: 3, full: 'Marzo' },
  marzo: { index: 3, full: 'Marzo' },
  abr: { index: 4, full: 'Abril' },
  abril: { index: 4, full: 'Abril' },
  may: { index: 5, full: 'Mayo' },
  mayo: { index: 5, full: 'Mayo' },
  jun: { index: 6, full: 'Junio' },
  junio: { index: 6, full: 'Junio' },
  jul: { index: 7, full: 'Julio' },
  julio: { index: 7, full: 'Julio' },
  ago: { index: 8, full: 'Agosto' },
  agosto: { index: 8, full: 'Agosto' },
  sep: { index: 9, full: 'Septiembre' },
  set: { index: 9, full: 'Septiembre' },
  sept: { index: 9, full: 'Septiembre' },
  septiembre: { index: 9, full: 'Septiembre' },
  oct: { index: 10, full: 'Octubre' },
  octubre: { index: 10, full: 'Octubre' },
  nov: { index: 11, full: 'Noviembre' },
  noviembre: { index: 11, full: 'Noviembre' },
  dic: { index: 12, full: 'Diciembre' },
  diciembre: { index: 12, full: 'Diciembre' },
};

function parseMonth(raw?: string): { index: number; full: string } | null {
  const key = (raw || '').trim().toLowerCase().replace(/\.$/, '');
  return key ? MONTH_MAP[key] || null : null;
}

export function formatStrengthLabel(strength: string): string {
  const noun = STRENGTH_NOUNS[strength] ?? strength.trim().replace(/\/a\b/gi, '');
  if (!noun) return '';
  return noun.charAt(0).toUpperCase() + noun.slice(1);
}

export function formatPeriod(exp: WorkExperience): string {
  const startMonth = parseMonth(exp.startMonth)?.full ?? (exp.startMonth?.trim() || '');
  const endMonth = parseMonth(exp.endMonth)?.full ?? (exp.endMonth?.trim() || '');
  const startStr = [startMonth, exp.startYear.trim()].filter(Boolean).join(' ');
  const endStr = exp.isCurrent
    ? 'Actualidad'
    : [endMonth, exp.endYear.trim()].filter(Boolean).join(' ');

  if (startStr && endStr) return `${startStr} - ${endStr}`;
  if (startStr) return `Desde ${startStr}`;
  if (exp.isCurrent) return 'Actualidad';
  if (endStr) return `Hasta ${endStr}`;
  return '';
}

function dateScore(year?: string, month?: string): number {
  const y = parseInt((year || '').trim(), 10);
  if (Number.isNaN(y)) return 0;
  const m = parseMonth(month)?.index ?? 0;
  return y * 100 + m;
}

export function sortExperiencesDesc(experiences: WorkExperience[]): WorkExperience[] {
  return [...experiences].sort((a, b) => {
    if (a.isCurrent !== b.isCurrent) return a.isCurrent ? -1 : 1;
    const endDiff = dateScore(b.endYear, b.endMonth) - dateScore(a.endYear, a.endMonth);
    if (endDiff !== 0) return endDiff;
    return dateScore(b.startYear, b.startMonth) - dateScore(a.startYear, a.startMonth);
  });
}

function joinSpanishList(items: string[]): string {
  if (items.length === 0) return '';
  if (items.length === 1) return items[0];
  if (items.length === 2) {
    if (items[0].includes(' y ') || items[1].includes(' y ')) {
      return `${items[0]}, junto con ${items[1]}`;
    }
    const conj = /^h?i(?!e)/i.test(items[1]) ? 'e' : 'y';
    return `${items[0]} ${conj} ${items[1]}`;
  }

  const ordered = [...items];
  if (ordered[ordered.length - 1].includes(' y ')) {
    const last = ordered.pop()!;
    ordered.unshift(last);
  }
  const last = ordered[ordered.length - 1];
  const conj = /^h?i(?!e)/i.test(last) ? 'e' : 'y';
  return `${ordered.slice(0, -1).join(', ')} ${conj} ${last}`;
}

function formatStrengthList(strengths: string[]): string {
  const mapped = strengths.map((s) => STRENGTH_NOUNS[s] ?? s.trim().toLowerCase()).filter(Boolean);
  return joinSpanishList(mapped);
}

export function generateProfileSummary(data: CVData): string {
  const rubroOption = RUBRO_OPTIONS.find((r) => r.id === data.rubro);
  const hasCustomRubro = data.rubro === 'otros' && Boolean(data.customRubro.trim());
  const rubroText = hasCustomRubro
    ? data.customRubro.trim().toLowerCase()
    : rubroOption?.profileTitle || 'servicios generales';
  const roleText = data.targetRole?.trim().toLowerCase() || '';
  const isGenericOtros = data.rubro === 'otros' && !hasCustomRubro;

  let roleContext = `en ${rubroText}`;
  if (roleText) {
    const sameAsRubro =
      isGenericOtros || rubroText.includes(roleText) || roleText.includes(rubroText);
    roleContext = sameAsRubro ? `como ${roleText}` : `como ${roleText} en ${rubroText}`;
  }

  const seed = Math.abs(data.templateSeed ?? 0);

  const noExpIntros = [
    `Busco mi primer empleo formal ${roleContext}.`,
    `Me postulo ${roleContext} para iniciar mi camino laboral.`,
    `Busco sumarme a un equipo ${roleContext}.`,
    `Busco una oportunidad inicial ${roleContext}.`,
  ];

  const expIntros = [
    `Cuento con experiencia laboral ${roleContext}.`,
    `Tengo experiencia y busco un puesto ${roleContext}.`,
    `Aporto experiencia práctica para trabajar ${roleContext}.`,
    `Busco seguir creciendo en un puesto ${roleContext}.`,
  ];

  const neutralIntros = [
    `Busco trabajar ${roleContext}.`,
    `Me postulo para un puesto ${roleContext}.`,
    `Tengo interés en trabajar ${roleContext}.`,
    `Busco una oportunidad ${roleContext}.`,
  ];

  const intros = data.noFormalExperience
    ? noExpIntros
    : data.experiences.length > 0
      ? expIntros
      : neutralIntros;

  const sentences: string[] = [intros[seed % intros.length]];

  const joinedStrengths = formatStrengthList(data.strengths);
  if (joinedStrengths) {
    const strengthConnectors = [
      `Me destaco por ${joinedStrengths}.`,
      `Ofrezco ${joinedStrengths}.`,
      `Aporto ${joinedStrengths}.`,
    ];
    sentences.push(strengthConnectors[seed % strengthConnectors.length]);
  }

  const topTools = (data.digitalTools || []).map((t) => t.trim()).filter(Boolean).slice(0, 3);
  if (topTools.length > 0) {
    sentences.push(`Herramientas: ${topTools.join(', ')}.`);
  }

  const credentials: string[] = [];
  if (data.hasLicense === true) credentials.push('carnet de conducir');
  if (data.hasMobility === true) credentials.push('movilidad propia');
  if (data.hasFoodHandling === true) credentials.push('libreta sanitaria');
  if (credentials.length > 0) {
    sentences.push(`Cuento con ${joinSpanishList(credentials)}.`);
  }

  const location = data.location?.trim();
  if (location && data.immediateStart === true) {
    sentences.push(`Disponible en ${location}, con inicio inmediato.`);
  } else if (data.immediateStart === true) {
    sentences.push('Tengo disponibilidad inmediata.');
  } else if (location && data.fullTimeOrRotating === true) {
    sentences.push(`Disponible en ${location}, full-time y rotativo.`);
  } else if (location) {
    sentences.push(`Disponible en ${location}.`);
  }

  return sentences.join(' ');
}

export function estimateCvWordCount(data: CVData): number {
  const parts: string[] = [
    data.fullName,
    data.targetRole,
    data.location,
    data.email,
    data.customProfile?.trim() || generateProfileSummary(data),
    'PERFIL PROFESIONAL',
    'EDUCACIÓN',
    data.educationLevel,
    data.educationStatus,
    data.educationCareer,
    data.educationInstitution,
    data.educationYear,
    ...data.courses.flatMap((c) => [c.name, c.institution]),
    ...data.strengths.map(formatStrengthLabel),
    ...data.digitalTools,
    ...(data.languages || []).flatMap((l) => [l.language, l.level]),
    ...data.references.flatMap((r) => [r.name, r.relation, r.phone ? `Tel: ${r.phone}` : '']),
  ];
  if (data.ageOrBirth?.trim()) parts.push('Edad', data.ageOrBirth, 'años');
  if (data.dniOrCuil?.trim()) parts.push('DNI', data.dniOrCuil);
  if (data.courses.some((c) => c.name.trim())) parts.push('Cursos y capacitaciones');
  if (data.strengths.length > 0 || data.digitalTools.length > 0)
    parts.push('HABILIDADES Y HERRAMIENTAS');
  if (data.strengths.length > 0) parts.push('Fortalezas');
  if (data.digitalTools.length > 0) parts.push('Herramientas digitales');
  if ((data.languages || []).some((l) => l.language.trim() && l.language.trim() !== 'Otro'))
    parts.push('IDIOMAS');
  if (data.references.some((r) => r.name.trim())) parts.push('REFERENCIAS');

  if (!data.noFormalExperience && data.experiences.length > 0) {
    parts.push('EXPERIENCIA LABORAL');
    for (const exp of data.experiences) {
      parts.push(
        exp.role,
        exp.place,
        formatPeriod(exp),
        ...exp.selectedTasks.map((c) => translateTaskChip(data.rubro, c)),
        exp.extraTask
      );
    }
  } else if (data.noFormalExperience && (data.independentTasks || []).length > 0) {
    parts.push('EXPERIENCIA LABORAL', 'Trabajos independientes y tareas comunitarias');
    parts.push(...(data.independentTasks || []));
  }

  let hasAvail = false;
  if (data.fullTimeOrRotating === true) {
    parts.push('Full-time y turnos rotativos');
    hasAvail = true;
  }
  if ((data.preferredShifts || []).length > 0) {
    parts.push('Turnos', ...data.preferredShifts);
    hasAvail = true;
  }
  if (data.weekendsAvailable === true) {
    parts.push('Fines de semana');
    hasAvail = true;
  }
  if (data.immediateStart === true) {
    parts.push('Incorporación inmediata');
    hasAvail = true;
  }
  if (data.canTravel === true) {
    parts.push('Traslado a otras zonas');
    hasAvail = true;
  }
  if (hasAvail) parts.push('Disponibilidad');
  if (data.hasLicense === true) {
    parts.push('Carnet de conducir', data.licenseCategory);
    hasAvail = true;
  }
  if (data.hasMobility === true) {
    parts.push('Movilidad propia', data.mobilityType);
    hasAvail = true;
  }
  if (data.hasFoodHandling === true) {
    parts.push('Manipulación de alimentos y libreta sanitaria');
    hasAvail = true;
  }
  if (hasAvail) parts.push('DISPONIBILIDAD Y ADICIONALES');

  return parts
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter((tok) => /[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]/.test(tok)).length;
}
