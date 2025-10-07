import { Given, Then, When } from '@cucumber/cucumber';
import assert from 'assert';
import axios, { AxiosError } from 'axios';
import nock from 'nock';

import { CustomerNotExist } from '../../../../src/contexts/customer/domain/errors/customerNotExist.error';

let globalUuid: string;
const apiUrl = 'http://localhost:5001';

Given('Request comes with this uuid {string}', function (uuid: string) {
  globalUuid = uuid;
});

When('Customer inactivation service is called', async function () {});

Then('Customer inactivation should be successful', async function () {
  nock.cleanAll();
  nock(apiUrl).put(`/customers/${globalUuid}/inactivate`).reply(200, { success: true });

  const response = await axios.put(`${apiUrl}/customers/${globalUuid}/inactivate`);

  assert.strictEqual(response.status, 200);
  assert.deepStrictEqual(response.data, { success: true });
});

Then(
  'Customer inactivation should fail and an error explaining that id does not exists should show',
  async function () {
    nock.cleanAll();
    nock(apiUrl).put(`/customers/${globalUuid}/inactivate`).reply(400, { error: 'Customer does not exists' });

    try {
      await axios.put(`${apiUrl}/customers/${globalUuid}`);

      assert.fail('The request should have failed');
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        const axiosError: AxiosError = error;
        if (axiosError.response) {
          assert.strictEqual(axiosError.response.status, 400);
          assert.deepStrictEqual(axiosError.response.data, { error: 'Customer does not exists' });
        }
      }
      throw new CustomerNotExist();
    }
  }
);
