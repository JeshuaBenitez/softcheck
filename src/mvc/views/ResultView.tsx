import type { Result } from '../models/ResultModel'

interface Props { result: Result | null }

export default function ResultView({ result }: Props) {
    if (!result) return null
    return (
        <section className="mt-6 rounded-2xl border bg-white p-4 shadow-sm">
            <h2 className="mb-2 text-lg font-semibold">Resultados</h2>
            <div className="flex items-center gap-4">
                <div className="text-4xl font-bold">{result.percentage.toFixed(2)}%</div>
                <div className="text-lg">Nivel: <span className="font-medium">{result.level}</span></div>
            </div>
        </section>
    )
}