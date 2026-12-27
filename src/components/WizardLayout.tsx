import React from 'react';

interface WizardLayoutProps {
  currentStep: number;
  totalSteps: number;
  title: string;
  titleBadge?: React.ReactNode;
  subtitle?: string;
  onBack?: () => void;
  onNext?: () => void;
  children: React.ReactNode;
}

export const WizardLayout: React.FC<WizardLayoutProps> = ({
  currentStep,
  totalSteps,
  title,
  titleBadge,
  subtitle,
  onBack,
  onNext,
  children,
}) => {
  const progressPercent = Math.round((currentStep / totalSteps) * 100);

  return (
    <div className="min-h-screen min-h-[100dvh] bg-base-100 text-base-content flex flex-col">
      {/* Header con identidad Pastoral Universitaria de Mendoza */}
      <header className="wizard-header sticky top-0 z-20 bg-base-100 border-b border-base-300">
        <div className="h-1 bg-secondary w-full" aria-hidden="true" />
        <div className="max-w-xl mx-auto px-4 pt-[max(0.5rem,env(safe-area-inset-top))] pb-3">
          <div className="navbar min-h-0 p-0 gap-3 mb-2.5">
            <img
              src="/manosAzulSinTexto.png"
              alt="Logo Pastoral Universitaria de Mendoza"
              width={44}
              height={44}
              className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 object-contain"
            />
            <div className="min-w-0 leading-tight">
              <p className="font-extrabold text-base sm:text-lg text-primary tracking-tight">
                Generador CV - Manos a la Obra
              </p>
              <p className="text-xs sm:text-sm text-neutral font-medium">
                Pastoral Universitaria de Mendoza
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-primary mb-1.5">
            <span>
              Paso {currentStep} de {totalSteps}
            </span>
            <span className="text-neutral tabular-nums">{progressPercent}%</span>
          </div>
          <progress
            className="progress progress-secondary w-full h-2.5 bg-base-200 block"
            aria-label="Progreso del currículum"
            value={currentStep}
            max={totalSteps}
          />
        </div>
      </header>

      {/* Contenido principal */}
      <main className="wizard-main flex-1 px-4 pt-5 pb-[calc(6.25rem+env(safe-area-inset-bottom))] max-w-xl w-full mx-auto">
        <h1 className="text-2xl font-extrabold text-accent tracking-tight mb-1.5 leading-tight flex flex-wrap items-center">
          <span>{title}</span>
          {titleBadge}
        </h1>
        {subtitle && (
          <p className="text-base text-neutral mb-5 leading-snug max-w-[60ch]">{subtitle}</p>
        )}
        {children}
      </main>

      {/* Botones fijos en la parte inferior */}
      <nav
        aria-label="Navegación de pasos"
        className="wizard-nav fixed bottom-0 left-0 right-0 z-20 bg-base-100 border-t border-base-300 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
      >
        <div className="max-w-xl mx-auto flex gap-3">
          {currentStep > 1 && onBack && (
            <button
              type="button"
              onClick={onBack}
              className="btn btn-outline btn-primary flex-1 min-h-[52px] py-3 text-base font-bold"
            >
              Atrás
            </button>
          )}

          {onNext && (
            <button
              type="button"
              onClick={onNext}
              className={`btn btn-primary ${
                currentStep > 1 && onBack ? 'flex-[2]' : 'btn-block'
              } min-h-[52px] py-3 text-base font-bold`}
            >
              Siguiente
            </button>
          )}
        </div>
      </nav>
    </div>
  );
};
