import express from 'express';
import {
  getBudget,
  setMonthlyBudget,
  getExpenseAnalytics
} from '../controllers/budgetController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/', getBudget);
router.put('/set-limit', setMonthlyBudget);
router.get('/analytics', getExpenseAnalytics);

export default router;
