import React from 'react';
import { CVData, Course, EducationLevel, EducationStatus } from '../types/cv';

interface Step4Props {
  data: CVData;
  onChange: (updater: Partial<CVData>) => void;
}

const LEVELS: EducationLevel[] = ['Primario', 'Secundario', 'Terciario', 'Universitario'];
const STATUSES: EducationStatus[] = ['Completo', 'En curso', 'Incompleto'];

export const Step4Education: React.FC<Step4Props> = ({ data, onChange }) => {
  const addCourse = () => {
    const newCourse: Course = {
      id: String(Date.now()),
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
                onClick={() => onChange({ educationLevel: level })}
                className={`min-h-[48px] px-3 py-2 font-bold border-2 border-black rounded-lg text-sm sm:text-base ${
                  selected ? 'bg-black text-white' : 'bg-white text-black'
                }`}
              >
                {selected ? '✓ ' : ''}
                {level}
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
                onClick={() => onChange({ educationStatus: status })}
                className={`min-h-[48px] px-3 py-2 font-bold border-2 border-black rounded-lg text-sm sm:text-base ${
                  selected ? 'bg-black text-white' : 'bg-white text-black'
                }`}
              >
                {selected ? '✓ ' : ''}
                {status}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <div>
            <label htmlFor="educationInstitution" className="block font-bold mb-1">
              Escuela o institución
            </label>
            <input
              id="educationInstitution"
              type="text"
              value={data.educationInstitution}
              onChange={(e) => onChange({ educationInstitution: e.target.value })}
              placeholder="Ej: Esc. N° 4-001 / UNCuyo"
              className="w-full min-h-[52px] px-3 py-2 border-2 border-black rounded-lg bg-white text-black"
            />
          </div>
          <div>
            <label htmlFor="educationYear" className="block font-bold mb-1">
              Año de egreso o cursado
            </label>
            <input
              id="educationYear"
              type="text"
              inputMode="numeric"
              value={data.educationYear}
              onChange={(e) => onChange({ educationYear: e.target.value })}
              placeholder="Ej: 2021"
              className="w-full min-h-[52px] px-3 py-2 border-2 border-black rounded-lg bg-white text-black"
            />
          </div>
        </div>
      </div>

      <div className="space-y-4 pt-2 border-t-2 border-black">
        <div>
          <h2 className="font-extrabold text-lg">Cursos de oficios o capacitaciones</h2>
          <p className="text-base">Ej: CCT, talleres municipales, cursos cortos.</p>
        </div>

        {data.courses.map((course, idx) => (
          <div key={course.id} className="border-2 border-black rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold">Curso #{idx + 1}</span>
              <button
                type="button"
                onClick={() => removeCourse(course.id)}
                className="px-3 py-1 border-2 border-black rounded-lg font-bold text-base"
              >
                Quitar
              </button>
            </div>
            <div>
              <label className="block font-bold mb-1">Nombre del curso</label>
              <input
                type="text"
                value={course.name}
                onChange={(e) => updateCourse(course.id, { name: e.target.value })}
                placeholder="Ej: Electricidad domiciliaria"
                className="w-full min-h-[52px] px-3 py-2 border-2 border-black rounded-lg bg-white text-black"
              />
            </div>
            <div>
              <label className="block font-bold mb-1">Institución o lugar</label>
              <input
                type="text"
                value={course.institution}
                onChange={(e) => updateCourse(course.id, { institution: e.target.value })}
                placeholder="Ej: CCT N° 6-001 / Municipalidad"
                className="w-full min-h-[52px] px-3 py-2 border-2 border-black rounded-lg bg-white text-black"
              />
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={addCourse}
          className="w-full min-h-[56px] px-4 py-3 border-2 border-black bg-white text-black font-extrabold rounded-lg active:bg-neutral-200"
        >
          + Agregar un curso o taller
        </button>
      </div>

      <div className="space-y-4 pt-2 border-t-2 border-black">
        <div>
          <h2 className="font-extrabold text-lg">Idiomas</h2>
          <p className="text-base">Ej: Español nativo, Inglés básico, Portugués.</p>
        </div>

        {data.languages.map((lang, idx) => {
          const isPreset = lang.language === 'Inglés' || lang.language === 'Portugués';
          const isOther = !isPreset && lang.language !== '';
          return (
            <div key={lang.id} className="border-2 border-black rounded-lg p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold">Idioma #{idx + 1}</span>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      languages: data.languages.filter((item) => item.id !== lang.id),
                    })
                  }
                  className="px-3 py-1 border-2 border-black rounded-lg font-bold text-base"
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
                        onClick={() =>
                          onChange({
                            languages: data.languages.map((item) =>
                              item.id === lang.id ? { ...item, language: preset } : item
                            ),
                          })
                        }
                        className={`min-h-[44px] px-4 py-2 font-bold border-2 border-black rounded-lg ${
                          selected ? 'bg-black text-white' : 'bg-white text-black'
                        }`}
                      >
                        {selected ? '✓ ' : ''}
                        {preset}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        languages: data.languages.map((item) =>
                          item.id === lang.id
                            ? { ...item, language: isOther ? item.language : 'Otro' }
                            : item
                        ),
                      })
                    }
                    className={`min-h-[44px] px-4 py-2 font-bold border-2 border-black rounded-lg ${
                      isOther ? 'bg-black text-white' : 'bg-white text-black'
                    }`}
                  >
                    {isOther ? '✓ ' : ''}
                    Otro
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
                    className="mt-2 w-full min-h-[48px] px-3 py-2 border-2 border-black rounded-lg bg-white text-black"
                  />
                )}
              </div>

              <div>
                <label className="block font-bold mb-1.5">Nivel</label>
                <div className="flex flex-wrap gap-2">
                  {['Básico', 'Intermedio', 'Avanzado', 'Nativo'].map((lvl) => {
                    const selected = lang.level === lvl;
                    return (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() =>
                          onChange({
                            languages: data.languages.map((item) =>
                              item.id === lang.id ? { ...item, level: lvl } : item
                            ),
                          })
                        }
                        className={`min-h-[44px] px-3 py-2 font-bold border-2 border-black rounded-lg ${
                          selected ? 'bg-black text-white' : 'bg-white text-black'
                        }`}
                      >
                        {selected ? '✓ ' : ''}
                        {lvl}
                      </button>
                    );
                  })}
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
                  id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
                  language: '',
                  level: '',
                },
              ],
            })
          }
          className="w-full min-h-[56px] px-4 py-3 border-2 border-black bg-white text-black font-extrabold rounded-lg active:bg-neutral-200"
        >
          + Agregar idioma
        </button>
      </div>
    </div>
  );
};
