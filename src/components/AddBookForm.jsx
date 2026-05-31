// src/components/AddBookForm.jsx

import { useState } from 'react';
import './AddBookForm.css';

function AddBookForm({ onAdd }) {
  // Стан форми — три поля
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [year, setYear] = useState('');

  // Обробник натискання кнопки "Додати"
  const handleSubmit = (e) => {
    e.preventDefault(); // не даємо сторінці перезавантажитись

    // Перевірка: всі поля мають бути заповнені
    if (!title.trim() || !author.trim() || !year) {
      alert('Будь ласка, заповніть усі поля!');
      return;
    }

    // Передаємо нову книгу вгору (в App.jsx)
    onAdd({
      title: title.trim(),
      author: author.trim(),
      year: Number(year),
    });

    // Очищаємо форму після додавання
    setTitle('');
    setAuthor('');
    setYear('');
  };

  return (
    <form className="add-book-form" onSubmit={handleSubmit}>
      <h2 className="form-title">➕ Додати нову книгу</h2>

      <div className="form-group">
        <label htmlFor="title">Назва книги</label>
        <input
          id="title"
          type="text"
          placeholder="Наприклад: Кобзар"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="author">Автор</label>
        <input
          id="author"
          type="text"
          placeholder="Наприклад: Тарас Шевченко"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="year">Рік видання</label>
        <input
          id="year"
          type="number"
          placeholder="Наприклад: 1840"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          min="1"
          max="2099"
        />
      </div>

      <button type="submit" className="submit-btn">
        Додати книгу
      </button>
    </form>
  );
}

export default AddBookForm;