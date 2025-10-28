import React, { useState } from 'react';
import api from '../api';

const EditBookModal = ({ book, onClose, onUpdate }) => {
  const [title, setTitle] = useState(book.title);
  const [author, setAuthor] = useState(book.author);
  const [genre, setGenre] = useState(book.genre);
  const [price, setPrice] = useState(book.price);

  const handleUpdate = async () => {
    try {
      await api.put(`/books/${book._id}`, {
        title, author, genre, price: Number(price)
      });
      onUpdate();
      onClose();
    } catch (error) {
      console.error(error);
      alert('Failed to update book');
    }
  };

  return (
    <div className="modal">
      <h3>Edit Book</h3>
      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      <input value={author} onChange={(e) => setAuthor(e.target.value)} />
      <input value={genre} onChange={(e) => setGenre(e.target.value)} />
      <input value={price} onChange={(e) => setPrice(e.target.value)} type="number" />
      <button onClick={handleUpdate}>Save</button>
      <button onClick={onClose}>Cancel</button>
    </div>
  );
};

export default EditBookModal;
