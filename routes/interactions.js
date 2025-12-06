import express from 'express';
import {
  createInteraction,
  getInteractionsByCompany
} from '../controllers/interactionsController.js';

const router = express.Router();

router.post('/:companyId/interactions', createInteraction);
router.get('/:companyId/interactions', getInteractionsByCompany);

export default router;
