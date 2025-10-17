import connection from '../config/database.js';

export const create = (productData, callback) => {
  const { nombre, precio, categoria } = productData;
  const query = 'INSERT INTO productos (nombre, precio, categoria) VALUES (?, ?, ?)';
  
  connection.execute(query, [nombre, precio, categoria], callback);
};

export const getAll = (callback) => {
  const query = `
    SELECT p.*, c.nombre as categoria_nombre 
    FROM productos p 
    LEFT JOIN categorias c ON p.categoria = c.id
  `;
  connection.execute(query, callback);
};

export const update = (id, productData, callback) => {
  const { nombre, precio, categoria } = productData;
  const query = 'UPDATE productos SET nombre = ?, precio = ?, categoria = ? WHERE id = ?';
  
  connection.execute(query, [nombre, precio, categoria, id], callback);
};

export const getById = (id, callback) => {
  const query = 'SELECT * FROM productos WHERE id = ?';
  connection.execute(query, [id], callback);
};