// src/App.jsx

import { useState, useEffect } from 'react';
import { getBooks, addBook, deleteBook } from './api/books';
import BookList from './components/BookList';
import AddBookForm from './components/AddBookForm';
import './App.css';

function App() {
  const [books, setBooks] = useState([]);        // масив книг
  const [loading, setLoading] = useState(true);  // стан завантаження
  const [error, setError] = useState(null);       // помилка (якщо є)

  // Завантажуємо книги при старті застосунку
  useEffect(() => {
    fetchBooks();
  }, []);

  // Функція завантаження книг з сервера
  const fetchBooks = async () => {
    try {
      setLoading(true);
      const data = await getBooks();
      setBooks(data);
    } catch (err) {
      setError('Не вдалося завантажити книги. Перевірте, чи запущений сервер.');
    } finally {
      setLoading(false);
    }
  };

  // Функція додавання нової книги
  const handleAddBook = async (newBook) => {
    try {
      const created = await addBook(newBook);
      setBooks([...books, created]); // додаємо нову книгу до списку
    } catch (err) {
      alert('Помилка при додаванні книги!');
    }
  };

  // Функція видалення книги
  const handleDeleteBook = async (id) => {
    const confirmed = window.confirm('Ви впевнені, що хочете видалити цю книгу?');
    if (!confirmed) return;

    try {
      await deleteBook(id);
      setBooks(books.filter((book) => book.id !== id)); // прибираємо зі списку
    } catch (err) {
      alert('Помилка при видаленні книги!');
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>📚 Бібліотека книг</h1>
        <p>Перегляд та додавання книг</p>
      </header>

      <main className="app-main">
        {/* Форма додавання нової книги */}
        <AddBookForm onAdd={handleAddBook} />

        {/* Заголовок списку */}
        <h2 className="list-heading">
          Список книг
          {!loading && <span className="book-count">({books.length})</span>}
        </h2>

        {/* Стан: завантаження */}
        {loading && <p className="status-msg">⏳ Завантаження...</p>}

        {/* Стан: помилка */}
        {error && <p className="error-msg">❌ {error}</p>}

        {/* Список книг */}
        {!loading && !error && (
          <BookList books={books} onDelete={handleDeleteBook} />
        )}
      </main>
    </div>
  );
}

export default App;