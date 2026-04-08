import mongoose from 'mongoose';

const facultySchema = new mongoose.Schema({
  name: String,
  subjects: [String],
  maxClassesPerDay: Number,
  availability: {
    type: Map,
    of: [String] // e.g., Monday: ['slot1', 'slot2']
  },
  avgLeavesPerMonth: Number
});

export default mongoose.model('Faculty', facultySchema);