import { useMemo, useState } from 'react'
import data from '../../data/criteria.json'
import type { CriteriaDoc } from '../models/Domain'

interface Props {
  onSubmit: (inputs: Record<string, number>) => void
}

export default function QualityForm({ onSubmit }: Props) {
  const doc = useMemo(() => data as CriteriaDoc, [])
  const items = doc.sections.flatMap((s) => s.items)

  const [values, setValues] = useState<Record<string, string>>(
    () => Object.fromEntries(items.map(i => [i.id, '']))
  )
  const [errors, setErrors] = useState<Record<string, string>>({})

  function handleChange(id: string, v: string) {
    setValues((s) => ({ ...s, [id]: v }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const parsed: Record<string, number> = {}
    const newErrors: Record<string, string> = {}

    for (const it of items) {
      const raw = values[it.id]
      if (raw === '' || raw == null) { newErrors[it.id] = 'Requerido'; continue }
      const num = Number(raw)
      if (!Number.isFinite(num)) { newErrors[it.id] = 'Debe ser numérico'; continue }
      if (num < 1 || num > 5) { newErrors[it.id] = '1 a 5'; continue }
      parsed[it.id] = num
    }

    setErrors(newErrors)
    if (Object.keys(newErrors).length === 0) onSubmit(parsed)
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border bg-white p-4 shadow-sm">
      <h2 className="mb-2 text-lg font-semibold">Formulario (1–5)</h2>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {items.map((it) => (
          <div key={it.id}>
            <label className="mb-1 block text-sm font-medium" htmlFor={it.id}>
              {it.criterion} — <span className="font-normal text-gray-600">{it.metric}</span>
            </label>
            <select
              id={it.id}
              value={values[it.id]}
              onChange={(e) => handleChange(it.id, e.target.value)}
              className={`w-full rounded-xl border px-3 py-2 ${errors[it.id] ? 'border-red-400' : 'border-gray-300'}`}
            >
              <option value="">—</option>
              {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
            </select>
            {errors[it.id] && <p className="mt-1 text-sm text-red-600">{errors[it.id]}</p>}
          </div>
        ))}
      </div>

      <div className="mt-4 flex justify-end">
        <button type="submit" className="rounded-xl bg-black px-4 py-2 text-white hover:opacity-90">
          Calcular
        </button>
      </div>
    </form>
  )
}
