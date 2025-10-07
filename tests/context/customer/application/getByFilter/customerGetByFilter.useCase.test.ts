import assert from 'node:assert';
import { beforeEach, describe, test } from 'node:test';

import { Criteria, InvalidArgumentError } from '@keo/domain';
import { anyOfClass, instance, mock, verify, when } from 'ts-mockito';

import { CustomerGetByFilter } from '../../../../../src/contexts/customer/application/getByFilter/customerGetByFilter.useCase';
import { Customer, PrimitivesCustomer } from '../../../../../src/contexts/customer/domain/customer.aggregate';
import { CustomerRepository } from '../../../../../src/contexts/customer/domain/customer.repository';
import { MockCustomer } from '../../domain/customer.mock';

describe('GetCustomerByFilter.useCase', () => {
  let customerFilter: CustomerGetByFilter;
  let repository: CustomerRepository;
  let firstCustomerPrimitives: PrimitivesCustomer;
  let secondCustomerPrimitives: PrimitivesCustomer;
  let filteredCustomers: Customer[];

  beforeEach(() => {
    repository = mock<CustomerRepository>();
    customerFilter = new CustomerGetByFilter(instance(repository));
    firstCustomerPrimitives = MockCustomer.primitives();
    secondCustomerPrimitives = MockCustomer.primitives();
  });

  void test('Get one customer by filter', async () => {
    filteredCustomers = [Customer.fromPrimitives(firstCustomerPrimitives)];
    when(repository.findAll(anyOfClass(Criteria) as Criteria)).thenReturn(Promise.resolve(filteredCustomers));

    const { data, message, count } = await customerFilter.run({
      filters: JSON.stringify([
        {
          field: 'name',
          value: firstCustomerPrimitives.name,
          operator: '='
        }
      ]),
      orderBy: 'id',
      orderType: 'asc',
      offset: '0',
      limit: '10'
    });

    assert.ok(data);
    assert.equal(count, 1);
    assert.deepEqual(message, ['Found 1 customers']);
    assert.deepEqual(data, [firstCustomerPrimitives]);

    verify(repository.findAll(anyOfClass(Criteria) as Criteria)).once();
  });

  void test('Get all customers', async () => {
    filteredCustomers = [
      Customer.fromPrimitives(firstCustomerPrimitives),
      Customer.fromPrimitives(secondCustomerPrimitives)
    ];
    when(repository.findAll(anyOfClass(Criteria) as Criteria)).thenReturn(Promise.resolve(filteredCustomers));

    const { data } = await customerFilter.run({
      orderBy: 'id',
      orderType: 'asc',
      offset: '0',
      limit: '10'
    });

    assert.ok(data);
    assert.deepEqual(data, [firstCustomerPrimitives, secondCustomerPrimitives]);

    verify(repository.findAll(anyOfClass(Criteria) as Criteria)).once();
  });

  describe('Invalid filters', () => {
    void test('Invalid field', async () => {
      try {
        await customerFilter.run({
          filters: JSON.stringify([
            {
              value: '1',
              operator: '='
            }
          ]),
          orderBy: 'id',
          orderType: 'asc',
          offset: '0',
          limit: '10'
        });
        assert.fail('The filter is invalid');
      } catch (error) {
        assert.ok(error instanceof InvalidArgumentError);
        assert.strictEqual(error.message, 'The filter is invalid');
      }
    });

    void test('Invalid operator', async () => {
      try {
        await customerFilter.run({
          filters: JSON.stringify([
            {
              field: 'id',
              value: '1'
            }
          ]),
          orderBy: 'id',
          orderType: 'asc',
          offset: '0',
          limit: '10'
        });
        assert.fail('The filter is invalid');
      } catch (error) {
        assert.ok(error instanceof InvalidArgumentError);
        assert.strictEqual(error.message, 'The filter is invalid');
      }
    });

    void test('Invalid value', async () => {
      try {
        await customerFilter.run({
          filters: JSON.stringify([
            {
              field: 'id',
              operator: '='
            }
          ]),
          orderBy: 'id',
          orderType: 'asc',
          offset: '0',
          limit: '10'
        });
        assert.fail('The filter is invalid');
      } catch (error) {
        assert.ok(error instanceof InvalidArgumentError);
        assert.strictEqual(error.message, 'The filter is invalid');
      }
    });
  });
});
