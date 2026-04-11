import axios from 'axios';
import Timetable from '../models/Timetable.js';
import Subject from '../models/Subject.js';
import Faculty from '../models/Faculty.js';
import Room from '../models/Room.js';

export const generateTimetable = async (req, res) => {
  try {
    const { department, semester } = req.body;

    // Fetch subjects from DB

    const subjects = await Subject.find();
    const faculties = await Faculty.find();
    const rooms = await Room.find();

    const response = await axios.post('https://chronoweave-ai.onrender.com/generate', {
      subjects,
      faculties,
      rooms
    });

    const schedule = response.data.best;
    const score = response.data.score;

    const timetable = await Timetable.create({
      department,
      semester,
      schedule,
      generatedAt: new Date()
    });

    res.json(timetable);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

// GET ALL
export const getTimetables = async (req, res) => {
  try {
    const timetables = await Timetable.find();
    res.json(timetables);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET ONE
export const getTimetable = async (req, res) => {
  try {
    const timetable = await Timetable.findById(req.params.id);
    res.json(timetable);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE
export const deleteTimetable = async (req, res) => {
  try {
    await Timetable.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Timetable deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
