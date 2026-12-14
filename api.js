var express = require('express');
var DS = require('./DS');

var app = express();
var ds = new DS();

app.use(express.json());

app.get('/api/entrepreneurs', function (req, res) {
  ds.allCompanies()
    .then(function (companies) { res.json(companies); })
    .catch(function (err) { res.status(500).json({error: err.message}); });
});

app.get('/api/entrepreneurs/:id', function (req, res) {
  ds.find(req.params.id)
    .then(function (company) { res.json(company); })
    .catch(function (err) {
      var status = err.message === 'ID not found' ? 404 : 500;
      res.status(status).json({error: err.message});
    });
});

var port = process.env.API_PORT || process.env.PORT || 5001;
app.listen(port, function () {
  console.log('API listening at %s', port);
});
