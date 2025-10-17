import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Datos en memoria (simulan base de datos)
let products = [
  { 
    id: 1, 
    nombre: 'Laptop HP Pavilion', 
    precio: 1200.50, 
    categoria: 'Electrónicos', 
    fecha_creacion: new Date('2024-01-15') 
  },
  { 
    id: 2, 
    nombre: 'Mouse Inalámbrico Logitech', 
    precio: 25.99, 
    categoria: 'Electrónicos', 
    fecha_creacion: new Date('2024-01-16') 
  },
  { 
    id: 3, 
    nombre: 'Camiseta Nike', 
    precio: 29.99, 
    categoria: 'Ropa', 
    fecha_creacion: new Date('2024-01-17') 
  }
];

let categories = [
  { id: 1, nombre: 'Electrónicos', fecha_creacion: new Date('2024-01-01') },
  { id: 2, nombre: 'Ropa', fecha_creacion: new Date('2024-01-01') },
  { id: 3, nombre: 'Hogar', fecha_creacion: new Date('2024-01-02') },
  { id: 4, nombre: 'Deportes', fecha_creacion: new Date('2024-01-03') }
];

let nextProductId = 4;
let nextCategoryId = 5;

// ==================== RUTAS DE LA API ====================

// 1. Ruta de prueba - Health Check
app.get('/api', (req, res) => {
  res.json({
    success: true,
    message: 'API de Sistema de Productos funcionando correctamente',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    endpoints: {
      productos: {
        'GET /api/products': 'Obtener todos los productos',
        'GET /api/products/:id': 'Obtener producto por ID',
        'POST /api/products': 'Crear nuevo producto',
        'PUT /api/products/:id': 'Actualizar producto',
        'DELETE /api/products/:id': 'Eliminar producto'
      },
      categorias: {
        'GET /api/categories': 'Obtener todas las categorías',
        'GET /api/categories/:id': 'Obtener categoría por ID',
        'POST /api/categories': 'Crear nueva categoría',
        'PUT /api/categories/:id': 'Actualizar categoría',
        'DELETE /api/categories/:id': 'Eliminar categoría'
      }
    }
  });
});

// 2. RUTAS DE PRODUCTOS

// Obtener todos los productos
app.get('/api/products', (req, res) => {
  try {
    res.json({
      success: true,
      message: 'Productos obtenidos exitosamente',
      count: products.length,
      products: products
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener productos'
    });
  }
});

// Obtener producto por ID
app.get('/api/products/:id', (req, res) => {
  try {
    const productId = parseInt(req.params.id);
    const product = products.find(p => p.id === productId);
    
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Producto no encontrado'
      });
    }

    res.json({
      success: true,
      product: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener el producto'
    });
  }
});

// Crear nuevo producto
app.post('/api/products', (req, res) => {
  try {
    const { nombre, precio, categoria } = req.body;

    // Validaciones
    if (!nombre || !precio || !categoria) {
      return res.status(400).json({
        success: false,
        message: 'Todos los campos son requeridos: nombre, precio, categoria'
      });
    }

    if (typeof nombre !== 'string' || nombre.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'El nombre debe ser un texto válido'
      });
    }

    if (isNaN(precio) || parseFloat(precio) <= 0) {
      return res.status(400).json({
        success: false,
        message: 'El precio debe ser un número mayor a 0'
      });
    }

    // Crear nuevo producto
    const newProduct = {
      id: nextProductId++,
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

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al crear el producto'
    });
  }
});

// Actualizar producto
app.put('/api/products/:id', (req, res) => {
  try {
    const productId = parseInt(req.params.id);
    const { nombre, precio, categoria } = req.body;

    // Validaciones
    if (!nombre || !precio || !categoria) {
      return res.status(400).json({
        success: false,
        message: 'Todos los campos son requeridos'
      });
    }

    const productIndex = products.findIndex(p => p.id === productId);
    
    if (productIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Producto no encontrado'
      });
    }

    // Actualizar producto
    products[productIndex] = {
      ...products[productIndex],
      nombre: nombre.trim(),
      precio: parseFloat(precio),
      categoria: categoria.trim()
    };

    res.json({
      success: true,
      message: 'Producto actualizado exitosamente',
      product: products[productIndex]
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al actualizar el producto'
    });
  }
});

// Eliminar producto
app.delete('/api/products/:id', (req, res) => {
  try {
    const productId = parseInt(req.params.id);
    const productIndex = products.findIndex(p => p.id === productId);
    
    if (productIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Producto no encontrado'
      });
    }

    const deletedProduct = products.splice(productIndex, 1)[0];

    res.json({
      success: true,
      message: 'Producto eliminado exitosamente',
      product: deletedProduct
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al eliminar el producto'
    });
  }
});

// 3. RUTAS DE CATEGORÍAS

// Obtener todas las categorías
app.get('/api/categories', (req, res) => {
  try {
    res.json({
      success: true,
      message: 'Categorías obtenidas exitosamente',
      count: categories.length,
      categories: categories
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener categorías'
    });
  }
});

// Obtener categoría por ID
app.get('/api/categories/:id', (req, res) => {
  try {
    const categoryId = parseInt(req.params.id);
    const category = categories.find(c => c.id === categoryId);
    
    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Categoría no encontrada'
      });
    }

    res.json({
      success: true,
      category: category
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener la categoría'
    });
  }
});

// Crear nueva categoría
app.post('/api/categories', (req, res) => {
  try {
    const { nombre } = req.body;

    // Validaciones
    if (!nombre || typeof nombre !== 'string' || nombre.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'El nombre de la categoría es requerido'
      });
    }

    if (nombre.length < 2 || nombre.length > 50) {
      return res.status(400).json({
        success: false,
        message: 'El nombre debe tener entre 2 y 50 caracteres'
      });
    }

    // Verificar si la categoría ya existe
    const categoryExists = categories.find(c => 
      c.nombre.toLowerCase() === nombre.trim().toLowerCase()
    );

    if (categoryExists) {
      return res.status(400).json({
        success: false,
        message: 'La categoría ya existe'
      });
    }

    // Crear nueva categoría
    const newCategory = {
      id: nextCategoryId++,
      nombre: nombre.trim(),
      fecha_creacion: new Date()
    };

    categories.push(newCategory);

    res.status(201).json({
      success: true,
      message: 'Categoría creada exitosamente',
      category: newCategory
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al crear la categoría'
    });
  }
});

// Actualizar categoría
app.put('/api/categories/:id', (req, res) => {
  try {
    const categoryId = parseInt(req.params.id);
    const { nombre } = req.body;

    // Validaciones
    if (!nombre || typeof nombre !== 'string' || nombre.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'El nombre de la categoría es requerido'
      });
    }

    const categoryIndex = categories.findIndex(c => c.id === categoryId);
    
    if (categoryIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Categoría no encontrada'
      });
    }

    // Verificar si el nuevo nombre ya existe (excluyendo la actual)
    const categoryExists = categories.find((c, index) => 
      index !== categoryIndex && 
      c.nombre.toLowerCase() === nombre.trim().toLowerCase()
    );

    if (categoryExists) {
      return res.status(400).json({
        success: false,
        message: 'Ya existe otra categoría con ese nombre'
      });
    }

    // Actualizar categoría
    categories[categoryIndex] = {
      ...categories[categoryIndex],
      nombre: nombre.trim()
    };

    res.json({
      success: true,
      message: 'Categoría actualizada exitosamente',
      category: categories[categoryIndex]
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al actualizar la categoría'
    });
  }
});

// Eliminar categoría
app.delete('/api/categories/:id', (req, res) => {
  try {
    const categoryId = parseInt(req.params.id);
    const categoryIndex = categories.findIndex(c => c.id === categoryId);
    
    if (categoryIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Categoría no encontrada'
      });
    }

    // Verificar si hay productos usando esta categoría
    const categoryName = categories[categoryIndex].nombre;
    const productsWithCategory = products.filter(p => 
      p.categoria.toLowerCase() === categoryName.toLowerCase()
    );

    if (productsWithCategory.length > 0) {
      return res.status(400).json({
        success: false,
        message: `No se puede eliminar la categoría "${categoryName}" porque ${productsWithCategory.length} producto(s) la usan`
      });
    }

    const deletedCategory = categories.splice(categoryIndex, 1)[0];

    res.json({
      success: true,
      message: 'Categoría eliminada exitosamente',
      category: deletedCategory
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al eliminar la categoría'
    });
  }
});

// 4. MANEJO DE RUTAS NO ENCONTRADAS
app.use('/api', (req, res) => { 
  res.status(404).json({
    success: false,
    message: `Ruta no encontrada: ${req.method} ${req.originalUrl}`
  });
});

// 5. INICIAR SERVIDOR
app.listen(PORT, () => {
  console.log('=' .repeat(50));
  console.log('SERVIDOR INICIADO CORRECTAMENTE');
  console.log('=' .repeat(50));
  console.log(`URL: http://localhost:${PORT}`);
  console.log(`Productos iniciales: ${products.length}`);
  console.log(`Categorías iniciales: ${categories.length}`);
  console.log('');
  console.log('ENDPOINTS DISPONIBLES:');
  console.log('   GET  /api              - Health Check');
  console.log('   GET  /api/products     - Obtener productos');
  console.log('   POST /api/products     - Crear producto');
  console.log('   GET  /api/categories   - Obtener categorías');
  console.log('   POST /api/categories   - Crear categoría');
  console.log('=' .repeat(50));
});

// Exportar la app para uso en tests o módulos externos
export default app;