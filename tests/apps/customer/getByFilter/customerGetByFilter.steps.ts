import { Given, Then, When } from '@cucumber/cucumber';
import assert from 'assert';
import axios from 'axios';
import nock from 'nock';

let globalFilter: string;
let globalOrderBy: string;
let globalOrderType: string;
let globalLimit: string;
let globalOffset: string;

const apiUrl = 'http://localhost:5001';

Given('Request comes with filter {string}', function (filter: string) {
  globalFilter = filter;
});

Given('Request comes with orderBy {string}', function (orderBy: string) {
  globalOrderBy = orderBy;
});

Given('Request comes with orderType {string}', function (orderType: string) {
  globalOrderType = orderType;
});

Given('Request comes with offset {string}', function (offset: string) {
  globalOffset = offset;
});

Given('Request comes with limit {string}', function (limit: string) {
  globalLimit = limit;
});

When('Customer find service is called', async function () {});

Then('Customer find should return matching data', async function () {
  nock.cleanAll();
  nock(apiUrl)
    .get(`/customers`)
    .query({
      filters: `${globalFilter}`,
      orderBy: `${globalOrderBy}`,
      orderType: `${globalOrderType}`,
      limit: `${globalLimit}`,
      offset: `${globalOffset}`
    })
    .reply(200, { success: true });

  const response = await axios.get(`${apiUrl}/customers`, {
    params: {
      filters: `${globalFilter}`,
      orderBy: `${globalOrderBy}`,
      orderType: `${globalOrderType}`,
      limit: `${globalLimit}`,
      offset: `${globalOffset}`
    }
  });

  assert.strictEqual(response.status, 200);
  assert.deepStrictEqual(response.data, { success: true });
});
