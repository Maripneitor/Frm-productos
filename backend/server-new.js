import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Datos en memoria
let products = [
  { id: 1, nombre: 'Laptop HP', precio: 1200.50, categoria: 'Electrónicos', fecha_creacion: new Date() },
  { id: 2, nombre: 'Mouse Logitech', precio: 25.99, categoria: 'Electrónicos', fecha_creacion: new Date() },
  { id: 3, nombre: 'Camiseta Nike', precio: 29.99, categoria: 'Ropa', fecha_creacion: new Date() }
];

let categories = [
  { id: 1, nombre: 'Electrónicos', fecha_creacion: new Date() },
  { id: 2, nombre: 'Ropa', fecha_creacion: new Date() },
  { id: 3, nombre: 'Hogar', fecha_creacion: new Date() }
];

let nextId = { product: 4, category: 4 };

// ========== RUTAS PRINCIPALES ==========

// 1. Health Check
app.get('/api', (req, res) => {
  res.json({
    success: true,
    message: '✅ API funcionando correctamente',
    timestamp: new Date().toISOString()
  });
});

// 2. Obtener todos los productos
app.get('/api/products', (req, res) => {
  res.json({
    success: true,
    products: products,
    count: products.length
  });
});

// 3. Crear producto
app.post('/api/products', (req, res) => {
  const { nombre, precio, categoria } = req.body;
  
  if (!nombre || !precio || !categoria) {
    return res.status(400).json({
      success: false,
      message: 'Todos los campos son requeridos'
    });
  }

  const newProduct = {
    id: nextId.product++,
    nombre: nombre.trim(),
    precio: parseFloat(precio),
    categoria: categoria.trim(),
    fecha_creacion: new Date()
  };

  products.push(newProduct);

  res.status(201).json({
    success: true,
    message: 'Producto creado exitosamente',
    product: newProduct
  });
});

// 4. Obtener todas las categorías
app.get('/api/categories', (req, res) => {
  res.json({
    success: true,
    categories: categories,
    count: categories.length
  });
});

// 5. Crear categoría
app.post('/api/categories', (req, res) => {
  const { nombre } = req.body;
  
  if (!nombre) {
    return res.status(400).json({
      success: false,
      message: 'El nombre es requerido'
    });
  }

  const newCategory = {
    id: nextId.category++,
    nombre: nombre.trim(),
    fecha_creacion: new Date()
  };

  categories.push(newCategory);

  res.status(201).json({
    success: true,
    message: 'Categoría creada exitosamente',
    category: newCategory
  });
});

// 6. Manejo de rutas no encontradas (forma correcta)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Ruta no encontrada: ${req.method} ${req.path}`
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log('🚀 Servidor iniciado en http://localhost:' + PORT);
  console.log('📊 Productos iniciales:', products.length);
  console.log('🏷️ Categorías iniciales:', categories.length);
  console.log('');
  console.log('📋 Endpoints disponibles:');
  console.log('   GET  /api');
  console.log('   GET  /api/products');
  console.log('   POST /api/products');
  console.log('   GET  /api/categories');
  console.log('   POST /api/categories');
});
