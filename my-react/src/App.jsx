import React, { useState } from "react";
import './App.css';

function App() {
  const [notes, setNotes] = useState([]);
  const [noteText, setNoteText] = useState("");
  const [noteTag, setNoteTag] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [viewNote, setViewNote] = useState(null); // New state for viewing note

  // Add or update note
  const handleAddNote = () => {
    if (!noteText.trim() || !noteTag.trim()) return;
    if (editId !== null) {
      setNotes(notes.map(n =>
        n.id === editId ? { ...n, text: noteText, tag: noteTag } : n
      ));
      setEditId(null);
    } else {
      setNotes([
        ...notes,
        { id: Date.now(), text: noteText, tag: noteTag }
      ]);
    }
    setNoteText("");
    setNoteTag("");
  };

  // Delete note
  const handleDelete = id => {
    setNotes(notes.filter(n => n.id !== id));
    if (viewNote && viewNote.id === id) setViewNote(null); // Remove view if deleted
  };

  // Edit note
  const handleEdit = note => {
    setNoteText(note.text);
    setNoteTag(note.tag);
    setEditId(note.id);
  };

  // View note
  const handleView = note => {
    setViewNote(note);
  };

  // Filter notes by search
  const filteredNotes = notes.filter(
    n =>
      n.text.toLowerCase().includes(search.toLowerCase()) ||
      n.tag.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="notes-container">
      <h2>Digital Notes Manager</h2>
      <input
        type="text"
        placeholder="Enter note"
        value={noteText}
        onChange={e => setNoteText(e.target.value)}
        style={{ width: "60%", marginRight: 8 }}
      />
      <input
        type="text"
        placeholder="Enter tag"
        value={noteTag}
        onChange={e => setNoteTag(e.target.value)}
        style={{ width: "25%", marginRight: 8 }}
      />
      <button onClick={handleAddNote}>
        {editId !== null ? "Update Note" : "Add Note"}
      </button>
      <br /><br />
      <input
        type="text"
        placeholder="Search notes or tags"
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ width: "100%", marginBottom: 16 }}
      />
      <ul>
        {filteredNotes.map(note => (
          <li key={note.id} style={{ marginBottom: 8 }}>
            <strong>{note.text}</strong> <em>({note.tag})</em>
            <button onClick={() => handleView(note)} style={{ marginLeft: 8, background: "#22c55e" }}>View</button>
            <button onClick={() => handleEdit(note)} style={{ marginLeft: 8 }}>Edit</button>
            <button onClick={() => handleDelete(note.id)} style={{ marginLeft: 4 }}>Delete</button>
          </li>
        ))}
      </ul>
      {viewNote && (
        <div style={{ marginTop: 24, padding: 16, background: "#f1f5f9", borderRadius: 8 }}>
          <h3>Note Details</h3>
          <p><strong>Note:</strong> {viewNote.text}</p>
          <p><strong>Tag:</strong> {viewNote.tag}</p>
          <button onClick={() => setViewNote(null)} style={{ background: "#e11d48" }}>Close</button>
        </div>
      )}
    </div>
  );
}

export default App;