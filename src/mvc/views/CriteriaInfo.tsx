import data from '../../data/criteria.json'
import type { CriteriaDoc } from '../models/Domain'

export default function CriteriaInfo() {
  const doc = data as CriteriaDoc

  return (
    <section className="mb-6 rounded-2xl border bg-white p-4 shadow-sm">
      <h2 className="mb-2 text-lg font-semibold">Criterios, métricas, escalas y pesos</h2>

      {doc.sections.map((sec) => (
        <div key={sec.id} className="mb-4">
          <h3 className="mb-2 font-medium">{sec.label}</h3>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {sec.items.map((c) => (
              <div key={c.id} className="rounded-xl border p-3">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{c.criterion}</span>
                  <span className="text-sm text-gray-600">Peso: {c.weightPercent}%</span>
                </div>
                <p className="mt-1 text-sm text-gray-700">{c.metric}</p>
                <pre className="mt-1 whitespace-pre-wrap text-xs text-gray-600">
                  {c.scale.join('\n')}
                </pre>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}
