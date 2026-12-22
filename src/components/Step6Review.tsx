import React, { useState } from 'react';
import { pdf } from '@react-pdf/renderer';
import { CVData } from '../types/cv';
import { CVDocument } from '../pdf/CVDocument';
import {
  buildPdfFilename,
  formatPhoneForWaMe,
  generateProfileSummary,
  normalizeName,
  normalizePhoneDisplay,
} from '../utils/formatters';
import { RUBRO_OPTIONS } from '../data/mendozaData';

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

  const filename = buildPdfFilename(data.fullName);
  const displayName = normalizeName(data.fullName) || 'Postulante';
  const rubroLabel =
    RUBRO_OPTIONS.find((r) => r.id === data.rubro)?.label || 'Servicios generales';

  const createPdfBlob = async (): Promise<Blob> => {
    const instance = pdf(<CVDocument data={data} />);
    return await instance.toBlob();
  };

  const handleDownloadPdf = async () => {
    setIsGenerating(true);
    setShareMessage('');
    try {
      const blob = await createPdfBlob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch {
      setShareMessage('Hubo un problema al generar el PDF. Probá de nuevo.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleShareWhatsApp = async () => {
    setIsGenerating(true);
    setShareMessage('');
    const prefilledText = `Hola, soy ${displayName} de ${data.location}. Te envío mi currículum para postularme en ${rubroLabel}. ¡Muchas gracias!`;

    try {
      const blob = await createPdfBlob();
      const file = new File([blob], filename, { type: 'application/pdf' });

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: `CV de ${displayName}`,
          text: prefilledText,
          files: [file],
        });
        setIsGenerating(false);
        return;
      }
    } catch {
      // Fallback below if Web Share API is cancelled or unsupported
    }

    // Fallback: open WhatsApp with pre-written message
    const waPhone = formatPhoneForWaMe(data.phone);
    const waUrl = waPhone
      ? `https://wa.me/${waPhone}?text=${encodeURIComponent(prefilledText)}`
      : `https://wa.me/?text=${encodeURIComponent(prefilledText)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    setShareMessage(
      'Se abrió WhatsApp con el mensaje listo. Recordá adjuntar el PDF que descargaste.'
    );
    setIsGenerating(false);
  };

  return (
    <div className="space-y-6">
      {/* Resumen de datos con botones para editar */}
      <div className="border-2 border-black rounded-lg p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-extrabold text-lg">1. Datos Personales</h2>
          <button
            type="button"
            onClick={() => onGoToStep(1)}
            className="px-3 py-1 border-2 border-black rounded-lg font-bold text-base"
          >
            Editar
          </button>
        </div>
        <p>
          <strong>Nombre:</strong> {displayName}
        </p>
        <p>
          <strong>WhatsApp:</strong> {normalizePhoneDisplay(data.phone) || 'Sin cargar'}
        </p>
        <p>
          <strong>Localidad:</strong> {data.location}
        </p>
      </div>

      <div className="border-2 border-black rounded-lg p-4 space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="font-extrabold text-lg">2. Perfil Profesional</h2>
          <button
            type="button"
            onClick={() => onGoToStep(2)}
            className="px-3 py-1 border-2 border-black rounded-lg font-bold text-base"
          >
            Editar
          </button>
        </div>
        <p className="text-base">{generateProfileSummary(data)}</p>
      </div>

      <div className="border-2 border-black rounded-lg p-4 space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="font-extrabold text-lg">3. Experiencia</h2>
          <button
            type="button"
            onClick={() => onGoToStep(3)}
            className="px-3 py-1 border-2 border-black rounded-lg font-bold text-base"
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

      <div className="border-2 border-black rounded-lg p-4 space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="font-extrabold text-lg">4. Estudios</h2>
          <button
            type="button"
            onClick={() => onGoToStep(4)}
            className="px-3 py-1 border-2 border-black rounded-lg font-bold text-base"
          >
            Editar
          </button>
        </div>
        <p>
          {data.educationLevel} ({data.educationStatus}) — {data.courses.length} curso(s)
        </p>
      </div>

      {/* Checklist interactiva pre-envío */}
      <div className="border-2 border-black rounded-lg p-4 space-y-3">
        <h2 className="font-extrabold text-lg">Antes de descargar, revisá:</h2>

        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={checks.phoneOk}
            onChange={(e) => setChecks({ ...checks, phoneOk: e.target.checked })}
            className="w-6 h-6 mt-1 accent-black"
          />
          <span>Mi número de WhatsApp está bien escrito.</span>
        </label>

        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={checks.refOk}
            onChange={(e) => setChecks({ ...checks, refOk: e.target.checked })}
            className="w-6 h-6 mt-1 accent-black"
          />
          <span>Si puse referencias, ya les avisé que pueden llamarlos.</span>
        </label>

        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={checks.nameOk}
            onChange={(e) => setChecks({ ...checks, nameOk: e.target.checked })}
            className="w-6 h-6 mt-1 accent-black"
          />
          <span>Revisé que mi nombre y localidad estén correctos.</span>
        </label>
      </div>

      {/* Mensaje listo para WhatsApp */}
      <div className="border-2 border-black rounded-lg p-4 space-y-2 bg-neutral-50">
        <div className="flex items-center justify-between gap-2">
          <p className="font-extrabold text-sm">Mensaje listo para mandar por WhatsApp:</p>
          <button
            type="button"
            onClick={() => {
              const nameText = data.fullName.trim() ? data.fullName.trim() : 'Postulante';
              const roleText = data.targetRole?.trim() ? ` para el puesto de ${data.targetRole.trim()}` : '';
              const msg = `Hola, buen día. Mi nombre es ${nameText}. Te envío mi currículum para postularme${roleText}. Tengo muchas ganas de trabajar y aprender. ¡Muchas gracias!`;
              navigator.clipboard?.writeText(msg);
              setShareMessage('Mensaje copiado. Pegalo en WhatsApp junto con tu PDF.');
            }}
            className="px-3 py-1.5 text-sm font-bold border-2 border-black rounded-lg bg-white text-black"
          >
            Copiar mensaje
          </button>
        </div>
        <p className="text-sm text-neutral-800">
          "Hola, buen día. Mi nombre es {data.fullName.trim() || 'Postulante'}. Te envío mi
          currículum para postularme
          {data.targetRole?.trim() ? ` para el puesto de ${data.targetRole.trim()}` : ''}. Tengo
          muchas ganas de trabajar y aprender. ¡Muchas gracias!"
        </p>
      </div>

      {/* Acciones finales */}
      <div className="space-y-3">
        <button
          type="button"
          disabled={isGenerating}
          onClick={handleDownloadPdf}
          className="w-full min-h-[56px] px-4 py-3 border-2 border-black bg-black text-white font-extrabold rounded-lg active:bg-neutral-800"
        >
          {isGenerating ? 'Generando PDF...' : `Descargar PDF (${filename})`}
        </button>

        <button
          type="button"
          disabled={isGenerating}
          onClick={handleShareWhatsApp}
          className="w-full min-h-[56px] px-4 py-3 border-2 border-black bg-white text-black font-extrabold rounded-lg active:bg-neutral-200"
        >
          Compartir por WhatsApp
        </button>

        {shareMessage && (
          <p className="text-base font-bold p-3 border-2 border-black rounded-lg" role="status">
            {shareMessage}
          </p>
        )}
      </div>

      {/* Botón para voluntarios */}
      <div className="pt-4 border-t-2 border-black">
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="w-full min-h-[52px] px-4 py-3 border-2 border-black bg-white text-black font-bold rounded-lg"
          >
            Borrar todo y empezar un CV nuevo
          </button>
        ) : (
          <div className="border-2 border-black rounded-lg p-4 space-y-3">
            <p className="font-bold">
              ¿Seguro que querés borrar todos los datos para cargar otro vecino?
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[52px] border-2 border-black bg-white text-black font-bold rounded-lg"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmReset(false);
                  onResetAll();
                }}
                className="min-h-[52px] border-2 border-black bg-black text-white font-bold rounded-lg"
              >
                Sí, borrar todo
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
