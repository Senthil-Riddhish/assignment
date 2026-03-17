// server/controllers/noteController.js

let notes = [];
let nextId = 1;

exports.createNote = (req, res) => {
  const { title, content, imageUrl } = req.body;
  if (!title || !content) {
    return res.status(400).json({ error: "Title and content are required" });
  }
  const newNote = {
    id: nextId++,
    title,
    content,
    imageUrl: imageUrl || "",
    createdAt: new Date().toISOString()
  };
  notes.push(newNote);
  res.status(201).json(newNote);
};

exports.getAllNotes = (req, res) => {
  res.status(200).json(notes);
};

exports.getNoteById = (req, res) => {
  const noteId = parseInt(req.params.id, 10);
  const note = notes.find(n => n.id === noteId);

  if (!note) {
    return res.status(404).json({ error: "Note not found" });
  }

  res.status(200).json(note);
};

exports.updateNote = (req, res) => {
  const noteId = parseInt(req.params.id, 10);
  const { title, content, imageUrl } = req.body;

  const noteIndex = notes.findIndex(n => n.id === noteId);
  if (noteIndex === -1) {
    return res.status(404).json({ error: "Note not found" });
  }

  const updatedNote = { 
    ...notes[noteIndex], 
    title: title || notes[noteIndex].title, 
    content: content || notes[noteIndex].content,
    imageUrl: imageUrl !== undefined ? imageUrl : notes[noteIndex].imageUrl
  };
  notes[noteIndex] = updatedNote;

  res.status(200).json(updatedNote);
};

exports.deleteNote = (req, res) => {
  const noteId = parseInt(req.params.id, 10);
  const noteIndex = notes.findIndex(n => n.id === noteId);

  if (noteIndex === -1) {
    return res.status(404).json({ error: "Note not found" });
  }

  const deletedNote = notes.splice(noteIndex, 1)[0];
  res.status(200).json(deletedNote);
};
