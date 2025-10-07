import { Customer, PrimitivesCustomer } from '../../../../src/contexts/customer/domain/customer.aggregate';
import { CustomerEmail } from '../../../../src/contexts/customer/domain/valueObjects/customerEmail.valueObject';
import { CustomerId } from '../../../../src/contexts/customer/domain/valueObjects/customerId.valueObject';
import { CustomerName } from '../../../../src/contexts/customer/domain/valueObjects/customerName.valueObject';
import {
  CustomerStates,
  CustomerStatus
} from '../../../../src/contexts/customer/domain/valueObjects/customerStatus.valueObject';
import { EmailFake } from '../../shared/emailFake';
import { UuidFake } from '../../shared/uuidFake';
import { WordFake } from '../../shared/wordFake';

export class MockCustomer {
  static primitives(customerId: string = UuidFake.random()): PrimitivesCustomer {
    return this.random(customerId).toPrimitives();
  }

  static random(customerId: string = UuidFake.random()): Customer {
    const id: CustomerId = new CustomerId(customerId);
    const name: CustomerName = new CustomerName(WordFake.random());
    const email: CustomerEmail = new CustomerEmail(EmailFake.random());
    const status: CustomerStatus = new CustomerStatus(CustomerStates.ACTIVE);
    const customerMock: Customer = new Customer(id, name, email, status);

    return customerMock;
  }

  static valid(id: string, name: string, email: string): Customer {
    const customerId: CustomerId = new CustomerId(id);
    const customerName: CustomerName = new CustomerName(name);
    const customerEmail: CustomerEmail = new CustomerEmail(email);
    const customerStatus: CustomerStatus = new CustomerStatus(CustomerStates.ACTIVE);
    const customerMock: Customer = new Customer(customerId, customerName, customerEmail, customerStatus);

    return customerMock;
  }

  static invalid(): Customer {
    const id: CustomerId = new CustomerId('');
    const name: CustomerName = new CustomerName(
      'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA'
    );
    const email: CustomerEmail = new CustomerEmail(WordFake.random());
    const status: CustomerStatus = new CustomerStatus(CustomerStates.ACTIVE);
    const customerMock: Customer = new Customer(id, name, email, status);

    return customerMock;
  }
}
