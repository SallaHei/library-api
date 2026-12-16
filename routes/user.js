const express = require('express');
const router = express.Router();
const user = require('../models/user_model');

// READ – kaikki käyttäjät:  GET /user
router.get('/', function(request, response) {
  user.getAll(function(err, dbResult) {
    if (err) {
      response.status(500).json(err);
    } else {
      response.json(dbResult);
    }
  });
});

// READ – yksi käyttäjä:  GET /user/matti
router.get('/:username', function(request, response) {
  user.getById(request.params.username, function(err, dbResult) {
    if (err) {
      response.status(500).json(err);
    } else if (dbResult.length === 0) {
      response.status(404).json({ message: 'User not found' });
    } else {
      response.json(dbResult[0]);
    }
  });
});

// CREATE:  POST /user
router.post('/', function(request, response) {
  user.add(request.body, function(err, dbResult) {
    if (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        return response.status(409).json({ message: 'Username already exists' });
      }
      response.status(500).json(err);
    } else {
      response.status(201).json({ username: request.body.username, fname: request.body.fname });
    }
  });
});

// UPDATE:  PUT /user/matti
router.put('/:username', function(request, response) {
  user.update(request.params.username, request.body, function(err, dbResult) {
    if (err) {
      response.status(500).json(err);
    } else if (dbResult.affectedRows === 0) {
      response.status(404).json({ message: 'User not found' });
    } else {
      response.json({ message: 'User updated' });
    }
  });
});

// DELETE:  DELETE /user/matti
router.delete('/:username', function(request, response) {
  user.delete(request.params.username, function(err, dbResult) {
    if (err) {
      response.status(500).json(err);
    } else if (dbResult.affectedRows === 0) {
      response.status(404).json({ message: 'User not found' });
    } else {
      response.json({ message: 'User deleted' });
    }
  });
});

module.exports = router;