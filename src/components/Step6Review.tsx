import React, { useState } from 'react';
import { pdf } from '@react-pdf/renderer';
import { CVData } from '../types/cv';
import { CVDocument } from '../pdf/CVDocument';
import {
  buildPdfFilename,
  estimateCvWordCount,
  generateProfileSummary,
  normalizeName,
  normalizePhoneDisplay,
} from '../utils/formatters';
import { RUBRO_OPTIONS } from '../data/mendozaData';
import { FieldTag } from './FieldTag';

interface Step6Props {
  data: CVData;
  onGoToStep: (step: number) => void;
  onResetAll: () => void;
}

export const Step6Review: React.FC<Step6Props> = ({ data, onGoToStep, onResetAll }) => {
  const [checks, setChecks] = useState({
    phoneOk: false,
    refOk: false,
    nameOk: false,
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [shareMessage, setShareMessage] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  const allChecked = checks.phoneOk && checks.refOk && checks.nameOk;
  const wordCount = estimateCvWordCount(data);
  const filename = buildPdfFilename(data.fullName);
  const displayName = normalizeName(data.fullName) || 'Postulante';
  const rubroLabel =
    RUBRO_OPTIONS.find((r) => r.id === data.rubro)?.label || 'Servicios generales';
  const targetText = data.targetRole?.trim() || rubroLabel;
  const whatsappMessage = `Hola, buen día. Soy ${displayName} de ${data.location}. Te envío mi currículum para postularme en ${targetText}. ¡Muchas gracias!`;

  const createPdfBlob = async (): Promise<Blob> => {
    const instance = pdf(<CVDocument data={data} />);
    return await instance.toBlob();
  };

  const openWhatsAppFallback = () => {
    const waUrl = `https://wa.me/?text=${encodeURIComponent(whatsappMessage)}`;
    const opened = window.open(waUrl, '_blank', 'noopener,noreferrer');
    if (!opened) {
      window.location.href = waUrl;
    }
    setShareMessage(
      'Se abrió WhatsApp con el mensaje listo. Recordá adjuntar el PDF que descargaste.'
    );
  };

  const handleDownloadPdf = async () => {
    if (!allChecked || isGenerating) return;
    setIsGenerating(true);
    setShareMessage('');
    try {
      const blob = await createPdfBlob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.rel = 'noopener';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      setShareMessage(
        `Se descargó "${filename}". Revisá las descargas de tu celular para enviarlo.`
      );
    } catch {
      setShareMessage('Hubo un problema al generar el PDF. Probá de nuevo.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleShareWhatsApp = async () => {
    if (!allChecked || isGenerating) return;
    setShareMessage('');

    // Check file-sharing support synchronously so popup fallback keeps user gesture on iOS/Android
    let canShareFiles = false;
    if (typeof navigator.canShare === 'function') {
      try {
        canShareFiles = navigator.canShare({
          files: [new File([''], filename, { type: 'application/pdf' })],
        });
      } catch {
        canShareFiles = false;
      }
    }

    if (!canShareFiles) {
      openWhatsAppFallback();
      return;
    }

    setIsGenerating(true);
    try {
      const blob = await createPdfBlob();
      const file = new File([blob], filename, { type: 'application/pdf' });
      await navigator.share({
        title: `CV de ${displayName}`,
        text: whatsappMessage,
        files: [file],
      });
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return;
      }
      openWhatsAppFallback();
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Resumen de datos con botones para editar */}
      <div className="card card-border border-base-300 bg-base-100">
        <div className="card-body p-4 gap-2">
          <div className="flex items-center justify-between gap-2">
            <h2 className="card-title font-extrabold text-lg text-accent">1. Datos Personales</h2>
            <button
              type="button"
              onClick={() => onGoToStep(1)}
              className="btn btn-outline btn-primary min-h-[44px] px-3 py-2 text-base font-bold shrink-0"
            >
              Editar
            </button>
          </div>
          <p className="break-words">
            <strong className="text-accent">Nombre:</strong> {displayName}
          </p>
          <p className="break-words">
            <strong className="text-accent">WhatsApp:</strong>{' '}
            {normalizePhoneDisplay(data.phone) || 'Sin cargar'}
          </p>
          <p className="break-words">
            <strong className="text-accent">Localidad:</strong> {data.location}
          </p>
        </div>
      </div>

      <div className="card card-border border-base-300 bg-base-100">
        <div className="card-body p-4 gap-2">
          <div className="flex items-center justify-between gap-2">
            <h2 className="card-title font-extrabold text-lg text-accent">
              2. Perfil Profesional
            </h2>
            <button
              type="button"
              onClick={() => onGoToStep(2)}
              className="btn btn-outline btn-primary min-h-[44px] px-3 py-2 text-base font-bold shrink-0"
            >
              Editar
            </button>
          </div>
          <p className="text-base break-words">
            {data.customProfile?.trim() || generateProfileSummary(data)}
          </p>
        </div>
      </div>

      <div className="card card-border border-base-300 bg-base-100">
        <div className="card-body p-4 gap-2">
          <div className="flex items-center justify-between gap-2">
            <h2 className="card-title font-extrabold text-lg text-accent">3. Experiencia</h2>
            <button
              type="button"
              onClick={() => onGoToStep(3)}
              className="btn btn-outline btn-primary min-h-[44px] px-3 py-2 text-base font-bold shrink-0"
            >
              Editar
            </button>
          </div>
          <p>
            {data.noFormalExperience || data.experiences.length === 0
              ? 'Primer empleo formal'
              : `${data.experiences.length} experiencia(s) cargada(s)`}
          </p>
        </div>
      </div>

      <div className="card card-border border-base-300 bg-base-100">
        <div className="card-body p-4 gap-2">
          <div className="flex items-center justify-between gap-2">
            <h2 className="card-title font-extrabold text-lg text-accent">4. Estudios</h2>
            <button
              type="button"
              onClick={() => onGoToStep(4)}
              className="btn btn-outline btn-primary min-h-[44px] px-3 py-2 text-base font-bold shrink-0"
            >
              Editar
            </button>
          </div>
          <p>
            {data.educationLevel}
            {(data.educationLevel === 'Terciario' || data.educationLevel === 'Universitario') &&
            data.educationCareer.trim()
              ? `: ${data.educationCareer.trim()}`
              : ''}{' '}
            ({data.educationStatus}) — {data.courses.length} curso(s)
          </p>
        </div>
      </div>

      {wordCount < 240 && (
        <div
          role="note"
          className="alert alert-info alert-soft border-l-4 border-l-primary text-base-content text-sm"
        >
          <span>
            Tu CV tiene aprox. <strong>{wordCount} palabras</strong>. Si querés destacar más en filtros
            automáticos, podés sumar más tareas, herramientas o logros en el Paso 3, o cursos en el Paso 4.
          </span>
        </div>
      )}

      {/* Mensaje listo para WhatsApp */}
      <div className="card card-border border-base-300 border-l-4 border-l-secondary bg-secondary/12">
        <div className="card-body p-4 gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-extrabold text-sm text-accent">
              Mensaje listo para WhatsApp
            </p>
            <button
              type="button"
              onClick={async () => {
                if (!navigator.clipboard?.writeText) {
                  setShareMessage('No se pudo copiar automático. Seleccioná el texto y copialo.');
                  return;
                }
                try {
                  await navigator.clipboard.writeText(whatsappMessage);
                  setShareMessage('Mensaje copiado. Pegalo en WhatsApp junto con tu PDF.');
                } catch {
                  setShareMessage('No se pudo copiar automático. Seleccioná el texto y copialo.');
                }
              }}
              className="btn btn-outline btn-primary bg-base-100 min-h-[44px] px-3 py-2 text-sm font-bold shrink-0"
            >
              Copiar mensaje
            </button>
          </div>
          <p className="text-sm text-base-content break-words">"{whatsappMessage}"</p>
        </div>
      </div>

      {/* Checklist pre-envío y acciones finales juntos */}
      <div className="space-y-3 pt-1">
        <div className="card card-border border-base-300 bg-base-200/60">
          <div className="card-body p-4 gap-3">
            <h2 className="card-title font-extrabold text-lg text-accent">
              Antes de descargar, revisá: <FieldTag variant="required" />
            </h2>

            <label className="flex items-start gap-3 min-h-[44px] py-1 cursor-pointer">
              <input
                type="checkbox"
                required
                checked={checks.phoneOk}
                onChange={(e) => setChecks((prev) => ({ ...prev, phoneOk: e.target.checked }))}
                className="checkbox checkbox-primary mt-0.5 shrink-0"
              />
              <span>Mi número de WhatsApp está bien escrito.</span>
            </label>

            <label className="flex items-start gap-3 min-h-[44px] py-1 cursor-pointer">
              <input
                type="checkbox"
                required
                checked={checks.refOk}
                onChange={(e) => setChecks((prev) => ({ ...prev, refOk: e.target.checked }))}
                className="checkbox checkbox-primary mt-0.5 shrink-0"
              />
              <span>Si puse referencias, ya les avisé que pueden llamarlos.</span>
            </label>

            <label className="flex items-start gap-3 min-h-[44px] py-1 cursor-pointer">
              <input
                type="checkbox"
                required
                checked={checks.nameOk}
                onChange={(e) => setChecks((prev) => ({ ...prev, nameOk: e.target.checked }))}
                className="checkbox checkbox-primary mt-0.5 shrink-0"
              />
              <span>Revisé mi nombre, localidad y la ortografía de mis datos.</span>
            </label>
          </div>
        </div>

        {!allChecked && (
          <p id="checklist-required-hint" className="text-sm font-bold text-neutral">
            Marcá los 3 puntos de revisión de arriba para descargar o compartir tu CV.
          </p>
        )}

        <button
          type="button"
          disabled={isGenerating || !allChecked}
          aria-describedby={!allChecked ? 'checklist-required-hint' : undefined}
          onClick={handleDownloadPdf}
          className="btn btn-primary btn-block min-h-[56px] min-w-0 overflow-hidden px-4 py-3 text-base font-extrabold"
        >
          {isGenerating ? (
            <>
              <span className="loading loading-spinner loading-sm" aria-hidden="true" />
              <span>Generando PDF...</span>
            </>
          ) : (
            <span className="max-w-full truncate" title={filename}>
              Descargar PDF ({filename})
            </span>
          )}
        </button>

        <button
          type="button"
          disabled={isGenerating || !allChecked}
          aria-describedby={!allChecked ? 'checklist-required-hint' : undefined}
          onClick={handleShareWhatsApp}
          className="btn btn-outline btn-primary btn-block min-h-[56px] py-3 text-base font-extrabold"
        >
          Compartir por WhatsApp
        </button>

        {shareMessage && (
          <div
            role="status"
            className="alert alert-info alert-soft flex w-full min-w-0 max-w-full overflow-hidden border-2 border-primary text-base-content font-bold text-base"
          >
            <span className="w-full min-w-0 break-all">{shareMessage}</span>
          </div>
        )}
      </div>

      <div className="divider my-2" />

      {/* Botón para voluntarios */}
      <div>
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="btn btn-ghost btn-block min-h-[52px] border border-base-300 text-base font-bold"
          >
            Borrar todo y empezar un CV nuevo
          </button>
        ) : (
          <div className="card card-border border-2 border-secondary bg-secondary/12">
            <div className="card-body p-4 gap-3">
              <p className="font-bold text-accent">
                ¿Seguro que querés borrar todos los datos para cargar otro vecino?
              </p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="btn btn-outline btn-primary bg-base-100 min-h-[52px] text-base font-bold"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmReset(false);
                    onResetAll();
                  }}
                  className="btn btn-primary min-h-[52px] text-base font-bold"
                >
                  Sí, borrar todo
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
