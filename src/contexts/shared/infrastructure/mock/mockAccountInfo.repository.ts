import { Nullable } from "@keo/domain";
import { AccountInfoRepository } from "../../domain/accountInfo.repository";

export class MockAccountInfoRepository implements AccountInfoRepository {
  find(accountId: string): Promise<Nullable<{ address: string; }>> {
    const mockAccounts: { [key: string]: string } = {
      "dff2cd32-6e38-403f-9a88-961593954872": "VLODHJICSIZSUKBIJD5X6TJMFMRKR4Y63SS4X5DLQG4O62QWSRFELLN72Y",
      "84d19c0d-bf4e-49c6-9ef4-ef28b7d555ba": "5EXVAXRVSW63CKR5WJ7GG3R6YZ2VMZ2SFT3XVSJOKBHD7L6S2H5QU6KES4",
    }
    
    return new Promise((resolve) => {
      const address = mockAccounts[accountId]; 
      resolve(address ? { address } : null);
    })
  }
}
