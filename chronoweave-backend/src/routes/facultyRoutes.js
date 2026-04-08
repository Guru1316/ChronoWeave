import express from 'express';
import {
  createFaculty,
  getFaculties,
  getFaculty,
  updateFaculty,
  deleteFaculty
} from '../controllers/facultyController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', authMiddleware, createFaculty);
router.get('/', getFaculties);
router.get('/:id', getFaculty);
router.put('/:id', updateFaculty);
router.delete('/:id', deleteFaculty);

export default router;