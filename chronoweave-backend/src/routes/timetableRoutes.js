import express from 'express';
import {
  generateTimetable,
  getTimetables,
  getTimetable,
  deleteTimetable
} from '../controllers/timetableController.js';

import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

// Generate timetable
router.post('/generate', authMiddleware, generateTimetable);

// Get all timetables
router.get('/', authMiddleware, getTimetables);

// Get one timetable
router.get('/:id', authMiddleware, getTimetable);

// Delete timetable
router.delete('/:id', authMiddleware, deleteTimetable);

export default router;