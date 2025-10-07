import { FakeCreator } from './fakeCreator';

export class DateFake {
  static past(): Date {
    return FakeCreator.random().date.past();
  }

  static future(): Date {
    return FakeCreator.random().date.future();
  }

  static recent(): Date {
    return FakeCreator.random().date.recent();
  }
}
