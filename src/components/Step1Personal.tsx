import React, { useRef, useState } from 'react';
import { CVData } from '../types/cv';
import { MENDOZA_LOCATIONS } from '../data/mendozaData';
import { cropImageToSquare } from '../utils/imageCrop';
import { formatDni, normalizeName, normalizePhoneDisplay } from '../utils/formatters';
import { FieldTag } from './FieldTag';

interface Step1Props {
  data: CVData;
  onChange: (updater: Partial<CVData>) => void;
}

const AGE_OPTIONS = Array.from({ length: 75 }, (_, i) => String(i + 16));

export const Step1Personal: React.FC<Step1Props> = ({ data, onChange }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [photoError, setPhotoError] = useState<string>('');
  const [isProcessingPhoto, setIsProcessingPhoto] = useState<boolean>(false);

  const handlePhotoSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoError('');
    setIsProcessingPhoto(true);
    try {
      const croppedDataUrl = await cropImageToSquare(file, 320);
      onChange({ photoDataUrl: croppedDataUrl });
    } catch (err) {
      setPhotoError(err instanceof Error ? err.message : 'No se pudo cargar la foto.');
    } finally {
      setIsProcessingPhoto(false);
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-4">
      <fieldset className="fieldset p-0">
        <label htmlFor="fullName" className="fieldset-legend text-base font-bold text-base-content pb-1">
          Nombre y Apellido
        </label>
        <input
          id="fullName"
          type="text"
          value={data.fullName}
          onChange={(e) => onChange({ fullName: e.target.value })}
          onBlur={() => onChange({ fullName: normalizeName(data.fullName) })}
          placeholder="Ej: Juan Pérez"
          autoComplete="name"
          className="input input-primary w-full min-h-[52px] text-base"
        />
      </fieldset>

      <fieldset className="fieldset p-0">
        <label htmlFor="phone" className="fieldset-legend text-base font-bold text-base-content pb-1">
          Teléfono (WhatsApp)
        </label>
        <input
          id="phone"
          type="tel"
          inputMode="tel"
          value={data.phone}
          onChange={(e) => onChange({ phone: e.target.value })}
          onBlur={() => onChange({ phone: normalizePhoneDisplay(data.phone) })}
          placeholder="Ej: 261 555 1234"
          autoComplete="tel"
          className="input input-primary w-full min-h-[52px] text-base"
        />
      </fieldset>

      <fieldset className="fieldset p-0">
        <label htmlFor="altPhone" className="fieldset-legend text-base font-bold text-base-content pb-1">
          Teléfono alternativo <FieldTag variant="optional" />
        </label>
        <input
          id="altPhone"
          type="tel"
          inputMode="tel"
          value={data.altPhone}
          onChange={(e) => onChange({ altPhone: e.target.value })}
          onBlur={() => onChange({ altPhone: normalizePhoneDisplay(data.altPhone) })}
          placeholder="Ej: 261 444 5678 (familiar o contacto)"
          className="input input-primary w-full min-h-[52px] text-base"
        />
      </fieldset>

      <fieldset className="fieldset p-0">
        <label htmlFor="location" className="fieldset-legend text-base font-bold text-base-content pb-1">
          Localidad / Departamento
        </label>
        <select
          id="location"
          value={data.location}
          onChange={(e) => onChange({ location: e.target.value })}
          className="select select-primary w-full min-h-[52px] text-base"
        >
          {MENDOZA_LOCATIONS.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>
      </fieldset>

      <fieldset className="fieldset p-0">
        <label htmlFor="email" className="fieldset-legend text-base font-bold text-base-content pb-1">
          Email <FieldTag variant="optional" />
        </label>
        <input
          id="email"
          type="email"
          inputMode="email"
          value={data.email}
          onChange={(e) => onChange({ email: e.target.value })}
          placeholder="Ej: juanperez@gmail.com"
          autoComplete="email"
          className="input input-primary w-full min-h-[52px] text-base"
        />
        <p className="label text-sm text-neutral whitespace-normal">
          Si no tenés email, podés dejarlo vacío.
        </p>
      </fieldset>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <fieldset className="fieldset p-0 min-w-0">
          <label htmlFor="ageOrBirth" className="fieldset-legend text-base font-bold text-base-content pb-1">
            Edad <FieldTag variant="optional" />
          </label>
          <select
            id="ageOrBirth"
            value={data.ageOrBirth}
            onChange={(e) => onChange({ ageOrBirth: e.target.value })}
            className="select select-primary w-full min-w-0 min-h-[52px] text-base"
          >
            <option value="">Seleccionar edad</option>
            {AGE_OPTIONS.map((age) => (
              <option key={age} value={age}>
                {age} años
              </option>
            ))}
          </select>
        </fieldset>
        <fieldset className="fieldset p-0 min-w-0">
          <label htmlFor="dniOrCuil" className="fieldset-legend text-base font-bold text-base-content pb-1">
            DNI <FieldTag variant="optional" />
          </label>
          <input
            id="dniOrCuil"
            type="text"
            inputMode="numeric"
            value={data.dniOrCuil}
            onChange={(e) => onChange({ dniOrCuil: formatDni(e.target.value) })}
            placeholder="Ej: 39.456.789"
            className="input input-primary w-full min-w-0 min-h-[52px] text-base"
          />
        </fieldset>
      </div>

      <fieldset className="fieldset p-0">
        <label htmlFor="linkedinOrPortfolio" className="fieldset-legend text-base font-bold text-base-content pb-1">
          LinkedIn o Portfolio <FieldTag variant="optional" />
        </label>
        <input
          id="linkedinOrPortfolio"
          type="text"
          value={data.linkedinOrPortfolio}
          onChange={(e) => onChange({ linkedinOrPortfolio: e.target.value })}
          placeholder="Ej: linkedin.com/in/tu-perfil"
          className="input input-primary w-full min-h-[52px] text-base"
        />
      </fieldset>

      {/* Foto de perfil con recorte 1:1 */}
      <div className="card card-border border-base-300 bg-base-200/60 mt-2">
        <div className="card-body p-4 gap-3">
          <div>
            <p className="font-bold text-accent">
              Foto de perfil <FieldTag variant="optional" />
            </p>
            <p className="text-base text-neutral">De frente, fondo liso, buena luz.</p>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handlePhotoSelect}
            className="hidden"
            aria-label="Subir foto desde galería o cámara"
          />

          {data.photoDataUrl ? (
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="avatar shrink-0">
                <div className="w-20 sm:w-24 rounded-field border-2 border-primary">
                  <img src={data.photoDataUrl} alt="Vista previa de tu foto" />
                </div>
              </div>
              <div className="flex flex-col gap-2 flex-1 min-w-0">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="btn btn-outline btn-primary min-h-[48px] text-base font-bold"
                >
                  Cambiar foto
                </button>
                <button
                  type="button"
                  onClick={() => onChange({ photoDataUrl: '' })}
                  className="btn btn-ghost min-h-[44px] text-base border border-base-300 bg-base-100"
                >
                  Quitar foto
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              disabled={isProcessingPhoto}
              onClick={() => fileInputRef.current?.click()}
              className="btn btn-primary btn-block min-h-[56px] py-3 text-base font-bold"
            >
              {isProcessingPhoto ? 'Procesando foto...' : 'Subir foto desde galería o cámara'}
            </button>
          )}

          {photoError && (
            <div
              role="alert"
              className="alert alert-warning alert-soft border-l-4 border-l-secondary text-base-content font-bold text-base py-2"
            >
              <span>{photoError}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
