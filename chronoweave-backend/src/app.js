import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import facultyRoutes from './routes/facultyRoutes.js';
import subjectRoutes from './routes/subjectRoutes.js';
import roomRoutes from './routes/roomRoutes.js';
import timetableRoutes from './routes/timetableRoutes.js';

dotenv.config();
connectDB();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/faculty', facultyRoutes);
app.use('/api/subjects', subjectRoutes);
app.use('/api/rooms', roomRoutes);
app.use('/api/timetable', timetableRoutes);

// Serve statically built React frontend
const frontendBuildPath = path.join(__dirname, '../../chronoweave-frontend/dist');
app.use(express.static(frontendBuildPath));

// Handle React Router wildcards
app.use((req, res, next) => {
  if (req.method !== 'GET') return next();
  res.sendFile(path.join(frontendBuildPath, 'index.html'));
});

export default app;
