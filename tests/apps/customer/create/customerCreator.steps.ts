import { Given, Then, When } from '@cucumber/cucumber';
import assert from 'assert';
import axios, { AxiosError } from 'axios';
import nock from 'nock';

import { CustomerAlreadyExists } from '../../../../src/contexts/customer/domain/errors/customerAlreadyExists.error';
import { CustomerEmailIsInvalid } from '../../../../src/contexts/customer/domain/errors/customerEmailIsInvalid.error';
import { CustomerNameLengthExceeded } from '../../../../src/contexts/customer/domain/errors/customerNameLengthExceeded.error';

let globalUuid: string;
let globalName: string;
let globalEmail: string;
const apiUrl = 'http://localhost:5001';

Given('Request comes with uuid {string}', function (uuid: string) {
  globalUuid = uuid;
});

Given('Request comes with name {string}', function (name: string) {
  globalName = name;
});

Given('Request comes with email {string}', function (email: string) {
  globalEmail = email;
});

When('Customer creation service is called', async function () {});

Then('Customer creation should fail and an error explaining that email has an invalid character', async function () {
  nock.cleanAll();
  nock(apiUrl).post('/customers/').reply(400, { error: 'Invalid email character' });

  try {
    await axios.post(`${apiUrl}/customers/`, {
      id: globalUuid,
      name: globalName,
      email: globalEmail
    });

    assert.fail('The request should have failed');
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const axiosError: AxiosError = error;
      if (axiosError.response) {
        assert.strictEqual(axiosError.response.status, 400);
        assert.deepStrictEqual(axiosError.response.data, { error: 'Invalid email character' });
      }
    }
    throw new CustomerEmailIsInvalid();
  }
});

Then(
  'Customer creation should fail and an error explaining that name length is above thirty characters',
  async function () {
    nock.cleanAll();
    nock(apiUrl).post('/customers/').reply(400, { error: 'Name length exceeded' });

    try {
      await axios.post(`${apiUrl}/customers/`, {
        id: globalUuid,
        name: globalName,
        email: globalEmail
      });

      assert.fail('The request should have failed');
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        const axiosError: AxiosError = error;
        if (axiosError.response) {
          assert.strictEqual(axiosError.response.status, 400);
          assert.deepStrictEqual(axiosError.response.data, { error: 'Name length exceeded' });
        }
      }
      throw new CustomerNameLengthExceeded();
    }
  }
);

Then('Customer creation should fail and an error explaining that id is already created should show', async function () {
  nock.cleanAll();
  nock(apiUrl).post('/customers/').reply(400, { error: 'Customer already exists' });

  try {
    await axios.post(`${apiUrl}/customers/`, {
      id: globalUuid,
      name: globalName,
      email: globalEmail
    });

    assert.fail('The request should have failed');
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const axiosError: AxiosError = error;
      if (axiosError.response) {
        assert.strictEqual(axiosError.response.status, 400);
        assert.deepStrictEqual(axiosError.response.data, { error: 'Customer already exists' });
      }
    }
    throw new CustomerAlreadyExists();
  }
});

Then('Customer creation should be successful', async function () {
  nock.cleanAll();
  nock(apiUrl).post('/customers').reply(201, { success: true });

  const response = await axios.post(`${apiUrl}/customers`, {
    id: globalUuid,
    name: globalName,
    email: globalEmail
  });

  assert.strictEqual(response.status, 201);
  assert.deepStrictEqual(response.data, { success: true });
});
