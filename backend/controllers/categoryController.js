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

  const handleError = (error) => {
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
  };

  if (create.length === 2) {
    create(nombre.trim(), (error, results) => {
      if (error) return handleError(error);

      res.status(201).json({
        success: true,
        message: 'Categoría creada exitosamente',
        categoryId: results.insertId
      });
    });
  } else {
    create({ nombre: nombre.trim() })
      .then(newCategory => {
        res.status(201).json({
          success: true,
          message: 'Categoría creada exitosamente',
          category: newCategory
        });
      })
      .catch(handleError);
  }
};

export const getCategories = (req, res) => {
  if (getAll.length === 1) {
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
  } else {
    getAll()
      .then(categories => {
        res.status(200).json({
          success: true,
          categories: categories
        });
      })
      .catch(error => {
        console.error('Error obteniendo categorías:', error);
        res.status(500).json({
          success: false,
          message: 'Error del servidor'
        });
      });
  }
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

  const handleError = (error) => {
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
  };

  if (update.length === 3) {
    update(id, nombre.trim(), (error, results) => {
      if (error) return handleError(error);

      res.status(200).json({
        success: true,
        message: 'Categoría actualizada exitosamente'
      });
    });
  } else {
    update(id, { nombre: nombre.trim() })
      .then(() => {
        res.status(200).json({
          success: true,
          message: 'Categoría actualizada exitosamente'
        });
      })
      .catch(handleError);
  }
};

export const deleteCategory = (req, res) => {
  const { id } = req.params;

  const handleError = (error) => {
    console.error('Error eliminando categoría:', error);
    return res.status(500).json({
      success: false,
      message: 'No se puede eliminar la categoría porque hay productos asociados'
    });
  };

  if (remove.length === 2) {
    remove(id, (error, results) => {
      if (error) return handleError(error);

      res.status(200).json({
        success: true,
        message: 'Categoría eliminada exitosamente'
      });
    });
  } else {
    remove(id)
      .then(() => {
        res.status(200).json({
          success: true,
          message: 'Categoría eliminada exitosamente'
        });
      })
      .catch(handleError);
  }
};