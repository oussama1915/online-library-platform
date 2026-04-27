import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Signup from './pages/Signup';
import AdminDashboard from './pages/AdminDashboard';
import CartModal from './components/CartModal';
import Library from './components/Library';
import UpdateBookModal from './components/UpdateBookModal';
import './style.css';

const App = () => {
  // États existants
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isSignupModalOpen, setIsSignupModalOpen] = useState(false);
  const [signupError, setSignupError] = useState('');
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);

  // États pour la bibliothèque
  const [filters, setFilters] = useState({ title: '', author: '', genre: '', price: '' });
  const [cart, setCart] = useState([]);
  const [purchasedBooks, setPurchasedBooks] = useState([]);
  const [borrowedBooks, setBorrowedBooks] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [view, setView] = useState('home'); // 'home' ou 'library'

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);

  // Fonctions API et chargement initial
  const fetchBooks = async () => {
    try {
      const response = await fetch('http://localhost:8093/affichetoutlivre');
      const data = await response.json();
      setBooks(data);
    } catch (error) {
      console.error('Erreur chargement des livres', error);
    } finally {
      setLoading(false);
    }
  };

  // Récupération de la bibliothèque utilisateur
  const fetchUserLibrary = async (userId) => {
    try {
      const response = await fetch(`http://localhost:8093/api/transactions/user/${userId}`);
      const transactions = await response.json();
      const purchaseMap = new Map();
      const borrowedList = [];
      transactions.forEach(t => {
        if (t.type === 'BUY') {
          const existing = purchaseMap.get(t.book.id);
          if (existing) {
            existing.quantity += t.quantity;
          } else {
            purchaseMap.set(t.book.id, { ...t.book, quantity: t.quantity });
          }
        } else if (t.type === 'BORROW' && !t.returned) {
          borrowedList.push({ ...t.book, dueDate: t.dueDate });
        }
      });
      setPurchasedBooks(Array.from(purchaseMap.values()));
      setBorrowedBooks(borrowedList);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const storedLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const storedRole = localStorage.getItem('userRole');
    const storedUserId = localStorage.getItem('userId');
    if (storedLoggedIn && storedRole) {
      setIsLoggedIn(true);
      setUserRole(storedRole);
      if (storedUserId) {
        fetchUserLibrary(storedUserId);
      }
    }
  }, []);   // <-- seul useEffect, plus de duplication

  useEffect(() => {
    fetchBooks();
  }, []);

  const toggleSidebar = () => setIsSidebarOpen(prev => !prev);
  const closeSidebar = () => setIsSidebarOpen(false);

  // Fonction générique pour appeler l'API
  const apiCall = async (endpoint, method = 'GET', data = null) => {
    const baseUrl = 'http://localhost:8093';
    const url = `${baseUrl}${endpoint}`;
    const options = { method };

    if (data && method !== 'GET') {
      options.headers = { 'Content-Type': 'application/x-www-form-urlencoded' };
      options.body = new URLSearchParams(data).toString();
    } else if (data && method === 'GET') {
      const query = new URLSearchParams(data).toString();
      const finalUrl = `${url}?${query}`;
      const response = await fetch(finalUrl, options);
      const text = await response.text();
      if (!response.ok) throw new Error(text || 'Network error');
      return text;
    }

    const response = await fetch(url, options);
    const text = await response.text();
    if (!response.ok) throw new Error(text || 'Network error');
    return text;
  };

  // Connexion / déconnexion
  const handleLogin = (role) => {
    const normalizedRole = role.toLowerCase();
    setIsLoggedIn(true);
    setUserRole(normalizedRole);
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userRole', normalizedRole);
    const userId = localStorage.getItem('userId');
    if (userId) {
      fetchUserLibrary(userId);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole(null);
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userId');
    setCart([]);
    setView('home');
  };

  // Modals de connexion/inscription
  const openModal = () => {
    setLoginError('');
    setLoginEmail('');
    setLoginPassword('');
    setIsModalOpen(true);
  };
  const closeModal = () => setIsModalOpen(false);

  const handleLoginSubmit = async () => {
    try {
      const role = await apiCall('/verLogin', 'GET', {
        username: loginEmail,
        password: loginPassword
      });
      const normalizedRole = role.trim().toLowerCase();
      if (normalizedRole === 'admin' || normalizedRole === 'user') {
        const userIdResponse = await fetch(`http://localhost:8093/getUserId?username=${loginEmail}`);
        const userId = await userIdResponse.text();
        localStorage.setItem('userId', userId);
        handleLogin(normalizedRole);
        closeModal();
      } else {
        setLoginError('Invalid credentials');
      }
    } catch (error) {
      console.error('Login error', error);
      setLoginError(error.message || 'Server error, please try again later.');
    }
  };

  // Inscription
  const openSignupModal = () => {
    setSignupError('');
    setIsSignupModalOpen(true);
  };
  const closeSignupModal = () => setIsSignupModalOpen(false);

  const handleSignupSubmit = async (username, email, password) => {
    try {
      const response = await apiCall('/addUser', 'POST', {
        username: email,
        password: password
      });
      if (response.includes('User added')) {
        const userIdResponse = await fetch(`http://localhost:8093/getUserId?username=${email}`);
        const userId = await userIdResponse.text();
        localStorage.setItem('userId', userId);
        handleLogin('user');
        closeSignupModal();
      } else if (response.includes('User already exist')) {
        setSignupError('User already exists');
      } else {
        setSignupError('Signup failed, please try again.');
      }
    } catch (error) {
      console.error('Signup error', error);
      setSignupError(error.message || 'Server error, please try again later.');
    }
  };

  // Gestion du panier
  const addToCart = (book, type) => {
    const existingIndex = cart.findIndex(item => item.id === book.id && item.cartType === type);
    const currentQuantity = existingIndex !== -1 ? cart[existingIndex].quantity : 0;
    const newQuantity = currentQuantity + 1;

    if (type === 'borrow' && newQuantity > 1) {
      alert('You can only borrow one copy of this book at a time.');
      return;
    }

    if (newQuantity > book.quantity) {
      alert(`Only ${book.quantity} copy(s) available. You already have ${currentQuantity} in cart.`);
      return;
    }

    if (existingIndex !== -1) {
      const updatedCart = [...cart];
      updatedCart[existingIndex].quantity = newQuantity;
      setCart(updatedCart);
    } else {
      setCart([...cart, { ...book, cartType: type, quantity: 1 }]);
    }
  };

  const removeFromCart = (bookId, type) => {
    const existingIndex = cart.findIndex(item => item.id === bookId && item.cartType === type);
    if (existingIndex === -1) return;

    const item = cart[existingIndex];
    if (item.quantity > 1) {
      const updatedCart = [...cart];
      updatedCart[existingIndex].quantity = item.quantity - 1;
      setCart(updatedCart);
    } else {
      setCart(cart.filter(item => !(item.id === bookId && item.cartType === type)));
    }
  };

  const checkout = async () => {
    const userId = localStorage.getItem('userId');
    if (!userId) {
      alert('You must be logged in');
      return;
    }

    for (const item of cart) {
      const endpoint = item.cartType === 'buy' ? '/api/transactions/buy' : '/api/transactions/borrow';
      const url = `http://localhost:8093${endpoint}`;
      const params = new URLSearchParams();
      params.append('userId', userId);
      params.append('bookId', item.id);
      if (item.cartType === 'buy') {
        params.append('quantity', item.quantity);
      } else {
        params.append('quantity', 1);
      }

      try {
        const response = await fetch(`${url}?${params}`, { method: 'POST' });
        const result = await response.text();
        if (!response.ok) {
          alert(`Error: ${result}`);
          return;
        }
      } catch (error) {
        console.error(error);
        alert('Network error during transaction');
        return;
      }
    }

    setCart([]);
    setIsCartOpen(false);
    alert('Order processed!');
    fetchBooks();
    fetchUserLibrary(userId);
  };

  // Filtrage
  const handleFilterChange = (name, value) => {
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  // Admin dashboard
  const openAdminDashboard = () => setIsAdminModalOpen(true);
  const closeAdminDashboard = () => setIsAdminModalOpen(false);

  // Navigation
  const openLibrary = () => setView('library');
  const openHome = () => setView('home');

  // Suppression de livre
  const deleteBook = async (bookId) => {
    if (!window.confirm('Delete this book permanently?')) return;
    try {
      const response = await fetch(`http://localhost:8093/deleteBook/${bookId}`, {
        method: 'DELETE'
      });
      if (response.ok) {
        alert('Book deleted');
        fetchBooks();
      } else {
        const msg = await response.text();
        alert('Error: ' + msg);
      }
    } catch (error) {
      console.error(error);
      alert('Network error');
    }
  };

  // Mise à jour de livre
  const updateBook = (book) => {
    setSelectedBook(book);
    setIsUpdateModalOpen(true);
  };
  const closeUpdateModal = () => {
    setIsUpdateModalOpen(false);
    setSelectedBook(null);
  };

  if (loading) {
    return <div className="loading">Loading books...</div>;
  }

  return (
    <BrowserRouter>
      <div className="App">
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={closeSidebar}
          isLoggedIn={isLoggedIn}
          onLogout={handleLogout}
          onOpenModal={openModal}
          onOpenSignup={openSignupModal}
          onOpenAdminDashboard={openAdminDashboard}
          userRole={userRole}
          filters={filters}
          onFilterChange={handleFilterChange}
          onOpenLibrary={openLibrary}
          onOpenHome={openHome}           // nouvelle prop
        />

        {!isSidebarOpen && (
          <button className="hamburger" onClick={toggleSidebar} aria-label="Menu">
            ☰
          </button>
        )}

        {isLoggedIn && (
          <button className="cart-floating-btn" onClick={() => setIsCartOpen(true)}>
            🛒 {cart.length > 0 && <span className="cart-badge">{cart.length}</span>}
          </button>
        )}

        {view === 'home' ? (
          <Home
            books={books}
            filters={filters}
            onBuy={(book) => addToCart(book, 'buy')}
            onBorrow={(book) => addToCart(book, 'borrow')}
            userRole={userRole}
            onDeleteBook={deleteBook}
            onUpdateBook={updateBook}
          />
        ) : (
          <Library purchasedBooks={purchasedBooks} borrowedBooks={borrowedBooks} />
        )}

        <Routes>
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
        </Routes>

        {/* Modals */}
        {isModalOpen && (
          <div className="modal-overlay" onClick={closeModal}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={closeModal}>✕</button>
              <h2>Sign In</h2>
              <div className="modal-field">
                <label>Email</label>
                <input
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="Enter your email"
                />
              </div>
              <div className="modal-field">
                <label>Password</label>
                <input
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Enter your password"
                />
              </div>
              {loginError && <div className="modal-error">{loginError}</div>}
              <button className="modal-submit" onClick={handleLoginSubmit}>
                Connect
              </button>
            </div>
          </div>
        )}

        <Signup
          isOpen={isSignupModalOpen}
          onClose={closeSignupModal}
          onSignup={handleSignupSubmit}
          error={signupError}
        />

        <CartModal
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cart={cart}
          onRemove={removeFromCart}
          onCheckout={checkout}
        />

        <UpdateBookModal
          isOpen={isUpdateModalOpen}
          onClose={closeUpdateModal}
          book={selectedBook}
          onUpdate={fetchBooks}
        />

        <AdminDashboard
          isOpen={isAdminModalOpen}
          onClose={closeAdminDashboard}
          onBookAdded={fetchBooks}
        />
      </div>
    </BrowserRouter>
  );
};

export default App;