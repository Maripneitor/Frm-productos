import mysql from 'mysql2';

const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: '110905',
  database: 'productos_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

const pool = mysql.createPool(dbConfig);

const poolPromise = pool.promise();

const connection = mysql.createConnection(dbConfig);

connection.connect((error) => {
  if (error) {
    console.error('Error conectando a MySQL:', error);
    console.log('Tip: Verifica que:');
    console.log('1. MySQL esté ejecutándose: sudo systemctl status mysql');
    console.log('2. La base de datos "productos_db" exista');
    console.log('3. El usuario y contraseña sean correctos');
    return;
  }
  console.log('Conectado a MySQL correctamente');
});

export default connection;
export { pool, poolPromise };