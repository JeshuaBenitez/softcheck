// Fábrica + Calculadora con la fórmula (peso/5) * puntuación.
// Objetivo: que se lea fácil y se pueda cambiar sin romper la UI.

import data from '../../data/criteria.json';
import type { CriteriaDoc } from '../../mvc/models/Domain';
import type { Result } from '../../mvc/models/ResultModel';

export interface MetricCalculator {
  run(scores: Record<string, number>): Result;
}

// Convierte el porcentaje total a nivel de calidad.
function toLevel(p: number) {
  if (p >= 85) return 'Excelente';
  if (p >= 70) return 'Bueno';
  if (p >= 50) return 'Regular';
  return 'Deficiente';
}

class ScoreByWeightCalculator implements MetricCalculator {
  private doc: CriteriaDoc;

  constructor(doc: CriteriaDoc) {
    this.doc = doc;
  }

  // Recorre TODAS las filas y aplica (peso/5) * puntuación.
  run(scores: Record<string, number>): Result {
    let total = 0;
    const details: Record<string, number> = {};

    for (const section of this.doc.sections) {
      for (const it of section.items) {
        const raw = scores[it.id] ?? 0;
        // Nos aseguramos de que esté en 1..5 (si no, cuenta 0)
        const value = Number(raw);
        const score = Number.isFinite(value) && value >= 1 && value <= 5 ? value : 0;

        const percent = (it.weightPercent / 5) * score; // fórmula pedida
        const rounded = Math.round(percent * 100) / 100; // redondeo 2 decimales

        details[it.id] = rounded;
        total += rounded;
      }
    }

    const percentage = Math.round(total * 100) / 100;
    return { percentage, level: toLevel(percentage), details };
  }
}

export class MetricFactory {
  private doc: CriteriaDoc = data as CriteriaDoc;

  // Solo una variante, clara:
  create(kind: 'scoreByWeight' | 'default' = 'scoreByWeight'): MetricCalculator {
    return new ScoreByWeightCalculator(this.doc);
  }
}
