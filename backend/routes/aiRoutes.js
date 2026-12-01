import express from 'express';
import {
  getRecommendations,
  getSmartSavings,
  getExpenseForecast,
  chatWithAiAssistant
} from '../controllers/aiController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/recommendations', getRecommendations);
router.get('/savings-engine', getSmartSavings);
router.get('/forecast', getExpenseForecast);
router.post('/assistant', chatWithAiAssistant);

export default router;
