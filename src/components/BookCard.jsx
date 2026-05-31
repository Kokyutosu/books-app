// src/components/BookCard.jsx

import './BookCard.css';

function BookCard({ book, onDelete }) {
  return (
    <div className="book-card">
      <div className="book-info">
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">✍️ {book.author}</p>
        <p className="book-year">📅 {book.year} р.</p>
      </div>
      <button
        className="delete-btn"
        onClick={() => onDelete(book.id)}
        title="Видалити книгу"
      >
        🗑️
      </button>
    </div>
  );
}

export default BookCard;