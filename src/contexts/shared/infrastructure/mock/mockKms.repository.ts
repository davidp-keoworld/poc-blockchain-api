import { Nullable } from "@keo/domain";
import { KmsRepository } from "../../domain/kms.repository";

export class MockKmsRepository implements KmsRepository {
  getKey(name: string): Promise<Nullable<string>> {
    const mockKeys: { [key: string]: string } = {
      "dff2cd32-6e38-403f-9a88-961593954872": "lobster country good famous write thrive grocery innocent lock quality present school basket woman catalog atom tower include wear common ramp truth cake above festival",
      "84d19c0d-bf4e-49c6-9ef4-ef28b7d555ba": "cousin mother profit fantasy future boost noodle burden ostrich hour speak pulp truth vacuum comfort reflect clerk cost accident broom grant initial timber abstract believe",
    }

    return new Promise((resolve)=>{
      resolve(mockKeys[name] ?? null)
    });
  }

  saveKey(name: string, value: string): Promise<void> {
    return new Promise((resolve)=>{ 
      console.log({ name, value });
      resolve();
    });
  }
}
