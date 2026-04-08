import mongoose from 'mongoose';

const roomSchema = new mongoose.Schema({
  name: String,
  capacity: Number,
  type: {
    type: String,
    enum: ['classroom', 'lab']
  }
});

export default mongoose.model('Room', roomSchema);