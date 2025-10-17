import { create, getAll, update, getById, remove } from '../models/productModel.js';
import * as categoryModel from '../models/categoryModel.js';

const getCategoryId = async (categoryName) => {
  const categories = await categoryModel.getAll();
  let category = categories.find(cat => cat.nombre.toLowerCase() === categoryName.toLowerCase());

  if (!category) {
    category = await categoryModel.create({ nombre: categoryName });
  }

  return category.id;
};

export const createProduct = (req, res) => {
  const { nombre, precio, categoria } = req.body;

  if (!nombre || !precio || !categoria) {
    return res.status(400).json({
      success: false,
      message: 'Todos los campos son requeridos'
    });
  }

  if (isNaN(precio) || parseFloat(precio) <= 0) {
    return res.status(400).json({
      success: false,
      message: 'El precio debe ser un número mayor a 0'
    });
  }

  if (nombre.length < 2 || nombre.length > 100) {
    return res.status(400).json({
      success: false,
      message: 'El nombre debe tener entre 2 y 100 caracteres'
    });
  }

  const handleCreate = async () => {
    try {
      const categoria_id = await getCategoryId(categoria);
      const newProduct = await create({ 
        nombre: nombre.trim(), 
        precio: parseFloat(precio), 
        categoria_id 
      });
      
      res.status(201).json({
        success: true,
        message: 'Producto creado exitosamente',
        product: newProduct
      });
    } catch (error) {
      console.error('Error insertando producto:', error);
      res.status(500).json({
        success: false,
        message: 'Error del servidor'
      });
    }
  };

  if (create.length === 2) {
    const productData = {
      nombre: nombre.trim(),
      precio: parseFloat(precio),
      categoria: parseInt(categoria)
    };

    create(productData, (error, results) => {
      if (error) {
        console.error('Error insertando producto:', error);
        return res.status(500).json({
          success: false,
          message: 'Error del servidor'
        });
      }

      res.status(201).json({
        success: true,
        message: 'Producto creado exitosamente',
        productId: results.insertId
      });
    });
  } else {
    handleCreate();
  }
};

export const getProducts = (req, res) => {
  if (getAll.length === 1) {
    getAll((error, results) => {
      if (error) {
        console.error('Error obteniendo productos:', error);
        return res.status(500).json({
          success: false,
          message: 'Error del servidor'
        });
      }

      res.status(200).json({
        success: true,
        products: results
      });
    });
  } else {
    getAll()
      .then(products => {
        res.status(200).json({
          success: true,
          products: products
        });
      })
      .catch(error => {
        console.error('Error obteniendo productos:', error);
        res.status(500).json({
          success: false,
          message: 'Error del servidor'
        });
      });
  }
};

export const updateProduct = (req, res) => {
  const { id } = req.params;
  const { nombre, precio, categoria } = req.body;

  if (!nombre || !precio || !categoria) {
    return res.status(400).json({
      success: false,
      message: 'Todos los campos son requeridos'
    });
  }

  if (isNaN(precio) || parseFloat(precio) <= 0) {
    return res.status(400).json({
      success: false,
      message: 'El precio debe ser un número mayor a 0'
    });
  }

  const handleUpdate = async () => {
    try {
      const categoria_id = await getCategoryId(categoria);
      await update(id, { 
        nombre: nombre.trim(), 
        precio: parseFloat(precio), 
        categoria_id 
      });
      
      res.status(200).json({
        success: true,
        message: 'Producto actualizado exitosamente'
      });
    } catch (error) {
      console.error('Error actualizando producto:', error);
      res.status(500).json({
        success: false,
        message: 'Error del servidor'
      });
    }
  };

  if (update.length === 3) {
    const productData = {
      nombre: nombre.trim(),
      precio: parseFloat(precio),
      categoria: parseInt(categoria)
    };

    update(id, productData, (error, results) => {
      if (error) {
        console.error('Error actualizando producto:', error);
        return res.status(500).json({
          success: false,
          message: 'Error del servidor'
        });
      }

      res.status(200).json({
        success: true,
        message: 'Producto actualizado exitosamente'
      });
    });
  } else {
    handleUpdate();
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    await remove(id);
    res.json({
      success: true,
      message: 'Producto eliminado exitosamente'
    });
  } catch (error) {
    console.error('Error eliminando producto:', error);
    res.status(500).json({
      success: false,
      message: 'Error del servidor'
    });
  }
};