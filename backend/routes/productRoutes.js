import express from 'express';
import {
  getAllProducts,
  getProductById,
  getCategories,
  getFeaturedDeals
} from '../controllers/productController.js';

const router = express.Router();

router.get('/', getAllProducts);
router.get('/categories/list', getCategories);
router.get('/featured/deals', getFeaturedDeals);
router.get('/:id', getProductById);

export default router;
