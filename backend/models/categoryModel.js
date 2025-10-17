import connection from '../config/database.js';

export const create = (nombre, callback) => {
  const query = 'INSERT INTO categorias (nombre) VALUES (?)';
  connection.execute(query, [nombre], callback);
};

export const getAll = (callback) => {
  const query = 'SELECT * FROM categorias ORDER BY nombre';
  connection.execute(query, callback);
};

export const update = (id, nombre, callback) => {
  const query = 'UPDATE categorias SET nombre = ? WHERE id = ?';
  connection.execute(query, [nombre, id], callback);
};

export const remove = (id, callback) => {
  const query = 'DELETE FROM categorias WHERE id = ?';
  connection.execute(query, [id], callback);
};