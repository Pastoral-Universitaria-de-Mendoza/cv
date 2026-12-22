import React from 'react';
import { CVData, WorkExperience } from '../types/cv';
import { TASK_TRANSLATIONS, translateTaskChip } from '../data/mendozaData';

interface Step3Props {
  data: CVData;
  onChange: (updater: Partial<CVData>) => void;
}

export const Step3Experience: React.FC<Step3Props> = ({ data, onChange }) => {
  const taskOptions = TASK_TRANSLATIONS[data.rubro] || TASK_TRANSLATIONS.otros;

  const addExperience = () => {
    const newExp: WorkExperience = {
      id: String(Date.now()),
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
        onClick={() => onChange({ noFormalExperience: !data.noFormalExperience })}
        className={`w-full min-h-[56px] px-4 py-3 text-left font-bold border-2 border-black rounded-lg ${
          data.noFormalExperience ? 'bg-black text-white' : 'bg-white text-black'
        }`}
      >
        {data.noFormalExperience ? '✓ ' : ''}
        Busco mi primer empleo formal
      </button>

      {data.noFormalExperience && (
        <div className="border-2 border-black rounded-lg p-4 space-y-3">
          <div>
            <p className="font-bold text-base">
              Trabajos independientes, oficios o tareas comunitarias (opcional)
            </p>
            <p className="text-sm">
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
                  onClick={() => {
                    const current = data.independentTasks || [];
                    onChange({
                      independentTasks: selected
                        ? current.filter((t) => t !== task)
                        : [...current, task],
                    });
                  }}
                  className={`min-h-[44px] px-3 py-2 font-bold border-2 border-black rounded-lg text-left ${
                    selected ? 'bg-black text-white' : 'bg-white text-black'
                  }`}
                >
                  {selected ? '✓ ' : ''}
                  {task}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {!data.noFormalExperience && (
        <div className="space-y-6">
          {data.experiences.map((exp, index) => (
            <div key={exp.id} className="border-2 border-black rounded-lg p-4 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-extrabold text-lg">Trabajo #{index + 1}</h2>
                <button
                  type="button"
                  onClick={() => removeExperience(exp.id)}
                  className="px-3 py-1 border-2 border-black rounded-lg font-bold text-base"
                >
                  Quitar
                </button>
              </div>

              <div>
                <label className="block font-bold mb-1">Puesto o tipo de trabajo</label>
                <input
                  type="text"
                  value={exp.role}
                  onChange={(e) => updateExperience(exp.id, { role: e.target.value })}
                  placeholder="Ej: Vendedor, Ayudante de cocina"
                  className="w-full min-h-[52px] px-3 py-2 border-2 border-black rounded-lg bg-white text-black"
                />
              </div>

              <div>
                <label className="block font-bold mb-1">Lugar o "Trabajo independiente / Por cuenta propia"</label>
                <input
                  type="text"
                  value={exp.place}
                  onChange={(e) => updateExperience(exp.id, { place: e.target.value })}
                  placeholder="Ej: Almacén Don José / Por cuenta propia"
                  className="w-full min-h-[52px] px-3 py-2 border-2 border-black rounded-lg bg-white text-black"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">Año inicio</label>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={exp.startYear}
                    onChange={(e) => updateExperience(exp.id, { startYear: e.target.value })}
                    placeholder="Ej: 2022"
                    className="w-full min-h-[52px] px-3 py-2 border-2 border-black rounded-lg bg-white text-black"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Mes inicio</label>
                  <input
                    type="text"
                    value={exp.startMonth || ''}
                    onChange={(e) => updateExperience(exp.id, { startMonth: e.target.value })}
                    placeholder="Ej: Ene"
                    className="w-full min-h-[52px] px-3 py-2 border-2 border-black rounded-lg bg-white text-black"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Año fin</label>
                  <input
                    type="text"
                    inputMode="numeric"
                    disabled={exp.isCurrent}
                    value={exp.isCurrent ? 'Actualidad' : exp.endYear}
                    onChange={(e) => updateExperience(exp.id, { endYear: e.target.value })}
                    placeholder="Ej: 2024"
                    className="w-full min-h-[52px] px-3 py-2 border-2 border-black rounded-lg bg-white text-black disabled:opacity-60"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Mes fin</label>
                  <input
                    type="text"
                    disabled={exp.isCurrent}
                    value={exp.isCurrent ? '' : exp.endMonth || ''}
                    onChange={(e) => updateExperience(exp.id, { endMonth: e.target.value })}
                    placeholder="Ej: Dic"
                    className="w-full min-h-[52px] px-3 py-2 border-2 border-black rounded-lg bg-white text-black disabled:opacity-60"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => updateExperience(exp.id, { isCurrent: !exp.isCurrent })}
                className={`w-full min-h-[48px] px-3 py-2 font-bold border-2 border-black rounded-lg ${
                  exp.isCurrent ? 'bg-black text-white' : 'bg-white text-black'
                }`}
              >
                {exp.isCurrent ? '✓ ' : ''}
                Sigo trabajando acá (Actualidad)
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
                        onClick={() => toggleTask(exp.id, item.chip)}
                        className={`min-h-[48px] px-3 py-2 font-bold border-2 border-black rounded-lg text-left ${
                          selected ? 'bg-black text-white' : 'bg-white text-black'
                        }`}
                      >
                        {selected ? '✓ ' : ''}
                        {item.chip}
                      </button>
                    );
                  })}
                </div>

                {exp.selectedTasks.length > 0 && (
                  <div className="mt-3 p-3 border-2 border-black rounded-lg">
                    <p className="text-sm font-bold mb-1">Así se va a escribir en tu CV:</p>
                    <ul className="list-disc pl-5 text-base space-y-1">
                      {exp.selectedTasks.map((chip) => (
                        <li key={chip}>{translateTaskChip(data.rubro, chip)}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div>
                <label className="block font-bold mb-1">Otra tarea extra</label>
                <input
                  type="text"
                  value={exp.extraTask}
                  onChange={(e) => updateExperience(exp.id, { extraTask: e.target.value })}
                  placeholder="Ej: Abría y cerraba el local"
                  className="w-full min-h-[52px] px-3 py-2 border-2 border-black rounded-lg bg-white text-black"
                />
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={addExperience}
            className="w-full min-h-[56px] px-4 py-3 border-2 border-black bg-white text-black font-extrabold rounded-lg active:bg-neutral-200"
          >
            + Agregar {data.experiences.length > 0 ? 'otro trabajo' : 'un trabajo'}
          </button>
        </div>
      )}
    </div>
  );
};
