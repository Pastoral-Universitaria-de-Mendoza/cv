import React from 'react';
import { CVData, WorkExperience } from '../types/cv';
import { TASK_TRANSLATIONS, translateTaskChip } from '../data/mendozaData';
import { createId } from '../utils/formatters';
import { FieldTag } from './FieldTag';

const CURRENT_YEAR = new Date().getFullYear();
const YEAR_OPTIONS = Array.from({ length: CURRENT_YEAR - 1970 + 1 }, (_, i) => String(CURRENT_YEAR - i));
const MONTH_OPTIONS = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

interface Step3Props {
  data: CVData;
  onChange: (updater: Partial<CVData>) => void;
}

export const Step3Experience: React.FC<Step3Props> = ({ data, onChange }) => {
  const taskOptions = TASK_TRANSLATIONS[data.rubro] || TASK_TRANSLATIONS.otros;

  const addExperience = () => {
    const newExp: WorkExperience = {
      id: createId(),
      role: '',
      place: '',
      startYear: '',
      endYear: '',
      isCurrent: false,
      selectedTasks: [],
      extraTask: '',
    };
    onChange({
      noFormalExperience: false,
      experiences: [...data.experiences, newExp],
    });
  };

  const updateExperience = (id: string, patch: Partial<WorkExperience>) => {
    onChange({
      experiences: data.experiences.map((exp) => (exp.id === id ? { ...exp, ...patch } : exp)),
    });
  };

  const removeExperience = (id: string) => {
    onChange({
      experiences: data.experiences.filter((exp) => exp.id !== id),
    });
  };

  const toggleTask = (expId: string, chip: string) => {
    const target = data.experiences.find((e) => e.id === expId);
    if (!target) return;
    const exists = target.selectedTasks.includes(chip);
    const nextTasks = exists
      ? target.selectedTasks.filter((t) => t !== chip)
      : [...target.selectedTasks, chip];
    updateExperience(expId, { selectedTasks: nextTasks });
  };

  return (
    <div className="space-y-5">
      <button
        type="button"
        aria-pressed={data.noFormalExperience}
        onClick={() => onChange({ noFormalExperience: !data.noFormalExperience })}
        className={`btn ${
          data.noFormalExperience ? 'btn-primary' : 'btn-outline btn-primary'
        } btn-block justify-start text-left min-h-[56px] px-4 py-3 text-base font-bold`}
      >
        {data.noFormalExperience && (
          <span className="text-secondary" aria-hidden="true">
            ✓
          </span>
        )}
        <span>Busco mi primer empleo formal</span>
      </button>

      {data.noFormalExperience && (
        <div className="card card-border border-base-300 bg-base-200/60">
          <div className="card-body p-4 gap-3">
            <div>
              <p className="font-bold text-base text-accent">
                Trabajos independientes, oficios o tareas comunitarias <FieldTag variant="optional" />
              </p>
              <p className="text-sm text-neutral">
                Elegí las tareas que ya sabés hacer para sumarlas a tu experiencia:
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                'Atención al público y ventas',
                'Limpieza y mantenimiento',
                'Cuidado de niños o adultos mayores',
                'Cocina y elaboración de alimentos',
                'Albañilería, pintura o reparaciones',
                'Reparto y mensajería',
                'Colaboración en comedor o club barrial',
              ].map((task) => {
                const selected = (data.independentTasks || []).includes(task);
                return (
                  <button
                    key={task}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      const current = data.independentTasks || [];
                      onChange({
                        independentTasks: selected
                          ? current.filter((t) => t !== task)
                          : [...current, task],
                      });
                    }}
                    className={`btn ${
                      selected ? 'btn-primary' : 'btn-outline btn-primary'
                    } min-h-[44px] px-3 py-2 text-left text-base font-bold leading-snug`}
                  >
                    {selected && (
                      <span className="text-secondary" aria-hidden="true">
                        ✓
                      </span>
                    )}
                    <span>{task}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {!data.noFormalExperience && (
        <div className="space-y-6">
          {data.experiences.map((exp, index) => (
            <div key={exp.id} className="card card-border border-base-300 bg-base-100">
              <div className="card-body p-4 gap-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="card-title font-extrabold text-lg text-accent">
                    Trabajo #{index + 1}
                  </h2>
                  <button
                    type="button"
                    onClick={() => removeExperience(exp.id)}
                    className="btn btn-ghost min-h-[44px] px-3 border border-base-300 text-base font-bold shrink-0"
                  >
                    Quitar
                  </button>
                </div>

                <fieldset className="fieldset p-0">
                  <label className="fieldset-legend text-base font-bold text-base-content pb-1">
                    Puesto o tipo de trabajo
                  </label>
                  <input
                    type="text"
                    value={exp.role}
                    onChange={(e) => updateExperience(exp.id, { role: e.target.value })}
                    placeholder="Ej: Vendedor, Ayudante de cocina"
                    className="input input-primary w-full min-h-[52px] text-base"
                  />
                </fieldset>

                <fieldset className="fieldset p-0">
                  <label className="fieldset-legend text-base font-bold text-base-content pb-1">
                    Lugar o "Trabajo independiente / Por cuenta propia"
                  </label>
                  <input
                    type="text"
                    value={exp.place}
                    onChange={(e) => updateExperience(exp.id, { place: e.target.value })}
                    placeholder="Ej: Almacén Don José / Por cuenta propia"
                    className="input input-primary w-full min-h-[52px] text-base"
                  />
                </fieldset>

                <div className="grid grid-cols-2 gap-3">
                  <fieldset className="fieldset p-0 min-w-0">
                    <label className="fieldset-legend text-base font-bold text-base-content pb-1">
                      Año inicio
                    </label>
                    <select
                      value={exp.startYear}
                      onChange={(e) => updateExperience(exp.id, { startYear: e.target.value })}
                      className="select select-primary w-full min-w-0 min-h-[52px] text-base"
                    >
                      <option value="">Elegir año</option>
                      {YEAR_OPTIONS.map((year) => (
                        <option key={year} value={year}>
                          {year}
                        </option>
                      ))}
                    </select>
                  </fieldset>
                  <fieldset className="fieldset p-0 min-w-0">
                    <label className="fieldset-legend text-base font-bold text-base-content pb-1">
                      Mes inicio
                    </label>
                    <select
                      value={exp.startMonth || ''}
                      onChange={(e) => updateExperience(exp.id, { startMonth: e.target.value })}
                      className="select select-primary w-full min-w-0 min-h-[52px] text-base"
                    >
                      <option value="">Elegir mes</option>
                      {MONTH_OPTIONS.map((month) => (
                        <option key={month} value={month}>
                          {month}
                        </option>
                      ))}
                    </select>
                  </fieldset>
                  <fieldset className="fieldset p-0 min-w-0">
                    <label className="fieldset-legend text-base font-bold text-base-content pb-1">
                      Año fin
                    </label>
                    <select
                      disabled={exp.isCurrent}
                      value={exp.isCurrent ? '' : exp.endYear}
                      onChange={(e) => updateExperience(exp.id, { endYear: e.target.value })}
                      className="select select-primary w-full min-w-0 min-h-[52px] text-base"
                    >
                      <option value="">{exp.isCurrent ? 'Actualidad' : 'Elegir año'}</option>
                      {YEAR_OPTIONS.map((year) => (
                        <option key={year} value={year}>
                          {year}
                        </option>
                      ))}
                    </select>
                  </fieldset>
                  <fieldset className="fieldset p-0 min-w-0">
                    <label className="fieldset-legend text-base font-bold text-base-content pb-1">
                      Mes fin
                    </label>
                    <select
                      disabled={exp.isCurrent}
                      value={exp.isCurrent ? '' : exp.endMonth || ''}
                      onChange={(e) => updateExperience(exp.id, { endMonth: e.target.value })}
                      className="select select-primary w-full min-w-0 min-h-[52px] text-base"
                    >
                      <option value="">{exp.isCurrent ? '-' : 'Elegir mes'}</option>
                      {MONTH_OPTIONS.map((month) => (
                        <option key={month} value={month}>
                          {month}
                        </option>
                      ))}
                    </select>
                  </fieldset>
                </div>

                <button
                  type="button"
                  aria-pressed={exp.isCurrent}
                  onClick={() => updateExperience(exp.id, { isCurrent: !exp.isCurrent })}
                  className={`btn ${
                    exp.isCurrent ? 'btn-primary' : 'btn-outline btn-primary'
                  } btn-block min-h-[48px] py-2 text-base font-bold`}
                >
                  {exp.isCurrent && (
                    <span className="text-secondary" aria-hidden="true">
                      ✓
                    </span>
                  )}
                  <span>Sigo trabajando acá (Actualidad)</span>
                </button>

                <div>
                  <p className="font-bold mb-2">¿Qué hacías? Tocá las opciones:</p>
                  <div className="flex flex-wrap gap-2">
                    {taskOptions.map((item) => {
                      const selected = exp.selectedTasks.includes(item.chip);
                      return (
                        <button
                          key={item.chip}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => toggleTask(exp.id, item.chip)}
                          className={`btn ${
                            selected ? 'btn-primary' : 'btn-outline btn-primary'
                          } min-h-[48px] px-3 py-2 text-left text-base font-bold leading-snug`}
                        >
                          {selected && (
                            <span className="text-secondary" aria-hidden="true">
                              ✓
                            </span>
                          )}
                          <span>{item.chip}</span>
                        </button>
                      );
                    })}
                    {exp.selectedTasks
                      .filter((chip) => !taskOptions.some((item) => item.chip === chip))
                      .map((chip) => (
                        <button
                          key={chip}
                          type="button"
                          aria-pressed
                          onClick={() => toggleTask(exp.id, chip)}
                          className="btn btn-primary min-h-[48px] px-3 py-2 text-left text-base font-bold leading-snug"
                        >
                          <span className="text-secondary" aria-hidden="true">
                            ✓
                          </span>
                          <span>{chip}</span>
                        </button>
                      ))}
                  </div>

                  {exp.selectedTasks.length > 0 && (
                    <div className="card card-border border-base-300 border-l-4 border-l-secondary bg-base-200/60 mt-3">
                      <div className="card-body p-3 gap-1">
                        <p className="text-sm font-bold text-accent">
                          Así se va a escribir en tu CV:
                        </p>
                        <ul className="list-disc pl-5 text-base space-y-1">
                          {exp.selectedTasks.map((chip) => (
                            <li key={chip}>{translateTaskChip(data.rubro, chip)}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>

                <fieldset className="fieldset p-0">
                  <label className="fieldset-legend text-base font-bold text-base-content pb-1">
                    Otra tarea, herramienta o logro <FieldTag variant="optional" />
                  </label>
                  <input
                    type="text"
                    value={exp.extraTask}
                    onChange={(e) => updateExperience(exp.id, { extraTask: e.target.value })}
                    placeholder="Ej: Atendía ~60 clientes por turno y cerraba caja en Posnet"
                    className="input input-primary w-full min-h-[52px] text-base"
                  />
                </fieldset>
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={addExperience}
            className="btn btn-dash btn-primary btn-block min-h-[56px] py-3 text-base font-extrabold bg-base-200/60"
          >
            + Agregar {data.experiences.length > 0 ? 'otro trabajo' : 'un trabajo'}
          </button>
        </div>
      )}
    </div>
  );
};
