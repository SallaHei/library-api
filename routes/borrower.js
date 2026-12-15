const express = require('express');
const router = express.Router();
const borrower = require('../models/borrower_model');

// READ – kaikki lainaajat:  GET /borrower
router.get('/', function(request, response) {
  borrower.getAll(function(err, dbResult) {
    if (err) {
      response.status(500).json(err);
    } else {
      response.json(dbResult);
    }
  });
});

// READ – yksi lainaaja:  GET /borrower/1
router.get('/:id', function(request, response) {
  borrower.getById(request.params.id, function(err, dbResult) {
    if (err) {
      response.status(500).json(err);
    } else if (dbResult.length === 0) {
      response.status(404).json({ message: 'Borrower not found' });
    } else {
      response.json(dbResult[0]);
    }
  });
});

// CREATE:  POST /borrower
router.post('/', function(request, response) {
  borrower.add(request.body, function(err, dbResult) {
    if (err) {
      response.status(500).json(err);
    } else {
      response.status(201).json({ id_borrower: dbResult.insertId, ...request.body });
    }
  });
});

// UPDATE:  PUT /borrower/1
router.put('/:id', function(request, response) {
  borrower.update(request.params.id, request.body, function(err, dbResult) {
    if (err) {
      response.status(500).json(err);
    } else if (dbResult.affectedRows === 0) {
      response.status(404).json({ message: 'Borrower not found' });
    } else {
      response.json({ message: 'Borrower updated' });
    }
  });
});

// DELETE:  DELETE /borrower/1
router.delete('/:id', function(request, response) {
  borrower.delete(request.params.id, function(err, dbResult) {
    if (err) {
      response.status(500).json(err);
    } else if (dbResult.affectedRows === 0) {
      response.status(404).json({ message: 'Borrower not found' });
    } else {
      response.json({ message: 'Borrower deleted' });
    }
  });
});

module.exports = router;