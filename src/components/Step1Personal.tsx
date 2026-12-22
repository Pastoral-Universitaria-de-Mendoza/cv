import React, { useRef, useState } from 'react';
import { CVData } from '../types/cv';
import { MENDOZA_LOCATIONS } from '../data/mendozaData';
import { cropImageToSquare } from '../utils/imageCrop';
import { normalizeName, normalizePhoneDisplay } from '../utils/formatters';

interface Step1Props {
  data: CVData;
  onChange: (updater: Partial<CVData>) => void;
}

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
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <label htmlFor="fullName" className="block font-bold mb-1">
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
          className="w-full min-h-[52px] px-3 py-2 border-2 border-black rounded-lg bg-white text-black"
        />
      </div>

      <div>
        <label htmlFor="phone" className="block font-bold mb-1">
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
          className="w-full min-h-[52px] px-3 py-2 border-2 border-black rounded-lg bg-white text-black"
        />
      </div>

      <div>
        <label htmlFor="altPhone" className="block font-bold mb-1">
          Teléfono alternativo (opcional)
        </label>
        <input
          id="altPhone"
          type="tel"
          inputMode="tel"
          value={data.altPhone}
          onChange={(e) => onChange({ altPhone: e.target.value })}
          onBlur={() => onChange({ altPhone: normalizePhoneDisplay(data.altPhone) })}
          placeholder="Ej: 261 444 5678 (familiar o contacto)"
          className="w-full min-h-[52px] px-3 py-2 border-2 border-black rounded-lg bg-white text-black"
        />
      </div>

      <div>
        <label htmlFor="location" className="block font-bold mb-1">
          Localidad / Departamento
        </label>
        <select
          id="location"
          value={data.location}
          onChange={(e) => onChange({ location: e.target.value })}
          className="w-full min-h-[52px] px-3 py-2 border-2 border-black rounded-lg bg-white text-black"
        >
          {MENDOZA_LOCATIONS.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="email" className="block font-bold mb-1">
          Email
        </label>
        <input
          id="email"
          type="email"
          inputMode="email"
          value={data.email}
          onChange={(e) => onChange({ email: e.target.value })}
          placeholder="Ej: juanperez@gmail.com"
          autoComplete="email"
          className="w-full min-h-[52px] px-3 py-2 border-2 border-black rounded-lg bg-white text-black"
        />
        <p className="text-sm mt-1">Si no tenés email, podés dejarlo vacío.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor="ageOrBirth" className="block font-bold mb-1">
            Edad o fecha nac.
          </label>
          <input
            id="ageOrBirth"
            type="text"
            value={data.ageOrBirth}
            onChange={(e) => onChange({ ageOrBirth: e.target.value })}
            placeholder="Ej: 26 años / 14-05-1999"
            className="w-full min-h-[52px] px-3 py-2 border-2 border-black rounded-lg bg-white text-black"
          />
        </div>
        <div>
          <label htmlFor="dniOrCuil" className="block font-bold mb-1">
            DNI o CUIL
          </label>
          <input
            id="dniOrCuil"
            type="text"
            inputMode="numeric"
            value={data.dniOrCuil}
            onChange={(e) => onChange({ dniOrCuil: e.target.value })}
            placeholder="Ej: 39.456.789"
            className="w-full min-h-[52px] px-3 py-2 border-2 border-black rounded-lg bg-white text-black"
          />
        </div>
      </div>

      <div>
        <label htmlFor="linkedinOrPortfolio" className="block font-bold mb-1">
          LinkedIn o Portfolio
        </label>
        <input
          id="linkedinOrPortfolio"
          type="text"
          value={data.linkedinOrPortfolio}
          onChange={(e) => onChange({ linkedinOrPortfolio: e.target.value })}
          placeholder="Ej: linkedin.com/in/tu-perfil"
          className="w-full min-h-[52px] px-3 py-2 border-2 border-black rounded-lg bg-white text-black"
        />
      </div>

      {/* Foto de perfil con recorte 1:1 */}
      <div className="border-2 border-black rounded-lg p-4">
        <p className="font-bold mb-1">Foto de perfil</p>
        <p className="text-base font-semibold mb-3">
          De frente, fondo liso, buena luz.
        </p>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handlePhotoSelect}
          className="hidden"
          aria-label="Subir foto desde galería o cámara"
        />

        {data.photoDataUrl ? (
          <div className="flex items-center gap-4">
            <img
              src={data.photoDataUrl}
              alt="Vista previa de tu foto"
              className="w-24 h-24 object-cover border-2 border-black rounded-lg"
            />
            <div className="flex flex-col gap-2 flex-1">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="min-h-[48px] px-3 py-2 border-2 border-black bg-white text-black font-bold rounded-lg"
              >
                Cambiar foto
              </button>
              <button
                type="button"
                onClick={() => onChange({ photoDataUrl: '' })}
                className="min-h-[44px] px-3 py-1 border-2 border-black bg-white text-black text-base rounded-lg"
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
            className="w-full min-h-[56px] px-4 py-3 border-2 border-black bg-black text-white font-bold rounded-lg active:bg-neutral-800"
          >
            {isProcessingPhoto ? 'Procesando foto...' : 'Subir foto desde galería o cámara'}
          </button>
        )}

        {photoError && (
          <p className="text-base font-bold mt-2 underline" role="alert">
            {photoError}
          </p>
        )}
      </div>
    </div>
  );
};
