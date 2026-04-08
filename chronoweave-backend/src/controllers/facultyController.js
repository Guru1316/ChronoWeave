import Faculty from '../models/Faculty.js';

// CREATE
export const createFaculty = async (req, res) => {
  try {
    const faculty = await Faculty.create(req.body);
    res.json(faculty);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET ALL
export const getFaculties = async (req, res) => {
  try {
    const faculties = await Faculty.find();
    res.json(faculties);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET ONE
export const getFaculty = async (req, res) => {
  try {
    const faculty = await Faculty.findById(req.params.id);
    res.json(faculty);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE
export const updateFaculty = async (req, res) => {
  try {
    const faculty = await Faculty.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(faculty);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE
export const deleteFaculty = async (req, res) => {
  try {
    await Faculty.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Faculty deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};