import * as faker from 'faker';

export class FakeCreator {
  static random(): Faker.FakerStatic {
    return faker;
  }
}
