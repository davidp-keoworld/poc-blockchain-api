import assert from 'node:assert';
import { beforeEach, describe, test } from 'node:test';

import { DomainEvent, EventBus } from '@keo/domain';
import { anyOfClass, instance, mock, verify, when } from 'ts-mockito';

import { CustomerDeleter } from '../../../../../src/contexts/customer/application/delete/customerDeleter.useCase';
import { Customer, PrimitivesCustomer } from '../../../../../src/contexts/customer/domain/customer.aggregate';
import { CustomerRepository } from '../../../../../src/contexts/customer/domain/customer.repository';
import { CustomerNotExist } from '../../../../../src/contexts/customer/domain/errors/customerNotExist.error';
import { CustomerId } from '../../../../../src/contexts/customer/domain/valueObjects/customerId.valueObject';
import { UuidFake } from '../../../shared/uuidFake';
import { MockCustomer } from '../../domain/customer.mock';

describe('CustomerDelete.useCase', () => {
  let customerDelete: CustomerDeleter;
  let repository: CustomerRepository;
  let eventBus: EventBus;
  let customerToDelete: Customer;
  let customerRegistered: PrimitivesCustomer;

  beforeEach(() => {
    repository = mock<CustomerRepository>();
    eventBus = mock<EventBus>();
    customerDelete = new CustomerDeleter(instance(repository), instance(eventBus));
    customerRegistered = MockCustomer.primitives();
    customerToDelete = Customer.fromPrimitives(customerRegistered);
  });

  void test('Delete a Customer', async () => {
    when(repository.find(anyOfClass(CustomerId) as CustomerId)).thenReturn(Promise.resolve(customerToDelete));
    when(repository.delete(anyOfClass(Customer) as Customer)).thenReturn(Promise.resolve(undefined));
    when(eventBus.publish(anyOfClass(Array) as DomainEvent[])).thenReturn(Promise.resolve(undefined));

    const { message, data, count } = await customerDelete.run({ id: customerRegistered.id });

    assert.strictEqual(count, 1);
    assert.equal(message, 'Customer deleted successfully');
    assert.ok(data);
    assert.deepEqual(data, customerRegistered);
    verify(repository.find(anyOfClass(CustomerId) as CustomerId)).once();
    verify(repository.delete(anyOfClass(Customer) as Customer)).once();
    verify(eventBus.publish(anyOfClass(Array) as DomainEvent[])).once();
  });

  void test('Delete non-existing Customer', async () => {
    const mockCustomer = MockCustomer.random(UuidFake.random());
    when(repository.find(anyOfClass(CustomerId) as CustomerId)).thenReturn(Promise.resolve(null));

    try {
      await customerDelete.run({ id: mockCustomer.id.value });
    } catch (error) {
      assert.ok(error instanceof CustomerNotExist);
      assert.strictEqual(error.message, 'The customer does not exists');
    }

    verify(repository.find(anyOfClass(CustomerId) as CustomerId)).once();
  });
});
