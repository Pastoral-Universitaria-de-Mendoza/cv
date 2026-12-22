import { useState, useEffect, useCallback } from 'react';
import { CVData, INITIAL_CV_DATA } from '../types/cv';

const STORAGE_DATA_KEY = 'cvpum_mendoza_data_v1';
const STORAGE_STEP_KEY = 'cvpum_mendoza_step_v1';

export function useLocalStorageCV() {
  const [cvData, setCvData] = useState<CVData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_DATA_KEY);
      if (saved) {
        return { ...INITIAL_CV_DATA, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore storage errors on restricted browsers
    }
    return INITIAL_CV_DATA;
  });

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
    } catch {
      // Ignore quota exceeded if photo is large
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
    setCvData(INITIAL_CV_DATA);
    setCurrentStep(1);
  }, []);

  return {
    cvData,
    updateCV,
    currentStep,
    setCurrentStep,
    resetAll,
  };
}
