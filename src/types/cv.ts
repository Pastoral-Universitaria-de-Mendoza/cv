export type RubroId =
  | 'comercio'
  | 'gastronomia'
  | 'construccion'
  | 'limpieza'
  | 'reparto'
  | 'rural'
  | 'cuidado'
  | 'otros';

export type EducationLevel = 'Primario' | 'Secundario' | 'Terciario' | 'Universitario';
export type EducationStatus = 'Completo' | 'En curso' | 'Incompleto';
export type LicenseCategory = 'Moto' | 'Auto' | 'Profesional';
export type MobilityType = 'Bici' | 'Moto' | 'Auto';

export interface WorkExperience {
  id: string;
  role: string;
  place: string;
  startMonth?: string;
  startYear: string;
  endMonth?: string;
  endYear: string;
  isCurrent: boolean;
  selectedTasks: string[];
  extraTask: string;
}

export interface Course {
  id: string;
  name: string;
  institution: string;
}

export interface LanguageSkill {
  id: string;
  language: string;
  level: string;
}

export interface Reference {
  id: string;
  name: string;
  relation: string;
  phone: string;
}

export interface CVData {
  // Paso 1: Datos Personales y Foto
  fullName: string;
  phone: string;
  altPhone: string;
  location: string;
  email: string;
  ageOrBirth: string;
  dniOrCuil: string;
  linkedinOrPortfolio: string;
  photoDataUrl: string;

  // Paso 2: Rubro y Perfil
  rubro: RubroId;
  customRubro: string;
  targetRole: string;
  strengths: string[];
  customProfile: string;

  // Paso 3: Experiencia Laboral
  noFormalExperience: boolean;
  experiences: WorkExperience[];
  independentTasks: string[];

  // Paso 4: Estudios y Capacitaciones
  educationLevel: EducationLevel;
  educationStatus: EducationStatus;
  educationCareer: string;
  educationInstitution: string;
  educationYear: string;
  courses: Course[];
  languages: LanguageSkill[];

  // Paso 5: Rescate de Valor Oculto
  fullTimeOrRotating: boolean | null;
  preferredShifts: string[];
  weekendsAvailable: boolean | null;
  immediateStart: boolean | null;
  canTravel: boolean | null;
  hasLicense: boolean | null;
  licenseCategory: LicenseCategory | '';
  hasMobility: boolean | null;
  mobilityType: MobilityType | '';
  hasFoodHandling: boolean | null;
  digitalTools: string[];
  references: Reference[];
  templateSeed?: number;
}

export const INITIAL_CV_DATA: CVData = {
  fullName: '',
  phone: '',
  altPhone: '',
  location: 'Godoy Cruz, Mendoza',
  email: '',
  ageOrBirth: '',
  dniOrCuil: '',
  linkedinOrPortfolio: '',
  photoDataUrl: '',
  rubro: 'comercio',
  customRubro: '',
  targetRole: '',
  strengths: [],
  customProfile: '',
  noFormalExperience: false,
  experiences: [],
  independentTasks: [],
  educationLevel: 'Secundario',
  educationStatus: 'Completo',
  educationCareer: '',
  educationInstitution: '',
  educationYear: '',
  courses: [],
  languages: [],
  fullTimeOrRotating: null,
  preferredShifts: [],
  weekendsAvailable: null,
  immediateStart: null,
  canTravel: null,
  hasLicense: null,
  licenseCategory: '',
  hasMobility: null,
  mobilityType: '',
  hasFoodHandling: null,
  digitalTools: [],
  references: [],
  templateSeed: Math.floor(Math.random() * 1000),
};
