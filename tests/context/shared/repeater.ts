import { IntegerFake } from './integerFake';

export class Repeater {
  static random(callable: Function, iterations: number) {
    return Array(iterations || IntegerFake.random(20))
      .fill({})
      .map(() => callable());
  }
}
