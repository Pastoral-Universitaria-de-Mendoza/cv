import { useState, useEffect, useCallback } from 'react';
import { CVData, INITIAL_CV_DATA } from '../types/cv';
import { formatDni } from '../utils/formatters';

const STORAGE_DATA_KEY = 'cvpum_mendoza_data_v1';
const STORAGE_STEP_KEY = 'cvpum_mendoza_step_v1';

const ARRAY_KEYS: (keyof CVData)[] = [
  'strengths',
  'experiences',
  'independentTasks',
  'courses',
  'languages',
  'preferredShifts',
  'digitalTools',
  'references',
];

const NULLABLE_BOOL_KEYS: (keyof CVData)[] = [
  'fullTimeOrRotating',
  'weekendsAvailable',
  'immediateStart',
  'canTravel',
  'hasLicense',
  'hasMobility',
  'hasFoodHandling',
];

const STRING_KEYS: (keyof CVData)[] = [
  'fullName',
  'phone',
  'altPhone',
  'location',
  'email',
  'ageOrBirth',
  'dniOrCuil',
  'linkedinOrPortfolio',
  'photoDataUrl',
  'rubro',
  'customRubro',
  'targetRole',
  'customProfile',
  'educationLevel',
  'educationStatus',
  'educationCareer',
  'educationInstitution',
  'educationYear',
  'licenseCategory',
  'mobilityType',
];

function sanitizeSavedCV(raw: unknown): CVData {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) {
    return INITIAL_CV_DATA;
  }
  const src = raw as Record<string, unknown>;
  const out = { ...INITIAL_CV_DATA } as Record<string, unknown>;

  for (const key of STRING_KEYS) {
    if (typeof src[key] === 'string') out[key] = src[key];
  }
  for (const key of ARRAY_KEYS) {
    if (Array.isArray(src[key])) out[key] = src[key];
  }
  for (const key of NULLABLE_BOOL_KEYS) {
    if (typeof src[key] === 'boolean' || src[key] === null) out[key] = src[key];
  }
  if (typeof src.noFormalExperience === 'boolean') {
    out.noFormalExperience = src.noFormalExperience;
  }
  if (typeof src.templateSeed === 'number' && Number.isFinite(src.templateSeed)) {
    out.templateSeed = src.templateSeed;
  }
  if (!/^(1[6-9]|[2-8]\d|90)$/.test(out.ageOrBirth as string)) {
    out.ageOrBirth = '';
  }
  const dniDigits = (out.dniOrCuil as string).replace(/\D/g, '');
  out.dniOrCuil = dniDigits.length <= 8 ? formatDni(dniDigits) : '';
  return out as unknown as CVData;
}

export function useLocalStorageCV() {
  const [cvData, setCvData] = useState<CVData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_DATA_KEY);
      if (saved) {
        return sanitizeSavedCV(JSON.parse(saved));
      }
    } catch {
      // Ignore storage errors on restricted browsers
    }
    return INITIAL_CV_DATA;
  });

  const [storageError, setStorageError] = useState<string>('');

  const [currentStep, setCurrentStep] = useState<number>(() => {
    try {
      const savedStep = localStorage.getItem(STORAGE_STEP_KEY);
      const parsed = savedStep ? parseInt(savedStep, 10) : 1;
      if (parsed >= 1 && parsed <= 6) return parsed;
    } catch {
      // Ignore
    }
    return 1;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_DATA_KEY, JSON.stringify(cvData));
      setStorageError('');
    } catch {
      setStorageError(
        'No se pudieron guardar los cambios en este navegador. Si cerrás la página podrías perder el progreso.'
      );
    }
  }, [cvData]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_STEP_KEY, String(currentStep));
    } catch {
      // Ignore
    }
  }, [currentStep]);

  const updateCV = useCallback((updater: Partial<CVData> | ((prev: CVData) => CVData)) => {
    setCvData((prev) => (typeof updater === 'function' ? updater(prev) : { ...prev, ...updater }));
  }, []);

  const resetAll = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_DATA_KEY);
      localStorage.removeItem(STORAGE_STEP_KEY);
    } catch {
      // Ignore
    }
    setStorageError('');
    setCvData({ ...INITIAL_CV_DATA, templateSeed: Math.floor(Math.random() * 1000) });
    setCurrentStep(1);
  }, []);

  return {
    cvData,
    updateCV,
    currentStep,
    setCurrentStep,
    resetAll,
    storageError,
  };
}
