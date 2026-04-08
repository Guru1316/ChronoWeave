import mongoose from 'mongoose';

const subjectSchema = new mongoose.Schema({
  name: String,
  classesPerWeek: Number,
  isLab: Boolean,
  department: String
});

export default mongoose.model('Subject', subjectSchema);