import React, { useState } from 'react';

const AdminDashboard = ({ isOpen, onClose }) => {
  const [book, setBook] = useState({
    title: '',
    author: '',
    genre: 'fiction',
    quantity: 1,
    price: 0,
    imageUrl: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBook(prev => ({ ...prev, [name]: value }));
  };

  const handleQuantityChange = (delta) => {
    setBook(prev => ({
      ...prev,
      quantity: Math.max(1, prev.quantity + delta)
    }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    // Préparez les données en format x-www-form-urlencoded
    const formData = new URLSearchParams();
    formData.append('title', book.title);
    formData.append('author', book.author);
    formData.append('genre', book.genre);
    formData.append('imgUrl', book.imageUrl);
    formData.append('Quantity', book.quantity);
    formData.append('Price', book.price);

    const response = await fetch('http://localhost:8091/addBook', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: formData
    });
    const result = await response.text();
    if (response.ok) {
      alert(result); // "book added" ou autre
      // Fermer le modal et rafraîchir la liste des livres
      onBookAdded();   // fonction passée par App
      onClose();       // ferme le modal
    } else {
      alert('Erreur : ' + result);
    }
  } catch (error) {
    console.error(error);
    alert('Erreur réseau');
  }
};
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card dashboard-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <h1>Admin Dashboard</h1>
        <h2>Add New Book</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title</label>
            <input type="text" name="title" value={book.title} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Author</label>
            <input type="text" name="author" value={book.author} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Genre</label>
            <select name="genre" value={book.genre} onChange={handleChange}>
              <option value="fiction">Fiction</option>
              <option value="non-fiction">Non-Fiction</option>
              <option value="science">Science</option>
              <option value="fantasy">Fantasy</option>
              <option value="biography">Biography</option>
            </select>
          </div>
          <div className="form-group">
            <label>Quantity</label>
            <div className="quantity-control">
              <button type="button" onClick={() => handleQuantityChange(-1)}>-</button>
              <input type="number" name="quantity" value={book.quantity} onChange={handleChange} min="1" step="1" />
              <button type="button" onClick={() => handleQuantityChange(1)}>+</button>
            </div>
          </div>
          <div className="form-group">
            <label>Price ($)</label>
            <input type="number" name="price" value={book.price} onChange={handleChange} min="0" step="0.01" required />
          </div>
          <div className="form-group">
            <label>Image URL</label>
            <input
              type="text"
              name="imageUrl"
              value={book.imageUrl}
              onChange={handleChange}
              placeholder="https://example.com/cover.jpg"
            />
          </div>
          <button type="submit" className="submit-btn">Add Book</button>
        </form>
      </div>
    </div>
  );
};

export default AdminDashboard;