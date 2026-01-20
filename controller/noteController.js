import userModel from '../models/User.js';
import noteModel from '../models/userNote.js';

const createNote = async (req, res) => {
  try {
    const { userId } = req.params;
    const { title, text } = req.body;

    if (!title || !text) {
      return res.status(400).json({ message: 'All field are required' });
    }

    const userExist = await userModel.findById(userId);
    if (!userExist) {
      return res.status(404).json({ message: 'user not found' });
    }

    const newNote = await noteModel.create({
      title,
      text,
      user: userId,
    });

    res.json({ notes: newNote });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: 'note creation failed' });
  }
};
const getUserNote = async (req, res) => {
  try {
    const { userId } = req.params;

    const userExist = await userModel.findById(userId);
    if (!userExist) {
      return res.status(404).json({ message: 'user not found' });
    }

    const notes = await noteModel.find({ user: userId });
    res.status(200).json({ notes: notes });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: 'failed to get user note' });
  }
};
const updateNote = async (req, res) => {
  try {
    const { userId } = req.params;
    const { noteId } = req.params;
    const { title, text, completed }  = req.body;

    if(!text || !title || typeof completed !== 'boolean') {
        return res.status(400).json({ message: 'All field ar e required'})
    }

    const userExist = await userModel.findById(userId);
    if (!userExist) {
      return res.status(404).json({ message: 'user not found' });
    }
    const note = await noteModel.findById(noteId)
    if(!note) {
        return res.status(404).json({ message: 'note not found' })
    }
    
    note.title = title;
    note.text = text;
    note.completed = completed

    const updatedNote = await note.save();
    res.status(200).json({ message: 'note updated successfully', notes: updatedNote });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: 'failed to update user note' });
  }
};
const deleteNote = async (req, res) => {
  try {
    const { userId } = req.params;
    const { noteId } = req.params;

    const userExist = await userModel.findById(userId);
    if (!userExist) {
      return res.status(404).json({ message: 'user not found' });
    }

    await noteModel.findByIdAndDelete(noteId);
    res.status(200).json({ message: 'note deleted successfully ' });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: 'failed to delete user note' });
  }
};

export { createNote, getUserNote, updateNote, deleteNote };
