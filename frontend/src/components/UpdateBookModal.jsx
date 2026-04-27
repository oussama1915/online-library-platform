import React, { useState, useEffect } from 'react';

const UpdateBookModal = ({ isOpen, onClose, book, onUpdate }) => {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    genre: 'fiction',
    quantity: 1,
    price: 0,
    imgUrl: ''
  });

  useEffect(() => {
    if (book) {
      setFormData({
        title: book.title || '',
        author: book.author || '',
        genre: book.genre || 'fiction',
        quantity: book.quantity || 1,
        price: book.price || 0,
        imgUrl: book.imgUrl || ''
      });
    }
  }, [book]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleQuantityChange = (delta) => {
    setFormData(prev => ({
      ...prev,
      quantity: Math.max(1, prev.quantity + delta)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`http://localhost:8091/updateBook/${book.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        alert('Book updated successfully');
        onUpdate(); // refresh book list
        onClose();
      } else {
        const msg = await response.text();
        alert('Error: ' + msg);
      }
    } catch (error) {
      console.error(error);
      alert('Network error');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <h2>Update Book</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title</label>
            <input type="text" name="title" value={formData.title} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Author</label>
            <input type="text" name="author" value={formData.author} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Genre</label>
            <select name="genre" value={formData.genre} onChange={handleChange}>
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
              <input type="number" name="quantity" value={formData.quantity} onChange={handleChange} min="1" step="1" />
              <button type="button" onClick={() => handleQuantityChange(1)}>+</button>
            </div>
          </div>
          <div className="form-group">
            <label>Price ($)</label>
            <input type="number" name="price" value={formData.price} onChange={handleChange} min="0" step="0.01" required />
          </div>
          <div className="form-group">
            <label>Image URL</label>
            <input type="text" name="imgUrl" value={formData.imgUrl} onChange={handleChange} placeholder="https://..." />
          </div>
          <button type="submit" className="submit-btn">Update Book</button>
        </form>
      </div>
    </div>
  );
};

export default UpdateBookModal;