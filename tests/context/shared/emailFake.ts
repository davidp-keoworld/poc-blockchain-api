import faker from 'faker';

export class EmailFake {
  static random(): string {
    return faker.internet.email();
  }
}
