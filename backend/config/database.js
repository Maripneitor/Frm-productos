import mysql from 'mysql2';


// Si no tienes contraseña, usa esta configuración alternativa:
const dbConfigNoPassword = {
  host: 'localhost',
  user: 'root',
  password: '110905', // Sin contraseña
  database: 'productos_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};



const connection = mysql.createConnection(dbConfigNoPassword); // Cambia según tu configuración

connection.connect((error) => {
  if (error) {
    console.error('Error conectando a MySQL:', error);
    console.log('💡 Tip: Verifica que:');
    console.log('1. MySQL esté ejecutándose: sudo systemctl status mysql');
    console.log('2. La base de datos "productos_db" exista');
    console.log('3. El usuario y contraseña sean correctos');
    return;
  }
  console.log('✅ Conectado a MySQL correctamente');
});

export default connection;