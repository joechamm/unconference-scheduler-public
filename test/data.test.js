var assert = require('assert');
var DS = require('../DS');

var ds = new DS();

Promise.resolve(ds.allCompanies())
  .then(function (companies) {
    assert(Array.isArray(companies));
    assert(companies.length > 0);
    assert(companies[0].name);
    return ds.find(companies[0]._id);
  })
  .then(function (company) {
    assert(company.name);
    console.log('Data smoke test passed');
  })
  .catch(function (err) {
    console.error(err.stack || err);
    process.exitCode = 1;
  });
