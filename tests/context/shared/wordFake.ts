import { FakeCreator } from './fakeCreator';

export class WordFake {
  static random(): string {
    const fake = FakeCreator.random();
    if (fake.lorem) return fake.lorem.word();
    return 'ERROR LOREM FAKER';
  }
}
