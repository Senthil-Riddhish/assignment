import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Notes.css";
import { IoAddCircleOutline } from "react-icons/io5";
import Swal from 'sweetalert2'

const API_URL = "http://localhost:5001/api/notes";

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewNote, setViewNote] = useState(null);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    const res = await axios.get(API_URL);
    setNotes(res.data);
  };

  const openAddModal = () => {
    setEditId(null);
    setTitle("");
    setContent("");
    setImageUrl("");
    setIsModalOpen(true);
  };

  const openEditModal = (note) => {
    setEditId(note.id);
    setTitle(note.title);
    setContent(note.content);
    setImageUrl(note.imageUrl || "");
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTitle("");
    setContent("");
    setImageUrl("");
    setEditId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !content) return;

    if (editId) {
      await axios.put(`${API_URL}/${editId}`, { title, content, imageUrl });
    } else {
      await axios.post(API_URL, { title, content, imageUrl });
    }

    closeModal();

    if (editId) {
      Swal.fire({
      title: "Good job!",
      text: "You have updated the note successfully!",
      icon: "success"
    });
    } else {
      Swal.fire({
      title: "Good job!",
      text: "You have added the note successfully!",
      icon: "success"
    });
    }
    fetchNotes();
  };

  const handleDelete = async (id) => {
      await axios.delete(`${API_URL}/${id}`);
      fetchNotes();
      Swal.fire({
      title: "Good job!",
      text: "You have deleted the note successfully!",
      icon: "success"
    });
  };

  const handleImageError = (e) => {
    e.target.src =
      "https://images.unsplash.com/photo-1517842645767-c639042777db?w=600&q=80";
  };

  const DEFAULT_IMAGE =
    "https://images.unsplash.com/photo-1517842645767-c639042777db?w=600&q=80";

  return (
    <div className="notes-page">
      {/* Header */}
      <header className="notes-header">
        <div className="header-inner">
          <div className="header-eyebrow">YOUR WORKSPACE</div>
          <span className="header-title">My Notes</span>
          <p className="header-subtitle">
            {notes.length} {notes.length === 1 ? "note" : "notes"} saved
          </p>
        </div>
        <button className="fab-add" onClick={openAddModal} aria-label="Add note">
          <IoAddCircleOutline />
          <span>New Note</span>
        </button>
      </header>

      {/* Notes Grid */}
      <main className="notes-main">
        <div className="notes-grid">
          {notes.length === 0 && (
            <div className="empty-state" onClick={openAddModal}>
              <div className="empty-icon">
                <IoAddCircleOutline />
              </div>
              <p>No notes yet. Click to create your first one.</p>
            </div>
          )}

          {notes.map((note, i) => (
            <article
              key={note.id}
              className="note-card"
              style={{ "--delay": `${i * 60}ms` }}
            >
              <div className="card-image-wrap">
                <img
                  src={note.imageUrl || DEFAULT_IMAGE}
                  onError={handleImageError}
                  alt={note.title}
                  className="card-image"
                />
                <div className="card-image-overlay" />
              </div>

              <div className="card-body">
                <h3 className="card-title">{note.title}</h3>
                <p className="card-preview">{note.content}</p>
              </div>

              <div className="card-footer">
                <button
                  className="btn btn-view"
                  onClick={() => setViewNote(note)}
                >
                  View
                </button>
                <button
                  className="btn btn-edit"
                  onClick={() => openEditModal(note)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-delete"
                  onClick={() => handleDelete(note.id)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      </main>

      {/* ADD / EDIT MODAL */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <div
            className="modal-box"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h3>{editId ? "Edit Note" : "New Note"}</h3>
              <button className="modal-close" onClick={closeModal}>
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="note-form">
              <div className="field-group">
                <label>Title</label>
                <input
                  type="text"
                  placeholder="Give your note a title…"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="field-group">
                <label>Content</label>
                <textarea
                  rows={6}
                  placeholder="Write your thoughts here…"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  required
                />
              </div>

              <div className="field-group">
                <label>Cover Image URL <span className="optional">(optional)</span></label>
                <input
                  type="text"
                  placeholder="https://…"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-primary">
                  {editId ? "Update Note" : "Save Note"}
                </button>
                <button type="button" onClick={closeModal} className="btn-secondary">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* VIEW FULL NOTE MODAL */}
      {viewNote && (
        <div className="modal-overlay" onClick={() => setViewNote(null)}>
          <div
            className="modal-box modal-view"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="view-hero">
              <img
                src={viewNote.imageUrl || DEFAULT_IMAGE}
                onError={handleImageError}
                alt={viewNote.title}
                className="view-hero-img"
              />
              <div className="view-hero-grad" />
              <button
                className="modal-close view-close"
                onClick={() => setViewNote(null)}
              >
                ✕
              </button>
            </div>

            <div className="view-body">
              <h2 className="view-title">{viewNote.title}</h2>
              <div className="view-divider" />
              <p className="view-content">{viewNote.content}</p>
            </div>

            <div className="view-footer">
              <button
                className="btn-primary"
                onClick={() => {
                  setViewNote(null);
                  openEditModal(viewNote);
                }}
              >
                Edit Note
              </button>
              <button
                className="btn-secondary"
                onClick={() => setViewNote(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Notes;