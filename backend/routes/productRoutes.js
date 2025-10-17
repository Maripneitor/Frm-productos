import express from 'express';
import { createProduct, getProducts, updateProduct } from '../controllers/productController.js';

const router = express.Router();

router.post('/products', createProduct);
router.get('/products', getProducts);
router.put('/products/:id', updateProduct);

export { router as productRoutes };