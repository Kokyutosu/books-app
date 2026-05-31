// src/components/BookList.jsx

import BookCard from './BookCard';
import './BookList.css';

function BookList({ books, onDelete }) {
  // Якщо книг немає — показуємо повідомлення
  if (books.length === 0) {
    return (
      <div className="empty-list">
        <p>📭 Список книг порожній. Додайте першу книгу!</p>
      </div>
    );
  }

  return (
    <div className="book-list">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default BookList;