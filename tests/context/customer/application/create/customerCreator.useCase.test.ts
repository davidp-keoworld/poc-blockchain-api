import assert from 'node:assert';
import { beforeEach, describe, test } from 'node:test';

import { DomainEvent, EventBus } from '@keo/domain';
import { anyOfClass, instance, mock, verify, when } from 'ts-mockito';

import { CustomerCreator } from '../../../../../src/contexts/customer/application/create/customerCreator.useCase';
import { Customer, PrimitivesCustomer } from '../../../../../src/contexts/customer/domain/customer.aggregate';
import { CustomerRepository } from '../../../../../src/contexts/customer/domain/customer.repository';
import { CustomerAlreadyExists } from '../../../../../src/contexts/customer/domain/errors/customerAlreadyExists.error';
import { CustomerId } from '../../../../../src/contexts/customer/domain/valueObjects/customerId.valueObject';
import { MockCustomer } from '../../domain/customer.mock';

describe('CustomerCreator.useCase', () => {
  let useCase: CustomerCreator;
  let repository: CustomerRepository;
  let eventBus: EventBus;
  let customerPrimitives: PrimitivesCustomer;
  let customerToCreate: Customer;

  beforeEach(() => {
    repository = mock<CustomerRepository>();
    eventBus = mock<EventBus>();

    useCase = new CustomerCreator(instance(repository), instance(eventBus));
    customerPrimitives = MockCustomer.primitives();
    customerToCreate = Customer.fromPrimitives(customerPrimitives);
  });

  void test('Add new Customer', async () => {
    when(repository.find(anyOfClass(CustomerId) as CustomerId)).thenReturn(Promise.resolve(null));
    when(repository.add(anyOfClass(Customer) as Customer)).thenReturn(Promise.resolve(customerToCreate));
    when(eventBus.publish(anyOfClass(Array) as DomainEvent[])).thenReturn(Promise.resolve(undefined));

    const result = await useCase.run(customerPrimitives);

    const { count, data } = result;

    assert.equal(count, 1);
    assert.ok(data);
    assert.deepEqual(data, customerPrimitives);

    verify(repository.find(anyOfClass(CustomerId) as CustomerId)).once();
    verify(repository.add(anyOfClass(Customer) as Customer)).once();
    verify(eventBus.publish(anyOfClass(Array) as DomainEvent[])).once();
  });

  void test('Add existing Customer', async () => {
    when(repository.find(anyOfClass(CustomerId) as CustomerId)).thenReturn(Promise.resolve(customerToCreate));
    when(repository.add(anyOfClass(Customer) as Customer)).thenReturn(Promise.resolve(customerToCreate));

    try {
      await useCase.run(customerPrimitives);
      assert.fail('The customer already exists');
    } catch (error) {
      assert.ok(error instanceof CustomerAlreadyExists);
      assert.equal(error.message, 'The customer already exists');
    }

    verify(repository.find(anyOfClass(CustomerId) as CustomerId)).once();
    verify(repository.add(anyOfClass(Customer) as Customer)).never();
  });
});
