import { useState } from 'react';
import doc from '../../data/criteria.json';
import type { CriteriaDoc, Section, Item } from '../models/Domain';
import { ResultModel, type Result } from '../models/ResultModel';
import { MetricFactory } from '../../core/factory/MetricFactory';
import { CalculatorController } from '../controllers/CalculatorController';

// Ayuda: calcula el % de una fila con (peso/5) * valor, validando 1..5.
function contribution(it: Item, raw: number | undefined) {
  const v = Number(raw ?? 0);
  if (!Number.isFinite(v) || v < 1 || v > 5) return 0;
  return (it.weightPercent / 5) * v;
}

// Ayuda: suma el % de una sección (lee los values actuales).
function sectionTotal(section: Section, values: Record<string, number>) {
  let sum = 0;
  for (const it of section.items) {
    sum += contribution(it, values[it.id]);
  }
  return sum;
}

// Fila de la tabla
// ...imports y helpers sin cambios...

function Row(props: {
  it: Item;
  value: number | undefined;
  onChange: (v: number) => void;
  error?: string;
}) {
  const { it, value, onChange, error } = props;
  const rowPercent = contribution(it, value);

  return (
    <tr className="row">
      <td className="td font-medium">{it.criterion}</td>
      <td className="td text-sm">{it.metric}</td>
      <td className="td text-sm whitespace-pre-line">{it.scale.join('\n')}</td>
      <td className="td text-center"><span className="badge">{it.weightPercent} %</span></td>
      <td className="td text-center">
        <select
          className={`select ${error ? 'border-bad' : ''}`}
          value={value ?? ''}
          onChange={(e) => onChange(Number(e.target.value))}
        >
          <option value="">—</option>
          {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
        </select>
        {error && <p className="mt-1 text-xs text-bad">{error}</p>}
      </td>
      <td className="td text-center">
        {rowPercent ? <span className="badge">{rowPercent.toFixed(0)} %</span> : '—'}
      </td>
    </tr>
  );
}

function SectionTable(props: {
  section: Section;
  values: Record<string, number>;
  setValue: (id: string, v: number) => void;
  errors: Record<string, string>;
}) {
  const { section, values, setValue, errors } = props;
  const subtotal = sectionTotal(section, values);

  return (
    <section className="card mb-6 p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-semibold">{section.label}</h2>
        <div className="text-sm text-muted">Subtotal: <span className="badge">{subtotal.toFixed(0)} %</span></div>
      </div>

      <div className="overflow-auto">
        <table className="table">
          <thead className="thead">
            <tr>
              <th className="th">CRITERIOS</th>
              <th className="th">MÉTRICA</th>
              <th className="th">ESCALA DE EVALUACIÓN</th>
              <th className="th text-center">PESO</th>
              <th className="th text-center">PUNTUACIÓN</th>
              <th className="th text-center">CALIDAD EN %</th>
            </tr>
          </thead>

          <tbody>
            {section.items.map((it) => (
              <Row
                key={it.id}
                it={it}
                value={values[it.id]}
                onChange={(v) => setValue(it.id, v)}
                error={errors[it.id]}
              />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function EvaluationPage() {
  // Datos del Excel en JSON
  const data = doc as CriteriaDoc;

  // Estado de puntuaciones: { claridad: 4, ... }
  const [values, setValues] = useState<Record<string, number>>({});

  // Estado de errores por fila: { claridad: "Debes seleccionar..." }
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Modelo + Controlador (demo simple, creados aquí)
  const model = new ResultModel();
  const controller = new CalculatorController(model, new MetricFactory());

  // Actualiza una puntuación (id = fila, v = 1..5)
  function setValue(id: string, v: number) {
    setValues((prev) => ({ ...prev, [id]: v }));
    // si corrige el error, lo quitamos
    setErrors((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  }

  // Total general = suma de todos los subtotales
  let totalGeneral = 0;
  for (const sec of data.sections) {
    totalGeneral += sectionTotal(sec, values);
  }

  // Al pulsar "Calcular"
  const [result, setResult] = useState<Result | null>(null);
  function handleCalculate() {
    const newErrors: Record<string, string> = {};
  
    for (const sec of data.sections) {
      for (const it of sec.items) {
        const v = values[it.id];
        if (!v || v < 1 || v > 5) {
          newErrors[it.id] = 'Debes seleccionar un número del 1 al 5';
        }
      }
    }
  
    setErrors(newErrors);
  
    if (Object.keys(newErrors).length > 0) {
      return; // detenemos el cálculo si hay errores
    }
  
    const r = controller.calculate(values);
    setResult(r);
  }
  

  return (
    <div className="space-y-4">
      {data.sections.map((sec) => (
        <SectionTable
          key={sec.id}
          section={sec}
          values={values}
          setValue={setValue}
          errors={errors} // si usas la validación
        />
      ))}

      <section className="card mb-4 flex items-center justify-between p-4">
        <div className="text-lg font-semibold">
          TOTAL GENERAL: <span className="badge">{totalGeneral.toFixed(0)} %</span>
        </div>
        <div className="flex gap-2">
          <button className="btn-ghost" onClick={() => setValues({})}>Limpiar</button>
          <button className="btn" onClick={handleCalculate}>Calcular</button>
        </div>
      </section>

      {result && (
        <section className="card p-4">
          <div className="text-xl font-semibold">Resultado</div>
          <p className="mt-1">
            Porcentaje total: <span className="badge">{result.percentage.toFixed(0)} %</span>
          </p>
          <p>
            Nivel: <span className="badge">{result.level}</span>
          </p>
        </section>
      )}
    </div>
  );
}
