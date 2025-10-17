import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('products');
  const [formData, setFormData] = useState({
    nombre: '',
    precio: '',
    categoria: ''
  });
  const [categoryName, setCategoryName] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [editingCategory, setEditingCategory] = useState(null);

  useEffect(() => {
    loadProducts();
    loadCategories();
  }, []);

  const loadProducts = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/products');
      if (response.data.success) {
        setProducts(response.data.products);
      }
    } catch (error) {
      console.error('Error cargando productos:', error);
      setError('Error al cargar productos');
    }
  };

  const loadCategories = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/categories');
      if (response.data.success) {
        setCategories(response.data.categories);
      }
    } catch (error) {
      console.error('Error cargando categorías:', error);
      setError('Error al cargar categorías');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validateProductForm = () => {
    if (!formData.nombre.trim()) {
      setError('El nombre es requerido');
      return false;
    }

    if (formData.nombre.length < 2 || formData.nombre.length > 100) {
      setError('El nombre debe tener entre 2 y 100 caracteres');
      return false;
    }

    if (!formData.precio || parseFloat(formData.precio) <= 0) {
      setError('El precio debe ser mayor a 0');
      return false;
    }

    if (!formData.categoria.trim()) {
      setError('La categoría es requerida');
      return false;
    }

    return true;
  };

  const validateCategoryForm = () => {
    if (!categoryName.trim()) {
      setError('El nombre de la categoría es requerido');
      return false;
    }

    if (categoryName.length < 2 || categoryName.length > 50) {
      setError('El nombre debe tener entre 2 y 50 caracteres');
      return false;
    }

    return true;
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!validateProductForm()) {
      return;
    }

    try {
      const productData = {
        nombre: formData.nombre.trim(),
        precio: parseFloat(formData.precio),
        categoria: formData.categoria.trim()
      };

      if (editingProduct) {
        await axios.put(`http://localhost:5000/api/products/${editingProduct.id}`, productData);
        setMessage('Producto actualizado exitosamente');
      } else {
        await axios.post('http://localhost:5000/api/products', productData);
        setMessage('Producto creado exitosamente');
      }

      setFormData({
        nombre: '',
        precio: '',
        categoria: ''
      });
      setEditingProduct(null);
      loadProducts();
    } catch (error) {
      if (error.response && error.response.data) {
        setError(error.response.data.message || 'Error al procesar el producto');
      } else {
        setError('Error de conexión con el servidor');
      }
    }
  };

  const handleCategorySubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!validateCategoryForm()) {
      return;
    }

    try {
      if (editingCategory) {
        await axios.put(`http://localhost:5000/api/categories/${editingCategory.id}`, {
          nombre: categoryName.trim()
        });
        setMessage('Categoría actualizada exitosamente');
      } else {
        await axios.post('http://localhost:5000/api/categories', {
          nombre: categoryName.trim()
        });
        setMessage('Categoría creada exitosamente');
      }

      setCategoryName('');
      setEditingCategory(null);
      loadCategories();
    } catch (error) {
      if (error.response && error.response.data) {
        setError(error.response.data.message || 'Error al procesar la categoría');
      } else {
        setError('Error de conexión con el servidor');
      }
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setFormData({
      nombre: product.nombre,
      precio: product.precio,
      categoria: product.categoria
    });
    setActiveTab('products');
  };

  const handleEditCategory = (category) => {
    setEditingCategory(category);
    setCategoryName(category.nombre);
  };

  const handleDeleteCategory = async (categoryId) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta categoría?')) {
      try {
        await axios.delete(`http://localhost:5000/api/categories/${categoryId}`);
        setMessage('Categoría eliminada exitosamente');
        loadCategories();
      } catch (error) {
        if (error.response && error.response.data) {
          setError(error.response.data.message || 'Error al eliminar la categoría');
        } else {
          setError('Error de conexión con el servidor');
        }
      }
    }
  };

  const handleCancelEdit = () => {
    setEditingProduct(null);
    setFormData({
      nombre: '',
      precio: '',
      categoria: ''
    });
  };

  const handleCancelCategoryEdit = () => {
    setEditingCategory(null);
    setCategoryName('');
  };

  const handleCategoryClick = (categoryName) => {
    setFormData(prev => ({
      ...prev,
      categoria: categoryName
    }));
  };

  return (
    <div className="app">
      <div className="container">
        <h1 className="app-title">🏪 Sistema de Productos</h1>
        
        <div className="tabs">
          <button 
            className={`tab-button ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            📦 Productos
          </button>
          <button 
            className={`tab-button ${activeTab === 'categories' ? 'active' : ''}`}
            onClick={() => setActiveTab('categories')}
          >
            🏷️ Categorías
          </button>
        </div>

        {activeTab === 'products' && (
          <div className="tab-content">
            <div className="main-layout">
              <div className="form-column">
                <div className="form-card">
                  <h2 className="form-title">
                    {editingProduct ? '✏️ Editar Producto' : '➕ Nuevo Producto'}
                  </h2>
                  
                  <form onSubmit={handleProductSubmit} className="product-form">
                    <div className="form-group">
                      <label htmlFor="nombre" className="form-label">
                        Nombre del Producto:
                      </label>
                      <input
                        type="text"
                        id="nombre"
                        name="nombre"
                        value={formData.nombre}
                        onChange={handleChange}
                        placeholder="Ej: Laptop HP Pavilion"
                        className="form-input"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="precio" className="form-label">
                        Precio ($):
                      </label>
                      <input
                        type="number"
                        id="precio"
                        name="precio"
                        value={formData.precio}
                        onChange={handleChange}
                        placeholder="0.00"
                        step="0.01"
                        min="0"
                        className="form-input"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="categoria" className="form-label">
                        Categoría:
                      </label>
                      <input
                        type="text"
                        id="categoria"
                        name="categoria"
                        value={formData.categoria}
                        onChange={handleChange}
                        placeholder="Ej: Electrónicos"
                        list="categorias-list"
                        className="form-input"
                      />
                      <datalist id="categorias-list">
                        {categories.map(category => (
                          <option key={category.id} value={category.nombre} />
                        ))}
                      </datalist>
                      <small className="form-help">
                        Escribe o selecciona una categoría existente
                      </small>
                    </div>

                    {categories.length > 0 && (
                      <div className="quick-categories">
                        <h4 className="quick-categories-title">Categorías rápidas:</h4>
                        <div className="category-chips">
                          {categories.slice(0, 6).map(category => (
                            <button
                              key={category.id}
                              type="button"
                              className="category-chip"
                              onClick={() => handleCategoryClick(category.nombre)}
                            >
                              {category.nombre}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="form-actions">
                      <button type="submit" className="btn btn-primary">
                        {editingProduct ? '🔄 Actualizar' : '✅ Registrar Producto'}
                      </button>
                      {editingProduct && (
                        <button 
                          type="button" 
                          className="btn btn-secondary"
                          onClick={handleCancelEdit}
                        >
                          ❌ Cancelar
                        </button>
                      )}
                    </div>
                  </form>
                </div>
              </div>

              <div className="content-column">
                <div className="content-card">
                  <div className="section-header">
                    <h2 className="section-title">📋 Lista de Productos</h2>
                    <span className="items-counter">({products.length})</span>
                  </div>
                  
                  {products.length === 0 ? (
                    <div className="empty-state">
                      <p className="empty-state-text">No hay productos registrados</p>
                      <small className="empty-state-help">
                        Crea tu primer producto usando el formulario
                      </small>
                    </div>
                  ) : (
                    <div className="products-grid">
                      {products.map(product => (
                        <div key={product.id} className="product-card">
                          <div className="product-header">
                            <h3 className="product-name">{product.nombre}</h3>
                            <span className="product-price">${product.precio}</span>
                          </div>
                          <div className="product-details">
                            <p className="product-category">
                              <strong>Categoría:</strong> {product.categoria}
                            </p>
                            <p className="product-date">
                              <small>
                                Creado: {new Date(product.fecha_creacion).toLocaleDateString()}
                              </small>
                            </p>
                          </div>
                          <button 
                            className="btn btn-edit"
                            onClick={() => handleEditProduct(product)}
                          >
                            ✏️ Editar
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'categories' && (
          <div className="tab-content">
            <div className="main-layout">
              <div className="form-column">
                <div className="form-card">
                  <h2 className="form-title">
                    {editingCategory ? '✏️ Editar Categoría' : '➕ Nueva Categoría'}
                  </h2>
                  
                  <form onSubmit={handleCategorySubmit} className="category-form">
                    <div className="form-group">
                      <label htmlFor="categoryName" className="form-label">
                        Nombre de la Categoría:
                      </label>
                      <input
                        type="text"
                        id="categoryName"
                        value={categoryName}
                        onChange={(e) => setCategoryName(e.target.value)}
                        placeholder="Ej: Electrónicos, Ropa, Hogar..."
                        className="form-input"
                      />
                    </div>

                    <div className="form-actions">
                      <button type="submit" className="btn btn-primary">
                        {editingCategory ? '🔄 Actualizar' : '✅ Crear Categoría'}
                      </button>
                      {editingCategory && (
                        <button 
                          type="button" 
                          className="btn btn-secondary"
                          onClick={handleCancelCategoryEdit}
                        >
                          ❌ Cancelar
                        </button>
                      )}
                    </div>
                  </form>

                  <div className="stats-section">
                    <h3 className="stats-title">📊 Estadísticas</h3>
                    <div className="stats-grid">
                      <div className="stat-card">
                        <span className="stat-number">{categories.length}</span>
                        <span className="stat-label">Categorías Totales</span>
                      </div>
                      <div className="stat-card">
                        <span className="stat-number">{products.length}</span>
                        <span className="stat-label">Productos Totales</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="content-column">
                <div className="content-card">
                  <div className="section-header">
                    <h2 className="section-title">🏷️ Todas las Categorías</h2>
                    <span className="items-counter">({categories.length})</span>
                  </div>
                  
                  {categories.length === 0 ? (
                    <div className="empty-state">
                      <p className="empty-state-text">No hay categorías registradas</p>
                      <small className="empty-state-help">
                        Crea tu primera categoría usando el formulario
                      </small>
                    </div>
                  ) : (
                    <div className="categories-container">
                      <div className="categories-grid">
                        {categories.map(category => (
                          <div key={category.id} className="category-item">
                            <div className="category-info">
                              <h3 className="category-name">{category.nombre}</h3>
                              <small className="category-date">
                                Creada: {new Date(category.fecha_creacion).toLocaleDateString()}
                              </small>
                            </div>
                            <div className="category-actions">
                              <button 
                                className="btn-icon btn-edit"
                                onClick={() => handleEditCategory(category)}
                                title="Editar categoría"
                              >
                                ✏️
                              </button>
                              <button 
                                className="btn-icon btn-delete"
                                onClick={() => handleDeleteCategory(category.id)}
                                title="Eliminar categoría"
                              >
                                🗑️
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {message && (
          <div className="alert alert-success">
            <span className="alert-message">{message}</span>
          </div>
        )}
        
        {error && (
          <div className="alert alert-error">
            <span className="alert-message">{error}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;