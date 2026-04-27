import React from 'react';

const BookCard = ({ book, onBuy, onBorrow, userRole, onDelete, onUpdate }) => {
  const isAvailable = book.quantity > 0;
  return (
    <div className="book-card">
      <img src={book.imgUrl || book.coverImage || 'https://via.placeholder.com/200x300?text=No+Cover'} alt={book.title} className="book-cover" />
      <div className="book-info">
        <h3>{book.title}</h3>
        <p><strong>Author:</strong> {book.author}</p>
        <p><strong>Genre:</strong> {book.genre}</p>
        <p><strong>Price:</strong> ${book.price.toFixed(2)}</p>
        <p className="description">{book.description}</p>
        <div className="card-buttons">
  {userRole === 'admin' ? (
    <>
      <button className="update-btn" onClick={() => onUpdate(book)}>Update</button>
      <button className="delete-btn" onClick={() => onDelete(book.id)}>Delete</button>
    </>
  ) : (
    isAvailable ? (
      <>
        <button className="buy-btn" onClick={() => onBuy(book)}>Buy</button>
        <button className="borrow-btn" onClick={() => onBorrow(book)}>Borrow</button>
      </>
    ) : (
      <button className="disabled-btn" disabled>Out of Stock</button>
    )
  )}
</div>
      </div>
    </div>
  );
};

export default BookCard;