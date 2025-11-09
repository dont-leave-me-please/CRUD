import Note from "../models/noteModel.js";

export async function getAllNotes(req, res) {
  try {
    const notes = await Note.find().sort({ createAt: -1 });
    res.status(200).json(notes);
  } catch (error) {
    console.error("Error in the getAllNotes controller:", error);
    res.status(500).json({ message: "Server Error in getAllNotes" });
  }
}

export async function getNoteById(req, res) {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) {
      res.status(404).json({ message: "Note not found" });
    }
    res.status(200).json(note);
  } catch (error) {
    console.error("Error in the getNoteById controller:", error);
    res.status(500).json({ message: "Server Error in getNoteById" });
  }
}

export async function createNote(req, res) {
  try {
    const { title, content } = req.body;
    if (!title || !content) {
      return res.status(400).json({
        message: "Both title and content are required",
      });
    }
    const newNote = new Note({ title, content });
    await newNote.save();
    res.status(201).json(newNote);
  } catch (error) {
    console.error("Error in the createNote controller:", error);
    res.status(500).json({ message: "Server Error in createNote" });
  }
}

export async function updateNote(req, res) {
  try {
    const { title, content } = req.body;
    const updatedNote = await Note.findByIdAndUpdate(
      req.params.id,
      {
        title,
        content,
      },
      { new: true }
    );
    if (!updatedNote)
      return res.status(404).json({ message: "Note not found" });
    res.status(200).json(updatedNote);
  } catch (error) {
    console.log("Error in the updateNote controller: ", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function deleteNote(req, res) {
  try {
    const deleteNote = await Note.findByIdAndDelete(req.params.id);
    if (!deleteNote) {
      return res.status(404).json({ message: "Note not found" });
    }
    res.status(200).json({ message: "Note deleted successfully" });
  } catch (error) {
    console.error("Error in the deleteNote controller:", error);
    res.status(500).json({ message: "Server Error in deleteNote" });
  }
}
