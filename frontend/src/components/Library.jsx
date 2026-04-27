import React from 'react';

const Library = ({ purchasedBooks, borrowedBooks }) => {
  return (
    <div className="library-container">
      <h2>My Library</h2>
      <h3>Purchased Books</h3>
      {purchasedBooks.length === 0 ? (
        <p>No purchased books yet.</p>
      ) : (
        <div className="books-grid">
          {purchasedBooks.map(book => (
            <div key={book.id} className="book-card">
              <img
                src={book.imgUrl || book.coverImage || 'https://via.placeholder.com/200x300?text=No+Cover'}
                alt={book.title}
                className="book-cover"
              />
              <div className="book-info">
                <h3>{book.title}</h3>
                <p>{book.author}</p>
                <p>Genre: {book.genre}</p>
                <p>Quantity owned: {book.quantity}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      <h3>Borrowed Books</h3>
      {borrowedBooks.length === 0 ? (
        <p>No borrowed books yet.</p>
      ) : (
        <div className="books-grid">
          {borrowedBooks.map(book => (
            <div key={book.id} className="book-card">
              <img
                src={book.imgUrl || book.coverImage || 'https://via.placeholder.com/200x300?text=No+Cover'}
                alt={book.title}
                className="book-cover"
              />
              <div className="book-info">
                <h3>{book.title}</h3>
                <p>{book.author}</p>
                <p>Due date: {book.dueDate ? new Date(book.dueDate).toLocaleDateString() : 'Not specified'}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Library;