const express = require('express');
const router = express.Router();
const book = require('../models/book_model');

// READ – kaikki kirjat:  GET /book
router.get('/', function(request, response) {
  book.getAll(function(err, dbResult) {
    if (err) {
      response.status(500).json(err);
    } else {
      response.json(dbResult);
    }
  });
});

// READ – yksi kirja:  GET /book/1
router.get('/:id', function(request, response) {
  book.getById(request.params.id, function(err, dbResult) {
    if (err) {
      response.status(500).json(err);
    } else if (dbResult.length === 0) {
      response.status(404).json({ message: 'Book not found' });
    } else {
      response.json(dbResult[0]);
    }
  });
});

// CREATE:  POST /book
router.post('/', function(request, response) {
  book.add(request.body, function(err, dbResult) {
    if (err) {
      response.status(500).json(err);
    } else {
      response.status(201).json({ id_book: dbResult.insertId, ...request.body });
    }
  });
});

// UPDATE:  PUT /book/1
router.put('/:id', function(request, response) {
  book.update(request.params.id, request.body, function(err, dbResult) {
    if (err) {
      response.status(500).json(err);
    } else if (dbResult.affectedRows === 0) {
      response.status(404).json({ message: 'Book not found' });
    } else {
      response.json({ message: 'Book updated' });
    }
  });
});

// DELETE:  DELETE /book/1
router.delete('/:id', function(request, response) {
  book.delete(request.params.id, function(err, dbResult) {
    if (err) {
      response.status(500).json(err);
    } else if (dbResult.affectedRows === 0) {
      response.status(404).json({ message: 'Book not found' });
    } else {
      response.json({ message: 'Book deleted' });
    }
  });
});

module.exports = router;