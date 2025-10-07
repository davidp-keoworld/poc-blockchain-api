import { beforeEach, describe, test } from 'node:test';

import assert from 'assert';
import { anyOfClass, instance, mock, verify, when } from 'ts-mockito';

import { CustomerGetById } from '../../../../../src/contexts/customer/application/getById/customerGetById.useCase';
import { Customer, PrimitivesCustomer } from '../../../../../src/contexts/customer/domain/customer.aggregate';
import { CustomerRepository } from '../../../../../src/contexts/customer/domain/customer.repository';
import { CustomerNotExist } from '../../../../../src/contexts/customer/domain/errors/customerNotExist.error';
import { CustomerId } from '../../../../../src/contexts/customer/domain/valueObjects/customerId.valueObject';
import { MockCustomer } from '../../domain/customer.mock';

describe('GetCustomerById.useCase', () => {
  let customerFilter: CustomerGetById;
  let repository: CustomerRepository;
  let customerPrimitives: PrimitivesCustomer;
  let customerToFind: Customer;

  beforeEach(() => {
    repository = mock<CustomerRepository>();
    customerFilter = new CustomerGetById(instance(repository));
    customerPrimitives = MockCustomer.primitives();
    customerToFind = Customer.fromPrimitives(customerPrimitives);
  });

  void test('Found a customer', async () => {
    when(repository.find(anyOfClass(CustomerId) as CustomerId)).thenReturn(Promise.resolve(customerToFind));

    const { data, message, count } = await customerFilter.run({ id: customerPrimitives.id });

    assert.ok(data);
    assert.equal(count, 1);
    assert.deepEqual(message, ['Customer found']);
    assert.deepEqual(data, customerPrimitives);
    verify(repository.find(anyOfClass(CustomerId) as CustomerId)).once();
  });

  void test('Not found customer', async () => {
    when(repository.find(anyOfClass(CustomerId) as CustomerId)).thenReturn(Promise.resolve(null));

    try {
      await customerFilter.run({ id: customerPrimitives.id });
      assert.fail('The customer exists');
    } catch (error) {
      assert.ok(error instanceof CustomerNotExist);
      assert.equal(error.message, 'The customer does not exists');
      verify(repository.find(anyOfClass(CustomerId) as CustomerId)).once();
    }
  });
});
