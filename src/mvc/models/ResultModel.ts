// Resultado de la evaluación y un modelo muy sencillo para guardarlo.

export type QualityLevel = 'Excelente' | 'Bueno' | 'Regular' | 'Deficiente';

export interface Result {
  percentage: number;               // total en porcentaje (0..100)
  level: QualityLevel;              // texto del nivel
  details?: Record<string, number>; // % aportado por cada fila (opcional)
}

export class ResultModel {
  private value: Result | null = null;

  set(v: Result) {
    this.value = v;
  }

  get() {
    return this.value;
  }
}
