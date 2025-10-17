import { create, getAll, update, remove } from '../models/categoryModel.js';

export const createCategory = (req, res) => {
  const { nombre } = req.body;

  if (!nombre || nombre.trim().length === 0) {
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

  create(nombre.trim(), (error, results) => {
    if (error) {
      if (error.code === 'ER_DUP_ENTRY') {
        return res.status(400).json({
          success: false,
          message: 'La categoría ya existe'
        });
      }
      console.error('Error insertando categoría:', error);
      return res.status(500).json({
        success: false,
        message: 'Error del servidor'
      });
    }

    res.status(201).json({
      success: true,
      message: 'Categoría creada exitosamente',
      categoryId: results.insertId
    });
  });
};

export const getCategories = (req, res) => {
  getAll((error, results) => {
    if (error) {
      console.error('Error obteniendo categorías:', error);
      return res.status(500).json({
        success: false,
        message: 'Error del servidor'
      });
    }

    res.status(200).json({
      success: true,
      categories: results
    });
  });
};

export const updateCategory = (req, res) => {
  const { id } = req.params;
  const { nombre } = req.body;

  if (!nombre || nombre.trim().length === 0) {
    return res.status(400).json({
      success: false,
      message: 'El nombre de la categoría es requerido'
    });
  }

  update(id, nombre.trim(), (error, results) => {
    if (error) {
      if (error.code === 'ER_DUP_ENTRY') {
        return res.status(400).json({
          success: false,
          message: 'La categoría ya existe'
        });
      }
      console.error('Error actualizando categoría:', error);
      return res.status(500).json({
        success: false,
        message: 'Error del servidor'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Categoría actualizada exitosamente'
    });
  });
};

export const deleteCategory = (req, res) => {
  const { id } = req.params;

  remove(id, (error, results) => {
    if (error) {
      console.error('Error eliminando categoría:', error);
      return res.status(500).json({
        success: false,
        message: 'No se puede eliminar la categoría porque hay productos asociados'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Categoría eliminada exitosamente'
    });
  });
};