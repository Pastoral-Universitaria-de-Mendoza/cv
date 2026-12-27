import React from 'react';
import { CVData, LicenseCategory, MobilityType } from '../types/cv';
import { DIGITAL_TOOLS_OPTIONS } from '../data/mendozaData';
import { createId, normalizePhoneDisplay } from '../utils/formatters';
import { FieldTag } from './FieldTag';

interface Step5Props {
  data: CVData;
  onChange: (updater: Partial<CVData>) => void;
}

interface YesNoProps {
  question: string;
  value: boolean | null;
  onSelect: (val: boolean) => void;
}

const YesNoQuestion: React.FC<YesNoProps> = ({ question, value, onSelect }) => (
  <div className="card card-border border-base-300 bg-base-100">
    <div className="card-body p-4 gap-3">
      <p className="font-bold text-accent">{question}</p>
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          aria-pressed={value === true}
          onClick={() => onSelect(true)}
          className={`btn ${
            value === true ? 'btn-primary' : 'btn-outline btn-primary'
          } min-h-[52px] text-base font-extrabold`}
        >
          {value === true && (
            <span className="text-secondary" aria-hidden="true">
              ✓
            </span>
          )}
          <span>Sí</span>
        </button>
        <button
          type="button"
          aria-pressed={value === false}
          onClick={() => onSelect(false)}
          className={`btn ${
            value === false ? 'btn-primary' : 'btn-outline btn-primary'
          } min-h-[52px] text-base font-extrabold`}
        >
          {value === false && (
            <span className="text-secondary" aria-hidden="true">
              ✓
            </span>
          )}
          <span>No</span>
        </button>
      </div>
    </div>
  </div>
);

export const Step5ValueRescue: React.FC<Step5Props> = ({ data, onChange }) => {
  const toggleDigitalTool = (tool: string) => {
    const exists = data.digitalTools.includes(tool);
    onChange({
      digitalTools: exists
        ? data.digitalTools.filter((t) => t !== tool)
        : [...data.digitalTools, tool],
    });
  };

  return (
    <div className="space-y-4">
      <YesNoQuestion
        question="¿Tenés disponibilidad horaria full-time o turnos rotativos?"
        value={data.fullTimeOrRotating}
        onSelect={(val) => onChange({ fullTimeOrRotating: val })}
      />

      <div className="card card-border border-base-300 bg-base-100">
        <div className="card-body p-4 gap-2">
          <p className="font-bold text-accent">Turnos en los que podés trabajar</p>
          <div className="flex flex-wrap gap-2">
            {['Mañana', 'Tarde', 'Noche'].map((shift) => {
              const selected = (data.preferredShifts || []).includes(shift);
              return (
                <button
                  key={shift}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    const current = data.preferredShifts || [];
                    onChange({
                      preferredShifts: selected
                        ? current.filter((s) => s !== shift)
                        : [...current, shift],
                    });
                  }}
                  className={`btn ${
                    selected ? 'btn-primary' : 'btn-outline btn-primary'
                  } min-h-[48px] px-4 py-2 text-base font-bold`}
                >
                  {selected && (
                    <span className="text-secondary" aria-hidden="true">
                      ✓
                    </span>
                  )}
                  <span>{shift}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <YesNoQuestion
        question="¿Tenés disponibilidad los fines de semana?"
        value={data.weekendsAvailable}
        onSelect={(val) => onChange({ weekendsAvailable: val })}
      />

      <YesNoQuestion
        question="¿Tenés disponibilidad de incorporación inmediata?"
        value={data.immediateStart}
        onSelect={(val) => onChange({ immediateStart: val })}
      />

      <YesNoQuestion
        question="¿Podés trasladarte o trabajar en otras zonas?"
        value={data.canTravel}
        onSelect={(val) => onChange({ canTravel: val })}
      />

      <div className="space-y-2">
        <YesNoQuestion
          question="¿Tenés carnet de conducir?"
          value={data.hasLicense}
          onSelect={(val) =>
            onChange({ hasLicense: val, licenseCategory: val ? data.licenseCategory : '' })
          }
        />
        {data.hasLicense === true && (
          <div className="card card-border border-base-300 bg-base-200/60">
            <div className="card-body p-4 gap-2">
              <p className="font-bold text-accent">Categoría del carnet:</p>
              <div className="flex flex-wrap gap-2">
                {(['Moto', 'Auto', 'Profesional'] as LicenseCategory[]).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={data.licenseCategory === cat}
                    onClick={() => onChange({ licenseCategory: cat })}
                    className={`btn ${
                      data.licenseCategory === cat ? 'btn-primary' : 'btn-outline btn-primary'
                    } flex-1 min-w-fit min-h-[48px] px-3 py-2 text-base font-bold`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="space-y-2">
        <YesNoQuestion
          question="¿Tenés movilidad propia?"
          value={data.hasMobility}
          onSelect={(val) =>
            onChange({ hasMobility: val, mobilityType: val ? data.mobilityType : '' })
          }
        />
        {data.hasMobility === true && (
          <div className="card card-border border-base-300 bg-base-200/60">
            <div className="card-body p-4 gap-2">
              <p className="font-bold text-accent">¿Qué movilidad tenés?</p>
              <div className="flex flex-wrap gap-2">
                {(['Bici', 'Moto', 'Auto'] as MobilityType[]).map((mob) => (
                  <button
                    key={mob}
                    type="button"
                    aria-pressed={data.mobilityType === mob}
                    onClick={() => onChange({ mobilityType: mob })}
                    className={`btn ${
                      data.mobilityType === mob ? 'btn-primary' : 'btn-outline btn-primary'
                    } flex-1 min-w-fit min-h-[48px] px-3 py-2 text-base font-bold`}
                  >
                    {mob}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <YesNoQuestion
        question="¿Tenés curso de Manipulación de Alimentos o Libreta Sanitaria?"
        value={data.hasFoodHandling}
        onSelect={(val) => onChange({ hasFoodHandling: val })}
      />

      <div className="card card-border border-base-300 bg-base-100">
        <div className="card-body p-4 gap-2">
          <p className="font-bold text-accent">¿Usás herramientas digitales?</p>
          <div className="flex flex-wrap gap-2">
            {DIGITAL_TOOLS_OPTIONS.map((tool) => {
              const selected = data.digitalTools.includes(tool);
              return (
                <button
                  key={tool}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => toggleDigitalTool(tool)}
                  className={`btn ${
                    selected ? 'btn-primary' : 'btn-outline btn-primary'
                  } min-h-[48px] px-3 py-2 text-base font-bold`}
                >
                  {selected && (
                    <span className="text-secondary" aria-hidden="true">
                      ✓
                    </span>
                  )}
                  <span>{tool}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="card card-border border-base-300 bg-base-100">
        <div className="card-body p-4 gap-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-[180px] flex-1">
              <p className="font-extrabold text-accent">
                Referencias comprobables <FieldTag variant="optional" />
              </p>
              <p className="text-sm text-neutral">
                Personas que puedan recomendar tu trabajo (ex encargado, cliente).
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onChange({
                  references: [
                    ...data.references,
                    { id: createId(), name: '', relation: '', phone: '' },
                  ],
                })
              }
              className="btn btn-primary min-h-[44px] px-3 py-2 text-base font-bold shrink-0"
            >
              + Agregar
            </button>
          </div>

          {data.references.length === 0 ? (
            <p className="text-sm text-neutral">
              No agregaste referencias todavía. Tocá "+ Agregar" si querés incluir una o más.
            </p>
          ) : (
            <div className="space-y-4">
              {data.references.map((ref, idx) => (
                <div key={ref.id} className="card card-border border-base-300 bg-base-200/50">
                  <div className="card-body p-3 gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-sm text-accent">Referencia #{idx + 1}</span>
                      <button
                        type="button"
                        onClick={() =>
                          onChange({
                            references: data.references.filter((item) => item.id !== ref.id),
                          })
                        }
                        className="btn btn-ghost min-h-[44px] px-3 text-sm font-bold border border-base-300 bg-base-100 shrink-0"
                      >
                        Quitar
                      </button>
                    </div>
                    <fieldset className="fieldset p-0">
                      <label className="fieldset-legend text-base font-bold text-base-content pb-1">
                        Nombre
                      </label>
                      <input
                        type="text"
                        value={ref.name}
                        onChange={(e) =>
                          onChange({
                            references: data.references.map((item) =>
                              item.id === ref.id ? { ...item, name: e.target.value } : item
                            ),
                          })
                        }
                        placeholder="Ej: Marta Gómez"
                        className="input input-primary w-full min-h-[52px] text-base bg-base-100"
                      />
                    </fieldset>
                    <fieldset className="fieldset p-0">
                      <label className="fieldset-legend text-base font-bold text-base-content pb-1">
                        Relación
                      </label>
                      <input
                        type="text"
                        value={ref.relation}
                        onChange={(e) =>
                          onChange({
                            references: data.references.map((item) =>
                              item.id === ref.id ? { ...item, relation: e.target.value } : item
                            ),
                          })
                        }
                        placeholder="Ej: Ex encargada / Clienta"
                        className="input input-primary w-full min-h-[52px] text-base bg-base-100"
                      />
                    </fieldset>
                    <fieldset className="fieldset p-0">
                      <label className="fieldset-legend text-base font-bold text-base-content pb-1">
                        Teléfono
                      </label>
                      <input
                        type="tel"
                        inputMode="tel"
                        value={ref.phone}
                        onChange={(e) =>
                          onChange({
                            references: data.references.map((item) =>
                              item.id === ref.id ? { ...item, phone: e.target.value } : item
                            ),
                          })
                        }
                        onBlur={() =>
                          onChange({
                            references: data.references.map((item) =>
                              item.id === ref.id
                                ? { ...item, phone: normalizePhoneDisplay(item.phone) }
                                : item
                            ),
                          })
                        }
                        placeholder="Ej: 261 444 5678"
                        className="input input-primary w-full min-h-[52px] text-base bg-base-100"
                      />
                    </fieldset>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
