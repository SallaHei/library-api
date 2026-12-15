const db = require('../database');

const borrower = {

  // READ – kaikki lainaajat
  getAll: function(callback) {
    return db.query('SELECT * FROM borrower', callback);
  },

  // READ – yksi lainaaja
  getById: function(id, callback) {
    return db.query('SELECT * FROM borrower WHERE id_borrower = ?', [id], callback);
  },

  // CREATE – uusi lainaaja
  add: function(newBorrower, callback) {
    return db.query(
      'INSERT INTO borrower (fname, lname, streetaddress) VALUES (?, ?, ?)',
      [newBorrower.fname, newBorrower.lname, newBorrower.streetaddress],
      callback
    );
  },

  // UPDATE – päivitä lainaaja
  update: function(id, updatedBorrower, callback) {
    return db.query(
      'UPDATE borrower SET fname = ?, lname = ?, streetaddress = ? WHERE id_borrower = ?',
      [updatedBorrower.fname, updatedBorrower.lname, updatedBorrower.streetaddress, id],
      callback
    );
  },

  // DELETE – poista lainaaja
  delete: function(id, callback) {
    return db.query('DELETE FROM borrower WHERE id_borrower = ?', [id], callback);
  }

};

module.exports = borrower;