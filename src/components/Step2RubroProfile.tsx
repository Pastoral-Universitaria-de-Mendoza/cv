import React from 'react';
import { CVData } from '../types/cv';
import { RUBRO_OPTIONS, STRENGTH_OPTIONS } from '../data/mendozaData';
import { generateProfileSummary } from '../utils/formatters';

interface Step2Props {
  data: CVData;
  onChange: (updater: Partial<CVData>) => void;
}

export const Step2RubroProfile: React.FC<Step2Props> = ({ data, onChange }) => {
  const toggleStrength = (strength: string) => {
    const exists = data.strengths.includes(strength);
    if (exists) {
      onChange({ strengths: data.strengths.filter((s) => s !== strength) });
    } else if (data.strengths.length < 3) {
      onChange({ strengths: [...data.strengths, strength] });
    }
  };

  const previewProfile = generateProfileSummary(data);

  return (
    <div className="space-y-6">
      <div>
        <p className="font-bold mb-2">¿A qué rubro te postulás?</p>
        <div className="grid grid-cols-1 gap-2">
          {RUBRO_OPTIONS.map((option) => {
            const selected = data.rubro === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onChange({ rubro: option.id })}
                className={`min-h-[52px] px-4 py-3 text-left font-bold border-2 border-black rounded-lg ${
                  selected ? 'bg-black text-white' : 'bg-white text-black'
                }`}
              >
                {selected ? '✓ ' : ''}
                {option.label}
              </button>
            );
          })}
        </div>

        {data.rubro === 'otros' && (
          <div className="mt-3">
            <label htmlFor="customRubro" className="block font-bold mb-1">
              ¿Qué trabajo buscás?
            </label>
            <input
              id="customRubro"
              type="text"
              value={data.customRubro}
              onChange={(e) => onChange({ customRubro: e.target.value })}
              placeholder="Ej: Peluquería, Costura, Seguridad"
              className="w-full min-h-[52px] px-3 py-2 border-2 border-black rounded-lg bg-white text-black"
            />
          </div>
        )}
      </div>

      <div>
        <label htmlFor="targetRole" className="block font-bold mb-1">
          Puesto al que te postulás
        </label>
        <input
          id="targetRole"
          type="text"
          value={data.targetRole}
          onChange={(e) => onChange({ targetRole: e.target.value })}
          placeholder="Ej: Cajero / Repositor, Ayudante de cocina"
          className="w-full min-h-[52px] px-3 py-2 border-2 border-black rounded-lg bg-white text-black"
        />
      </div>

      <div>
        <p className="font-bold mb-1">Elegí 2 o 3 fortalezas tuyas:</p>
        <p className="text-sm mb-3">Seleccionadas: {data.strengths.length} de 3</p>
        <div className="flex flex-wrap gap-2">
          {STRENGTH_OPTIONS.map((item) => {
            const selected = data.strengths.includes(item);
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggleStrength(item)}
                className={`min-h-[48px] px-4 py-2 font-bold border-2 border-black rounded-full ${
                  selected ? 'bg-black text-white' : 'bg-white text-black'
                }`}
              >
                {selected ? '✓ ' : ''}
                {item}
              </button>
            );
          })}
        </div>
      </div>

      <div className="border-2 border-black rounded-lg p-4 bg-white space-y-2">
        <div className="flex items-center justify-between gap-2">
          <p className="font-bold text-base">Así se va a leer tu Perfil Profesional:</p>
          {data.customProfile?.trim() ? (
            <button
              type="button"
              onClick={() => onChange({ customProfile: '' })}
              className="text-sm font-bold underline"
            >
              Usar automático
            </button>
          ) : null}
        </div>
        <textarea
          rows={3}
          value={data.customProfile || previewProfile}
          onChange={(e) => onChange({ customProfile: e.target.value })}
          className="w-full p-2 border-2 border-neutral-300 rounded-lg text-base leading-snug bg-white text-black"
        />
      </div>
    </div>
  );
};
