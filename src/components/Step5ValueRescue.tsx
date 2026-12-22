import React from 'react';
import { CVData, LicenseCategory, MobilityType } from '../types/cv';
import { DIGITAL_TOOLS_OPTIONS } from '../data/mendozaData';
import { normalizePhoneDisplay } from '../utils/formatters';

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
  <div className="border-2 border-black rounded-lg p-4">
    <p className="font-bold mb-3">{question}</p>
    <div className="grid grid-cols-2 gap-3">
      <button
        type="button"
        onClick={() => onSelect(true)}
        className={`min-h-[52px] font-extrabold border-2 border-black rounded-lg ${
          value === true ? 'bg-black text-white' : 'bg-white text-black'
        }`}
      >
        {value === true ? '✓ ' : ''}Sí
      </button>
      <button
        type="button"
        onClick={() => onSelect(false)}
        className={`min-h-[52px] font-extrabold border-2 border-black rounded-lg ${
          value === false ? 'bg-black text-white' : 'bg-white text-black'
        }`}
      >
        {value === false ? '✓ ' : ''}No
      </button>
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

      <div className="border-2 border-black rounded-lg p-4">
        <p className="font-bold mb-2">Turnos en los que podés trabajar</p>
        <div className="flex flex-wrap gap-2">
          {['Mañana', 'Tarde', 'Noche'].map((shift) => {
            const selected = (data.preferredShifts || []).includes(shift);
            return (
              <button
                key={shift}
                type="button"
                onClick={() => {
                  const current = data.preferredShifts || [];
                  onChange({
                    preferredShifts: selected
                      ? current.filter((s) => s !== shift)
                      : [...current, shift],
                  });
                }}
                className={`min-h-[48px] px-4 py-2 font-bold border-2 border-black rounded-lg ${
                  selected ? 'bg-black text-white' : 'bg-white text-black'
                }`}
              >
                {selected ? '✓ ' : ''}
                {shift}
              </button>
            );
          })}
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
          <div className="border-2 border-black rounded-lg p-4">
            <p className="font-bold mb-2">Categoría del carnet:</p>
            <div className="grid grid-cols-3 gap-2">
              {(['Moto', 'Auto', 'Profesional'] as LicenseCategory[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onChange({ licenseCategory: cat })}
                  className={`min-h-[48px] font-bold border-2 border-black rounded-lg ${
                    data.licenseCategory === cat ? 'bg-black text-white' : 'bg-white text-black'
                  }`}
                >
                  {cat}
                </button>
              ))}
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
          <div className="border-2 border-black rounded-lg p-4">
            <p className="font-bold mb-2">¿Qué movilidad tenés?</p>
            <div className="grid grid-cols-3 gap-2">
              {(['Bici', 'Moto', 'Auto'] as MobilityType[]).map((mob) => (
                <button
                  key={mob}
                  type="button"
                  onClick={() => onChange({ mobilityType: mob })}
                  className={`min-h-[48px] font-bold border-2 border-black rounded-lg ${
                    data.mobilityType === mob ? 'bg-black text-white' : 'bg-white text-black'
                  }`}
                >
                  {mob}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <YesNoQuestion
        question="¿Tenés curso de Manipulación de Alimentos o Libreta Sanitaria?"
        value={data.hasFoodHandling}
        onSelect={(val) => onChange({ hasFoodHandling: val })}
      />

      <div className="border-2 border-black rounded-lg p-4">
        <p className="font-bold mb-2">¿Usás herramientas digitales?</p>
        <div className="flex flex-wrap gap-2">
          {DIGITAL_TOOLS_OPTIONS.map((tool) => {
            const selected = data.digitalTools.includes(tool);
            return (
              <button
                key={tool}
                type="button"
                onClick={() => toggleDigitalTool(tool)}
                className={`min-h-[48px] px-3 py-2 font-bold border-2 border-black rounded-lg ${
                  selected ? 'bg-black text-white' : 'bg-white text-black'
                }`}
              >
                {selected ? '✓ ' : ''}
                {tool}
              </button>
            );
          })}
        </div>
      </div>

      <div className="border-2 border-black rounded-lg p-4 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <p className="font-extrabold">Referencias comprobables</p>
            <p className="text-sm">Personas que puedan recomendar tu trabajo (ex encargado, cliente).</p>
          </div>
          <button
            type="button"
            onClick={() =>
              onChange({
                references: [
                  ...data.references,
                  { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, name: '', relation: '', phone: '' },
                ],
              })
            }
            className="min-h-[44px] px-3 py-2 font-bold border-2 border-black rounded-lg bg-black text-white shrink-0"
          >
            + Agregar
          </button>
        </div>

        {data.references.length === 0 ? (
          <p className="text-sm text-neutral-600">
            No agregaste referencias todavía. Tocá "+ Agregar" si querés incluir una o más.
          </p>
        ) : (
          <div className="space-y-4">
            {data.references.map((ref, idx) => (
              <div key={ref.id} className="border-2 border-neutral-300 rounded-lg p-3 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm">Referencia #{idx + 1}</span>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        references: data.references.filter((item) => item.id !== ref.id),
                      })
                    }
                    className="px-2.5 py-1 text-sm font-bold border-2 border-black rounded-lg bg-white text-black"
                  >
                    Quitar
                  </button>
                </div>
                <div>
                  <label className="block font-bold mb-1">Nombre</label>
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
                    className="w-full min-h-[52px] px-3 py-2 border-2 border-black rounded-lg bg-white text-black"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Relación</label>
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
                    className="w-full min-h-[52px] px-3 py-2 border-2 border-black rounded-lg bg-white text-black"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">Teléfono</label>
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
                    className="w-full min-h-[52px] px-3 py-2 border-2 border-black rounded-lg bg-white text-black"
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
