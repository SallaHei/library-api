const db = require('../database');

const book = {

  // READ – kaikki kirjat
  getAll: function(callback) {
    return db.query('SELECT * FROM book', callback);
  },

  // READ – yksi kirja
  getById: function(id, callback) {
    return db.query('SELECT * FROM book WHERE id_book = ?', [id], callback);
  },

  // CREATE – uusi kirja
  add: function(newBook, callback) {
    return db.query(
      'INSERT INTO book (name, author, isbn) VALUES (?, ?, ?)',
      [newBook.name, newBook.author, newBook.isbn],
      callback
    );
  },

  // UPDATE – päivitä kirja
  update: function(id, updatedBook, callback) {
    return db.query(
      'UPDATE book SET name = ?, author = ?, isbn = ? WHERE id_book = ?',
      [updatedBook.name, updatedBook.author, updatedBook.isbn, id],
      callback
    );
  },

  // DELETE – poista kirja
  delete: function(id, callback) {
    return db.query('DELETE FROM book WHERE id_book = ?', [id], callback);
  }

};

module.exports = book;