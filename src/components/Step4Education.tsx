import React from 'react';
import { CVData, Course, EducationLevel, EducationStatus, LanguageSkill } from '../types/cv';
import { createId } from '../utils/formatters';
import { FieldTag } from './FieldTag';

interface Step4Props {
  data: CVData;
  onChange: (updater: Partial<CVData>) => void;
  showErrors?: boolean;
}

const LEVELS: EducationLevel[] = ['Primario', 'Secundario', 'Terciario', 'Universitario'];
const STATUSES: EducationStatus[] = ['Completo', 'En curso', 'Incompleto'];
const YEAR_META: Record<EducationStatus, { label: string; placeholder: string }> = {
  Completo: { label: 'Año de egreso', placeholder: 'Ej: 2021' },
  'En curso': { label: 'Año de inicio de cursado', placeholder: 'Ej: 2026' },
  Incompleto: { label: 'Último año cursado', placeholder: 'Ej: 2019' },
};

export function isLanguageMissingLevel(lang: LanguageSkill): boolean {
  const name = lang.language.trim();
  return name !== '' && name !== 'Otro' && !lang.level.trim();
}

export const Step4Education: React.FC<Step4Props> = ({ data, onChange, showErrors = false }) => {
  const isHigherEdu =
    data.educationLevel === 'Terciario' || data.educationLevel === 'Universitario';
  const yearMeta = YEAR_META[data.educationStatus] || YEAR_META.Completo;
  const addCourse = () => {
    const newCourse: Course = {
      id: createId(),
      name: '',
      institution: '',
    };
    onChange({ courses: [...data.courses, newCourse] });
  };

  const updateCourse = (id: string, patch: Partial<Course>) => {
    onChange({
      courses: data.courses.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    });
  };

  const removeCourse = (id: string) => {
    onChange({
      courses: data.courses.filter((c) => c.id !== id),
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="font-bold mb-2">Nivel educativo alcanzado:</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {LEVELS.map((level) => {
            const selected = data.educationLevel === level;
            return (
              <button
                key={level}
                type="button"
                aria-pressed={selected}
                onClick={() => onChange({ educationLevel: level })}
                className={`btn ${
                  selected ? 'btn-primary' : 'btn-outline btn-primary'
                } min-h-[48px] px-3 py-2 text-sm sm:text-base font-bold`}
              >
                {selected && (
                  <span className="text-secondary" aria-hidden="true">
                    ✓
                  </span>
                )}
                <span>{level}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="font-bold mb-2">Estado:</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {STATUSES.map((status) => {
            const selected = data.educationStatus === status;
            return (
              <button
                key={status}
                type="button"
                aria-pressed={selected}
                onClick={() => onChange({ educationStatus: status })}
                className={`btn ${
                  selected ? 'btn-primary' : 'btn-outline btn-primary'
                } min-h-[48px] px-3 py-2 text-sm sm:text-base font-bold`}
              >
                {selected && (
                  <span className="text-secondary" aria-hidden="true">
                    ✓
                  </span>
                )}
                <span>{status}</span>
              </button>
            );
          })}
        </div>

        {isHigherEdu && (
          <fieldset className="fieldset p-0 pt-3">
            <label
              htmlFor="educationCareer"
              className="fieldset-legend text-base font-bold text-base-content pb-1"
            >
              Carrera <FieldTag variant="optional" />
            </label>
            <input
              id="educationCareer"
              type="text"
              value={data.educationCareer}
              onChange={(e) => onChange({ educationCareer: e.target.value })}
              placeholder={
                data.educationLevel === 'Terciario'
                  ? 'Ej: Enfermería, Tecnicatura en Administración'
                  : 'Ej: Abogacía, Lic. en Administración'
              }
              className="input input-primary w-full min-h-[52px] text-base"
            />
          </fieldset>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] sm:items-end gap-3 pt-3">
          <fieldset className="fieldset p-0 min-w-0">
            <label htmlFor="educationInstitution" className="fieldset-legend text-base font-bold text-base-content pb-1">
              {isHigherEdu ? 'Universidad o institución' : 'Escuela'} <FieldTag variant="optional" />
            </label>
            <input
              id="educationInstitution"
              type="text"
              value={data.educationInstitution}
              onChange={(e) => onChange({ educationInstitution: e.target.value })}
              placeholder="Ej: Esc. N° 4-001 / UNCuyo"
              className="input input-primary w-full min-w-0 min-h-[52px] text-base"
            />
          </fieldset>
          <fieldset className="fieldset p-0 min-w-0">
            <label htmlFor="educationYear" className="fieldset-legend text-base font-bold text-base-content pb-1">
              {yearMeta.label} <FieldTag variant="optional" />
            </label>
            <input
              id="educationYear"
              type="text"
              inputMode="numeric"
              value={data.educationYear}
              onChange={(e) => onChange({ educationYear: e.target.value })}
              placeholder={yearMeta.placeholder}
              className="input input-primary w-36 max-w-full min-h-[52px] text-base"
            />
          </fieldset>
        </div>
      </div>

      <div className="divider my-0" />

      <div className="space-y-4">
        <div>
          <h2 className="font-extrabold text-lg text-accent">
            Cursos de oficios o capacitaciones <FieldTag variant="optional" />
          </h2>
          <p className="text-base text-neutral">Ej: CCT, talleres municipales, cursos cortos.</p>
        </div>

        {data.courses.map((course, idx) => (
          <div key={course.id} className="card card-border border-base-300 bg-base-100">
            <div className="card-body p-4 gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-accent">Curso #{idx + 1}</span>
                <button
                  type="button"
                  onClick={() => removeCourse(course.id)}
                  className="btn btn-ghost min-h-[44px] px-3 border border-base-300 text-base font-bold shrink-0"
                >
                  Quitar
                </button>
              </div>
              <fieldset className="fieldset p-0">
                <label className="fieldset-legend text-base font-bold text-base-content pb-1">
                  Nombre del curso
                </label>
                <input
                  type="text"
                  value={course.name}
                  onChange={(e) => updateCourse(course.id, { name: e.target.value })}
                  placeholder="Ej: Electricidad domiciliaria"
                  className="input input-primary w-full min-h-[52px] text-base"
                />
              </fieldset>
              <fieldset className="fieldset p-0">
                <label className="fieldset-legend text-base font-bold text-base-content pb-1">
                  Institución o lugar
                </label>
                <input
                  type="text"
                  value={course.institution}
                  onChange={(e) => updateCourse(course.id, { institution: e.target.value })}
                  placeholder="Ej: CCT N° 6-001 / Municipalidad"
                  className="input input-primary w-full min-h-[52px] text-base"
                />
              </fieldset>
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={addCourse}
          className="btn btn-dash btn-primary btn-block min-h-[56px] py-3 text-base font-extrabold bg-base-200/60"
        >
          + Agregar un curso o taller
        </button>
      </div>

      <div className="divider my-0" />

      <div className="space-y-4">
        <div>
          <h2 className="font-extrabold text-lg text-accent">
            Idiomas <FieldTag variant="optional" />
          </h2>
          <p className="text-base text-neutral">Ej: Español nativo, Inglés básico, Portugués.</p>
        </div>

        {data.languages.map((lang, idx) => {
          const isPreset = lang.language === 'Inglés' || lang.language === 'Portugués';
          const isOther = !isPreset && lang.language !== '';
          const missingLevel = isLanguageMissingLevel(lang);
          const showLevelError = showErrors && missingLevel;
          const levelLabelId = `lang-level-label-${lang.id}`;
          const levelErrorId = `lang-level-error-${lang.id}`;
          return (
            <div
              key={lang.id}
              data-language-error={missingLevel ? 'true' : undefined}
              className={`card card-border ${
                showLevelError ? 'border-2 border-error' : 'border-base-300'
              } bg-base-100`}
            >
              <div className="card-body p-4 gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-accent">Idioma #{idx + 1}</span>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        languages: data.languages.filter((item) => item.id !== lang.id),
                      })
                    }
                    className="btn btn-ghost min-h-[44px] px-3 border border-base-300 text-base font-bold shrink-0"
                  >
                    Quitar
                  </button>
                </div>

                <div>
                  <label className="block font-bold mb-1.5">Idioma</label>
                  <div className="flex flex-wrap gap-2">
                    {['Inglés', 'Portugués'].map((preset) => {
                      const selected = lang.language === preset;
                      return (
                        <button
                          key={preset}
                          type="button"
                          aria-pressed={selected}
                          onClick={() =>
                            onChange({
                              languages: data.languages.map((item) =>
                                item.id === lang.id ? { ...item, language: preset } : item
                              ),
                            })
                          }
                          className={`btn ${
                            selected ? 'btn-primary' : 'btn-outline btn-primary'
                          } min-h-[44px] px-4 py-2 text-base font-bold`}
                        >
                          {selected && (
                            <span className="text-secondary" aria-hidden="true">
                              ✓
                            </span>
                          )}
                          <span>{preset}</span>
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      aria-pressed={isOther}
                      onClick={() =>
                        onChange({
                          languages: data.languages.map((item) =>
                            item.id === lang.id
                              ? { ...item, language: isOther ? item.language : 'Otro' }
                              : item
                          ),
                        })
                      }
                      className={`btn ${
                        isOther ? 'btn-primary' : 'btn-outline btn-primary'
                      } min-h-[44px] px-4 py-2 text-base font-bold`}
                    >
                      {isOther && (
                        <span className="text-secondary" aria-hidden="true">
                          ✓
                        </span>
                      )}
                      <span>Otro</span>
                    </button>
                  </div>

                  {isOther && (
                    <input
                      type="text"
                      value={lang.language === 'Otro' ? '' : lang.language}
                      onChange={(e) =>
                        onChange({
                          languages: data.languages.map((item) =>
                            item.id === lang.id ? { ...item, language: e.target.value || 'Otro' } : item
                          ),
                        })
                      }
                      placeholder="Escribí el idioma (ej: Italiano, Francés)"
                      className="input input-primary mt-2 w-full min-h-[48px] text-base"
                    />
                  )}
                </div>

                <div>
                  <span id={levelLabelId} className="block font-bold mb-1.5">
                    Nivel <FieldTag variant="required" />
                  </span>
                  <div
                    role="group"
                    aria-labelledby={levelLabelId}
                    aria-describedby={showLevelError ? levelErrorId : undefined}
                    className="flex flex-wrap gap-2"
                  >
                    {['Básico', 'Intermedio', 'Avanzado', 'Nativo'].map((lvl) => {
                      const selected = lang.level === lvl;
                      return (
                        <button
                          key={lvl}
                          type="button"
                          aria-pressed={selected}
                          onClick={() =>
                            onChange({
                              languages: data.languages.map((item) =>
                                item.id === lang.id ? { ...item, level: lvl } : item
                              ),
                            })
                          }
                          className={`btn ${
                            selected ? 'btn-primary' : 'btn-outline btn-primary'
                          } min-h-[44px] px-3 py-2 text-base font-bold`}
                        >
                          {selected && (
                            <span className="text-secondary" aria-hidden="true">
                              ✓
                            </span>
                          )}
                          <span>{lvl}</span>
                        </button>
                      );
                    })}
                  </div>
                  {showLevelError && (
                    <p id={levelErrorId} role="alert" className="mt-2 text-sm font-bold text-error">
                      Elegí un nivel para este idioma antes de continuar.
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        <button
          type="button"
          onClick={() =>
            onChange({
              languages: [
                ...data.languages,
                {
                  id: createId(),
                  language: '',
                  level: '',
                },
              ],
            })
          }
          className="btn btn-dash btn-primary btn-block min-h-[56px] py-3 text-base font-extrabold bg-base-200/60"
        >
          + Agregar idioma
        </button>
      </div>
    </div>
  );
};
