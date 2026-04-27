import React from 'react';

const CartModal = ({ isOpen, onClose, cart, onRemove, onCheckout }) => {
  if (!isOpen) return null;

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card cart-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <h2>Your Cart</h2>
        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            <div className="cart-items">
             {cart.map(item => (
            <div key={`${item.id}-${item.cartType}`} className="cart-item">
             <div className="cart-item-info">
            <strong>{item.title}</strong> – {item.cartType === 'buy' ? 'Buy' : 'Borrow'} – 
            Quantity: {item.quantity} – Total: ${(item.price * item.quantity).toFixed(2)}
            </div>
    <button className="remove-btn" onClick={() => onRemove(item.id, item.cartType)}>Remove</button>
  </div>
))}
            </div>
            <div className="cart-total">
              <strong>Total: ${totalPrice.toFixed(2)}</strong>
            </div>
            <button className="checkout-btn" onClick={onCheckout}>Place Order</button>
          </>
        )}
      </div>
    </div>
  );
};

export default CartModal;