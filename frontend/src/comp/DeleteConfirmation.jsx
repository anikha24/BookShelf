import React from 'react';

const DeleteConfirmation = ({ book, onConfirm, onCancel }) => {
  return (
    <div className="modal">
      <p>Are you sure you want to delete "{book.title}"?</p>
      <button onClick={onConfirm}>Yes, Delete</button>
      <button onClick={onCancel}>Cancel</button>
    </div>
  );
};

export default DeleteConfirmation;
