import connection from '../config/database.js';
import pool from '../config/database.js';

export const create = (nombre, callback) => {
  if (callback) {
    const query = 'INSERT INTO categorias (nombre) VALUES (?)';
    connection.execute(query, [nombre], callback);
  } else {
    return pool.execute('INSERT INTO categorias (nombre) VALUES (?)', [nombre])
      .then(([result]) => ({ id: result.insertId, nombre }));
  }
};

export const getAll = (callback) => {
  if (callback) {
    const query = 'SELECT * FROM categorias ORDER BY nombre';
    connection.execute(query, callback);
  } else {
    return pool.execute('SELECT * FROM categorias')
      .then(([rows]) => rows);
  }
};

export const update = (id, nombre, callback) => {
  if (callback) {
    const query = 'UPDATE categorias SET nombre = ? WHERE id = ?';
    connection.execute(query, [nombre, id], callback);
  } else {
    return pool.execute('UPDATE categorias SET nombre = ? WHERE id = ?', [nombre, id])
      .then(([result]) => result);
  }
};

export const remove = (id, callback) => {
  if (callback) {
    const query = 'DELETE FROM categorias WHERE id = ?';
    connection.execute(query, [id], callback);
  } else {
    return pool.execute('DELETE FROM categorias WHERE id = ?', [id])
      .then(([result]) => result);
  }
};