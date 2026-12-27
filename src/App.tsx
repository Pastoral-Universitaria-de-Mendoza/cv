import { Suspense, lazy, useState } from 'react';
import { useLocalStorageCV } from './hooks/useLocalStorageCV';
import { WizardLayout } from './components/WizardLayout';
import { Step1Personal } from './components/Step1Personal';
import { Step2RubroProfile, isCustomRubroMissing } from './components/Step2RubroProfile';
import { Step3Experience } from './components/Step3Experience';
import { Step4Education, isLanguageMissingLevel } from './components/Step4Education';
import { Step5ValueRescue } from './components/Step5ValueRescue';
import { FieldTag } from './components/FieldTag';

const Step6Review = lazy(() =>
  import('./components/Step6Review').then((m) => ({ default: m.Step6Review }))
);

const STEP_META: Record<number, { title: string; subtitle: string; optionalStep?: boolean }> = {
  1: {
    title: 'Tus datos personales',
    subtitle: 'Completá cómo te llamás y dónde te pueden contactar.',
  },
  2: {
    title: '¿Qué trabajo buscás?',
    subtitle: 'Elegí el rubro y tus puntos fuertes. Armamos tu perfil por vos.',
  },
  3: {
    title: 'Experiencia laboral',
    subtitle: 'Contanos dónde trabajaste o si buscás tu primer empleo.',
  },
  4: {
    title: 'Estudios y cursos',
    subtitle: 'Sumá tu nivel escolar y cualquier curso o taller de oficio.',
  },
  5: {
    title: 'Datos que suman valor',
    subtitle: 'Todo este paso es opcional. Respondé solo lo que aplique para destacarte.',
    optionalStep: true,
  },
  6: {
    title: 'Revisá y descargá tu CV',
    subtitle: 'Chequeá que esté todo bien y compartilo por WhatsApp.',
  },
};

export function App() {
  const { cvData, updateCV, currentStep, setCurrentStep, resetAll, storageError } =
    useLocalStorageCV();
  const [showStep2Errors, setShowStep2Errors] = useState(false);
  const [showStep4Errors, setShowStep4Errors] = useState(false);

  const meta = STEP_META[currentStep] || STEP_META[1];

  const handleNext = () => {
    if (currentStep === 2 && isCustomRubroMissing(cvData)) {
      setShowStep2Errors(true);
      const input = document.getElementById('customRubro');
      input?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      input?.focus({ preventScroll: true });
      return;
    }
    if (currentStep === 4 && cvData.languages.some(isLanguageMissingLevel)) {
      setShowStep4Errors(true);
      document
        .querySelector('[data-language-error="true"]')
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    if (currentStep < 6) {
      setShowStep2Errors(false);
      setShowStep4Errors(false);
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setShowStep2Errors(false);
      setShowStep4Errors(false);
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <WizardLayout
      currentStep={currentStep}
      totalSteps={6}
      title={meta.title}
      titleBadge={meta.optionalStep ? <FieldTag variant="optional" /> : undefined}
      subtitle={meta.subtitle}
      onBack={handleBack}
      onNext={currentStep < 6 ? handleNext : undefined}
    >
      {storageError && (
        <div role="alert" className="alert alert-warning alert-soft mb-4 border border-secondary text-base-content font-bold text-base">
          <span>{storageError}</span>
        </div>
      )}
      {currentStep === 1 && <Step1Personal data={cvData} onChange={updateCV} />}
      {currentStep === 2 && (
        <Step2RubroProfile data={cvData} onChange={updateCV} showErrors={showStep2Errors} />
      )}
      {currentStep === 3 && <Step3Experience data={cvData} onChange={updateCV} />}
      {currentStep === 4 && (
        <Step4Education data={cvData} onChange={updateCV} showErrors={showStep4Errors} />
      )}
      {currentStep === 5 && <Step5ValueRescue data={cvData} onChange={updateCV} />}
      {currentStep === 6 && (
        <Suspense
          fallback={
            <div className="flex items-center gap-3 font-bold text-neutral">
              <span className="loading loading-spinner loading-sm text-secondary" aria-hidden="true" />
              <span>Cargando revisión...</span>
            </div>
          }
        >
          <Step6Review
            data={cvData}
            onGoToStep={(step) => {
              setCurrentStep(step);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onResetAll={resetAll}
          />
        </Suspense>
      )}
    </WizardLayout>
  );
}

export default App;
