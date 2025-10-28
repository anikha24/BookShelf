import React, { useState } from 'react';
import api from '../api';

const AddBookForm = ({ onBookAdded }) => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [genre, setGenre] = useState('');
  const [price, setPrice] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post('/books', {
        title, author, genre, price: Number(price)
      });
      onBookAdded(response.data);
      setTitle(''); setAuthor(''); setGenre(''); setPrice('');
    } catch (error) {
      console.error(error);
      alert('Failed to add book');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" required/>
      <input value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Author" required/>
      <input value={genre} onChange={(e) => setGenre(e.target.value)} placeholder="Genre" required/>
      <input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Price" required type="number"/>
      <button type="submit">Add Book</button>
    </form>
  );
};

export default AddBookForm;
