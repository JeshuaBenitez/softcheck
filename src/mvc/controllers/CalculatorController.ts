// Controlador que conecta la vista con la fábrica y guarda el resultado.

import { ResultModel } from '../models/ResultModel';
import { MetricFactory } from '../../core/factory/MetricFactory';

export class CalculatorController {
  private resultModel: ResultModel;
  private factory: MetricFactory;

  constructor(resultModel: ResultModel, factory: MetricFactory) {
    this.resultModel = resultModel;
    this.factory = factory;
  }

  calculate(inputs: Record<string, number>) {
    const calc = this.factory.create('scoreByWeight'); // calculadora actual
    const result = calc.run(inputs);
    this.resultModel.set(result);
    return result;
  }
}
