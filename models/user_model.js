const db = require('../database');
const bcrypt = require('bcryptjs');
const saltRounds = 10;

const user = {

  // READ – kaikki käyttäjät
  getAll: function(callback) {
    return db.query('SELECT * FROM user', callback);
  },

  // READ – yksi käyttäjä
  getById: function(username, callback) {
    return db.query('SELECT * FROM user WHERE username = ?', [username], callback);
  },

  // CREATE – uusi käyttäjä, salasana kryptataan
  add: function(newUser, callback) {
    bcrypt.hash(newUser.password, saltRounds, function(err, hash) {
      if (err) return callback(err);
      return db.query(
        'INSERT INTO user (username, fname, password) VALUES (?, ?, ?)',
        [newUser.username, newUser.fname, hash],
        callback
      );
    });
  },

  // UPDATE – päivitä käyttäjä, uusi salasana kryptataan
  update: function(username, updatedUser, callback) {
    bcrypt.hash(updatedUser.password, saltRounds, function(err, hash) {
      if (err) return callback(err);
      return db.query(
        'UPDATE user SET fname = ?, password = ? WHERE username = ?',
        [updatedUser.fname, hash, username],
        callback
      );
    });
  },

  // DELETE – poista käyttäjä
  delete: function(username, callback) {
    return db.query('DELETE FROM user WHERE username = ?', [username], callback);
  }

};

module.exports = user;