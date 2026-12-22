import React from 'react';

interface WizardLayoutProps {
  currentStep: number;
  totalSteps: number;
  title: string;
  subtitle?: string;
  onBack?: () => void;
  onNext?: () => void;
  nextLabel?: string;
  showBottomNav?: boolean;
  children: React.ReactNode;
}

export const WizardLayout: React.FC<WizardLayoutProps> = ({
  currentStep,
  totalSteps,
  title,
  subtitle,
  onBack,
  onNext,
  nextLabel = 'Siguiente',
  showBottomNav = true,
  children,
}) => {
  const progressPercent = Math.round((currentStep / totalSteps) * 100);

  return (
    <div className="min-h-screen bg-white text-black flex flex-col">
      {/* Header con progreso explícito */}
      <header className="sticky top-0 z-20 bg-white border-b-2 border-black px-4 py-3">
        <div className="max-w-xl mx-auto">
          <div className="flex items-center justify-between mb-2">
            <span className="font-bold text-base tracking-tight">
              Paso {currentStep} de {totalSteps}
            </span>
          </div>
          <div
            className="w-full h-3 bg-white border-2 border-black rounded-full overflow-hidden"
            role="progressbar"
            aria-valuenow={currentStep}
            aria-valuemin={1}
            aria-valuemax={totalSteps}
          >
            <div
              className="h-full bg-black transition-all duration-200"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="flex-1 px-4 pt-5 pb-28 max-w-xl w-full mx-auto">
        <h1 className="text-2xl font-extrabold mb-1 leading-tight">{title}</h1>
        {subtitle && <p className="text-base mb-5 leading-snug">{subtitle}</p>}
        {children}
      </main>

      {/* Botones fijos en la parte inferior */}
      {showBottomNav && (
        <nav
          aria-label="Navegación de pasos"
          className="fixed bottom-0 left-0 right-0 z-20 bg-white border-t-2 border-black px-4 py-3"
        >
          <div className="max-w-xl mx-auto flex gap-3">
            {currentStep > 1 && onBack ? (
              <button
                type="button"
                onClick={onBack}
                className="flex-1 min-h-[52px] px-4 py-3 border-2 border-black bg-white text-black font-bold rounded-lg active:bg-neutral-200"
              >
                Atrás
              </button>
            ) : (
              <div className="flex-1" />
            )}

            {onNext && (
              <button
                type="button"
                onClick={onNext}
                className="flex-[2] min-h-[52px] px-4 py-3 border-2 border-black bg-black text-white font-bold rounded-lg active:bg-neutral-800"
              >
                {nextLabel}
              </button>
            )}
          </div>
        </nav>
      )}
    </div>
  );
};
