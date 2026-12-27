import React, { useLayoutEffect, useRef, useState } from 'react';
import { CVData } from '../types/cv';
import { RUBRO_OPTIONS, STRENGTH_OPTIONS } from '../data/mendozaData';
import { generateProfileSummary } from '../utils/formatters';
import { FieldTag } from './FieldTag';

const MAX_PROFILE_HEIGHT = 280;
const INITIAL_STRENGTHS_COUNT = Math.ceil(STRENGTH_OPTIONS.length / 2);

export function isCustomRubroMissing(data: CVData): boolean {
  return data.rubro === 'otros' && !data.customRubro.trim();
}

interface Step2Props {
  data: CVData;
  onChange: (updater: Partial<CVData>) => void;
  showErrors?: boolean;
}

export const Step2RubroProfile: React.FC<Step2Props> = ({ data, onChange, showErrors = false }) => {
  const customRubroMissing = isCustomRubroMissing(data);
  const showCustomRubroError = showErrors && customRubroMissing;
  const toggleStrength = (strength: string) => {
    const exists = data.strengths.includes(strength);
    if (exists) {
      onChange({ strengths: data.strengths.filter((s) => s !== strength) });
    } else if (data.strengths.length < 3) {
      onChange({ strengths: [...data.strengths, strength] });
    }
  };

  const [draftProfile, setDraftProfile] = useState<string | null>(null);
  const [showAllStrengths, setShowAllStrengths] = useState(false);
  const profileRef = useRef<HTMLTextAreaElement>(null);
  const previewProfile = generateProfileSummary(data);
  const profileValue = draftProfile ?? (data.customProfile || previewProfile);

  const visibleStrengths = showAllStrengths
    ? STRENGTH_OPTIONS
    : STRENGTH_OPTIONS.filter(
        (item, index) => index < INITIAL_STRENGTHS_COUNT || data.strengths.includes(item)
      );
  const hasHiddenStrengths = visibleStrengths.length < STRENGTH_OPTIONS.length;

  useLayoutEffect(() => {
    const el = profileRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, MAX_PROFILE_HEIGHT)}px`;
    el.style.overflowY = el.scrollHeight > MAX_PROFILE_HEIGHT ? 'auto' : 'hidden';
  }, [profileValue]);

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
                aria-pressed={selected}
                onClick={() => onChange({ rubro: option.id })}
                className={`btn ${
                  selected ? 'btn-primary' : 'btn-outline btn-primary'
                } btn-block justify-start text-left min-h-[52px] px-4 py-3 text-base font-bold`}
              >
                {selected && (
                  <span className="text-secondary" aria-hidden="true">
                    ✓
                  </span>
                )}
                <span>{option.label}</span>
              </button>
            );
          })}
        </div>

        {data.rubro === 'otros' && (
          <fieldset className="fieldset p-0 mt-3">
            <label htmlFor="customRubro" className="fieldset-legend text-base font-bold text-base-content pb-1">
              ¿Qué trabajo buscás? <FieldTag variant="required" />
            </label>
            <input
              id="customRubro"
              type="text"
              required
              aria-required="true"
              aria-invalid={showCustomRubroError || undefined}
              aria-describedby={showCustomRubroError ? 'customRubro-error' : undefined}
              value={data.customRubro}
              onChange={(e) => onChange({ customRubro: e.target.value })}
              placeholder="Ej: Peluquería, Costura, Seguridad"
              className={`input ${
                showCustomRubroError ? 'input-error' : 'input-primary'
              } w-full min-h-[52px] text-base`}
            />
            {showCustomRubroError && (
              <p id="customRubro-error" role="alert" className="mt-1 text-sm font-bold text-error">
                Escribí qué trabajo buscás antes de continuar.
              </p>
            )}
          </fieldset>
        )}
      </div>

      <fieldset className="fieldset p-0">
        <label htmlFor="targetRole" className="fieldset-legend text-base font-bold text-base-content pb-1">
          Puesto al que te postulás <FieldTag variant="optional" />
        </label>
        <input
          id="targetRole"
          type="text"
          value={data.targetRole}
          onChange={(e) => onChange({ targetRole: e.target.value })}
          placeholder="Ej: Cajero / Repositor, Ayudante de cocina"
          className="input input-primary w-full min-h-[52px] text-base"
        />
      </fieldset>

      <div>
        <p className="font-bold mb-1">
          Elegí 2 o 3 fortalezas tuyas: <FieldTag variant="optional" />
        </p>
        <div className="mb-3 flex items-center gap-2">
          <span className="badge badge-soft badge-primary font-bold">
            Seleccionadas: {data.strengths.length} de 3
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {visibleStrengths.map((item) => {
            const selected = data.strengths.includes(item);
            return (
              <button
                key={item}
                type="button"
                aria-pressed={selected}
                onClick={() => toggleStrength(item)}
                className={`btn ${
                  selected ? 'btn-primary' : 'btn-outline btn-primary'
                } rounded-full min-h-[44px] px-4 py-2 text-base font-bold leading-snug`}
              >
                {selected && (
                  <span className="text-secondary" aria-hidden="true">
                    ✓
                  </span>
                )}
                <span>{item}</span>
              </button>
            );
          })}
          {hasHiddenStrengths && (
            <button
              type="button"
              onClick={() => setShowAllStrengths(true)}
              className="btn btn-dash btn-primary rounded-full min-h-[44px] px-4 py-2 text-base font-bold bg-base-200/70"
            >
              + Ver más
            </button>
          )}
        </div>
      </div>

      <div className="card card-border border-base-300 border-l-4 border-l-secondary bg-base-200/60">
        <div className="card-body p-4 gap-2">
          <div className="flex items-center justify-between gap-2">
            <p className="font-bold text-base text-accent">
              Así se va a leer tu Perfil Profesional: <FieldTag variant="optional" />
            </p>
            {data.customProfile?.trim() ? (
              <button
                type="button"
                onClick={() => {
                  setDraftProfile(null);
                  onChange({ customProfile: '' });
                }}
                className="btn btn-link btn-sm text-primary px-1 min-h-[44px] shrink-0"
              >
                Usar automático
              </button>
            ) : null}
          </div>
          <textarea
            ref={profileRef}
            rows={2}
            value={profileValue}
            onFocus={() => setDraftProfile(data.customProfile || previewProfile)}
            onChange={(e) => {
              setDraftProfile(e.target.value);
              onChange({ customProfile: e.target.value });
            }}
            onBlur={() => {
              const trimmed = (draftProfile ?? '').trim();
              if (!trimmed || trimmed === previewProfile.trim()) {
                onChange({ customProfile: '' });
              }
              setDraftProfile(null);
            }}
            style={{ maxHeight: MAX_PROFILE_HEIGHT }}
            className="textarea textarea-primary w-full text-base leading-snug bg-base-100 resize-none"
          />
        </div>
      </div>
    </div>
  );
};
