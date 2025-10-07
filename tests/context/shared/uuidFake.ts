import faker from 'faker';

export class UuidFake {
  static random(): string {
    return faker.datatype.uuid();
  }
}
