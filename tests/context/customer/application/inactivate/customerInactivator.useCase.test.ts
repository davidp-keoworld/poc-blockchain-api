import assert from 'node:assert';
import { beforeEach, describe, test } from 'node:test';

import { DomainEvent, EventBus } from '@keo/domain';
import { anyOfClass, instance, mock, verify, when } from 'ts-mockito';

import { CustomerInactivator } from '../../../../../src/contexts/customer/application/inactivate/customerInactivator.useCase';
import { Customer, PrimitivesCustomer } from '../../../../../src/contexts/customer/domain/customer.aggregate';
import { CustomerRepository } from '../../../../../src/contexts/customer/domain/customer.repository';
import { CustomerNotExist } from '../../../../../src/contexts/customer/domain/errors/customerNotExist.error';
import { CustomerId } from '../../../../../src/contexts/customer/domain/valueObjects/customerId.valueObject';
import { CustomerStates } from '../../../../../src/contexts/customer/domain/valueObjects/customerStatus.valueObject';
import { MockCustomer } from '../../domain/customer.mock';

describe('CustomerInactivator.useCase', () => {
  let customerInactivator: CustomerInactivator;
  let repository: CustomerRepository;
  let eventBus: EventBus;
  let customerPrimitives: PrimitivesCustomer;
  let customerToDisable: Customer;

  beforeEach(() => {
    repository = mock<CustomerRepository>();
    eventBus = mock<EventBus>();
    customerInactivator = new CustomerInactivator(instance(repository), instance(eventBus));
    customerPrimitives = MockCustomer.primitives();
    customerToDisable = Customer.fromPrimitives(customerPrimitives);
  });

  void test('Inactivate a customer', async () => {
    when(repository.find(anyOfClass(CustomerId) as CustomerId)).thenReturn(Promise.resolve(customerToDisable));
    when(repository.update(anyOfClass(Customer) as Customer)).thenReturn(Promise.resolve(customerToDisable));
    when(eventBus.publish(anyOfClass(Array<DomainEvent>) as Array<DomainEvent>)).thenReturn(Promise.resolve(undefined));

    const { data, message, count } = await customerInactivator.run({ id: customerPrimitives.id });

    assert.ok(data);
    assert.equal(count, 1);
    assert.deepEqual(message, ['Customer disabled successfully']);
    assert.deepEqual(data, { ...customerPrimitives, status: CustomerStates.INACTIVE });

    verify(repository.find(anyOfClass(CustomerId) as CustomerId)).once();
    verify(repository.update(anyOfClass(Customer) as Customer)).once();
    verify(eventBus.publish(anyOfClass(Array<DomainEvent>) as Array<DomainEvent>)).once();
  });

  void test('customer that not exists', async () => {
    when(repository.find(anyOfClass(CustomerId) as CustomerId)).thenReturn(Promise.resolve(null));

    try {
      await customerInactivator.run({ id: customerPrimitives.id });
      assert.fail('The customer exists');
    } catch (error) {
      assert.ok(error instanceof CustomerNotExist);
      assert.equal(error.message, 'The customer does not exists');
    }

    verify(repository.find(anyOfClass(CustomerId) as CustomerId)).once();
    verify(repository.update(anyOfClass(Customer) as Customer)).never();
    verify(eventBus.publish(anyOfClass(Array) as DomainEvent[])).never();
  });
});
