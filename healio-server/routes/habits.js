import express from 'express';
import authMiddleware from '../middleware/auth.js';
import {
  getHabits,
  createHabit,
  updateHabit,
  deleteHabit,
  toggleHabit,
} from '../controllers/habitController.js';

const router = express.Router();

router.get('/',        authMiddleware, getHabits);
router.post('/',       authMiddleware, createHabit);
router.put('/:id',     authMiddleware, updateHabit);
router.delete('/:id',  authMiddleware, deleteHabit);
router.post('/:id/toggle', authMiddleware, toggleHabit);

export default router;