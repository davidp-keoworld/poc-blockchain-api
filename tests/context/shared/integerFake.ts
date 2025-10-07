import faker from 'faker';

export class IntegerFake {
  static random(min?: number, max?: number): number {
    return faker.datatype.number({ max, min });
  }
}
