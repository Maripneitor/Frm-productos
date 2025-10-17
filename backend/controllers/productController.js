import { create, getAll, update, getById } from '../models/productModel.js';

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
};

export const getProducts = (req, res) => {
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
};