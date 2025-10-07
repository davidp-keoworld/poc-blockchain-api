const customerBackend = {
  formatOptions: {
    snippetInterface: 'async-await'
  },
  paths: ['tests/**/*.feature'],
  require: ['tests/**/*.steps.ts'],
  requireModule: ['ts-node/register']
};

module.exports = {
  customerBackend
};
