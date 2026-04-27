import React from 'react';
import BookCard from '../components/BookCard';

const Home = ({ books, filters, onBuy, onBorrow, userRole, onDeleteBook, onUpdateBook }) => {
  const filteredBooks = books.filter(book => {
    if (filters.title && !book.title.toLowerCase().includes(filters.title.toLowerCase())) return false;
    if (filters.author && !book.author.toLowerCase().includes(filters.author.toLowerCase())) return false;
    if (filters.genre && book.genre !== filters.genre) return false;
    if (filters.price) {
      if (filters.price === 'under10' && book.price >= 10) return false;
      if (filters.price === '10to20' && (book.price < 10 || book.price > 20)) return false;
      if (filters.price === 'over20' && book.price <= 20) return false;
    }
    return true;
  });

  return (
    <div className="content home-page">
      <h1>Welcome to the Library</h1>
      <div className="books-grid">
        {filteredBooks.length === 0 ? (
          <p>No books found.</p>
        ) : (
          filteredBooks.map(book => (
            <BookCard
              key={book.id}
              book={book}
              onBuy={onBuy}
              onBorrow={onBorrow}
              userRole={userRole}
              onDelete={onDeleteBook}
              onUpdate={onUpdateBook}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default Home;