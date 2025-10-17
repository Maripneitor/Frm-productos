import connection from '../config/database.js';
import pool from '../config/database.js';

export const create = (productData, callback) => {
  if (callback) {
    const { nombre, precio, categoria } = productData;
    const query = 'INSERT INTO productos (nombre, precio, categoria) VALUES (?, ?, ?)';
    connection.execute(query, [nombre, precio, categoria], callback);
  } else {
    const { nombre, precio, categoria_id } = productData;
    return pool.execute(
      'INSERT INTO productos (nombre, precio, categoria_id) VALUES (?, ?, ?)',
      [nombre, precio, categoria_id]
    ).then(([result]) => ({ id: result.insertId, ...productData }));
  }
};

export const getAll = (callback) => {
  if (callback) {
    const query = `
      SELECT p.*, c.nombre as categoria_nombre 
      FROM productos p 
      LEFT JOIN categorias c ON p.categoria = c.id
    `;
    connection.execute(query, callback);
  } else {
    return pool.execute(`
      SELECT p.id, p.nombre, p.precio, c.nombre as categoria, p.fecha_creacion
      FROM productos p
      LEFT JOIN categorias c ON p.categoria_id = c.id
    `).then(([rows]) => rows);
  }
};

export const update = (id, productData, callback) => {
  if (callback) {
    const { nombre, precio, categoria } = productData;
    const query = 'UPDATE productos SET nombre = ?, precio = ?, categoria = ? WHERE id = ?';
    connection.execute(query, [nombre, precio, categoria, id], callback);
  } else {
    const { nombre, precio, categoria_id } = productData;
    return pool.execute(
      'UPDATE productos SET nombre = ?, precio = ?, categoria_id = ? WHERE id = ?',
      [nombre, precio, categoria_id, id]
    ).then(([result]) => result);
  }
};

export const getById = (id, callback) => {
  if (callback) {
    const query = 'SELECT * FROM productos WHERE id = ?';
    connection.execute(query, [id], callback);
  } else {
    return pool.execute('SELECT * FROM productos WHERE id = ?', [id])
      .then(([rows]) => rows[0]);
  }
};

export const remove = async (id) => {
  const [result] = await pool.execute('DELETE FROM productos WHERE id = ?', [id]);
  return result;
};