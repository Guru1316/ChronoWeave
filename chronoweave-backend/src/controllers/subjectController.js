import Subject from '../models/Subject.js';

// CREATE
export const createSubject = async (req, res) => {
  try {
    const subject = await Subject.create(req.body);
    res.json(subject);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET ALL
export const getSubjects = async (req, res) => {
  try {
    const subjects = await Subject.find();
    res.json(subjects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET ONE
export const getSubject = async (req, res) => {
  try {
    const subject = await Subject.findById(req.params.id);
    res.json(subject);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE
export const updateSubject = async (req, res) => {
  try {
    const subject = await Subject.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(subject);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE
export const deleteSubject = async (req, res) => {
  try {
    await Subject.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Subject deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};