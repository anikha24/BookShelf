import React, { useEffect, useState } from 'react';
import api from '../api';
import EditBookModal from './EditBookModal';
import DeleteConfirmation from './DeleteConfirmation';

const BookList = () => {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [showDelete, setShowDelete] = useState(false);

  const fetchBooks = async () => {
    try {
      const response = await api.get('/books');
      setBooks(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleDelete = async (id) => {
    try {
      await api.delete(`/books/${id}`);
      setBooks(books.filter(b => b._id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <table>
        <thead>
          <tr><th>Title</th><th>Author</th><th>Genre</th><th>Price</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {books.map(b => (
            <tr key={b._id}>
              <td>{b.title}</td>
              <td>{b.author}</td>
              <td>{b.genre}</td>
              <td>{b.price}</td>
              <td>
                <button onClick={() => setSelectedBook(b)}>Edit</button>
                <button onClick={() => { setSelectedBook(b); setShowDelete(true); }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedBook && <EditBookModal book={selectedBook} onClose={() => setSelectedBook(null)} onUpdate={fetchBooks} />}
      {showDelete && <DeleteConfirmation book={selectedBook} onConfirm={() => { handleDelete(selectedBook._id); setShowDelete(false); }} onCancel={() => setShowDelete(false)} />}
    </div>
  );
};

export default BookList;
