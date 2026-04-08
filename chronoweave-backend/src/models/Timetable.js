import mongoose from 'mongoose';

const timetableSchema = new mongoose.Schema({
  department: String,
  semester: Number,
  schedule: Object, // AI generated structure
  generatedAt: Date
});

export default mongoose.model('Timetable', timetableSchema);