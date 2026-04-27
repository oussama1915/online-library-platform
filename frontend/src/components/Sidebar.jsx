import React from 'react';
import { useNavigate } from 'react-router-dom';

const Sidebar = ({ 
  isOpen, 
  onClose, 
  isLoggedIn, 
  onLogout, 
  onOpenModal, 
  onOpenSignup, 
  onOpenAdminDashboard, 
  userRole, 
  filters, 
  onFilterChange,
  onOpenLibrary
}) => {
  const handleLinkClick = (e) => {
    e.preventDefault();
    onClose();
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    onFilterChange(name, value);
  };

  const handleSearch = () => {
    console.log('Filtres:', filters);
    alert(`Recherche : ${JSON.stringify(filters)}`);
  };

  const handleSignIn = () => onOpenModal();
  const navigate = useNavigate();

const goHome = () => {
 window.location.href = '/';
  onClose();
};

  return (
    <>
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <button className="close-btn" onClick={onClose} aria-label="Fermer">
          ✕
        </button>
        <button className="home-btn" onClick={goHome}>Home</button>

        {!isLoggedIn ? (
          <div className="auth-section">
            <h3>Account</h3>
            <button className="auth-btn" onClick={handleSignIn}>Sign In</button>
            <button className="auth-btn" onClick={onOpenSignup}>Sign Up</button>
          </div>
        ) : (
          <div className="filter-section">
            <h3>Search Books</h3>
            <div className="filter-group">
              <label>Title</label>
              <input 
                type="text" 
                name="title" 
                value={filters.title || ''} 
                onChange={handleFilterChange} 
                placeholder="Enter title..." 
              />
            </div>
            <div className="filter-group">
              <label>Author</label>
              <input 
                type="text" 
                name="author" 
                value={filters.author || ''} 
                onChange={handleFilterChange} 
                placeholder="Enter author..." 
              />
            </div>
            <div className="filter-group">
              <label>Genre</label>
              <select name="genre" value={filters.genre || ''} onChange={handleFilterChange}>
                <option value="">All Genres</option>
                <option value="fiction">Fiction</option>
                <option value="non-fiction">Non-Fiction</option>
                <option value="science">Science</option>
                <option value="fantasy">Fantasy</option>
                <option value="biography">Biography</option>
              </select>
            </div>
            <div className="filter-group">
              <label>Price</label>
              <select name="price" value={filters.price || ''} onChange={handleFilterChange}>
                <option value="">All Prices</option>
                <option value="under10">Under $10</option>
                <option value="10to20">$10 - $20</option>
                <option value="over20">Over $20</option>
              </select>
            </div>
            <button className="search-btn" onClick={handleSearch}>Search</button>

            {userRole === 'admin' && (
              <div className="admin-section">
                <button className="admin-btn" onClick={onOpenAdminDashboard}>
                  Admin Dashboard
                </button>
              </div>
            )}

            <div className="library-section">
              <button className="library-btn" onClick={onOpenLibrary}>
                My Library
              </button>
            </div>

            <button className="logout-btn" onClick={onLogout}>Logout</button>
          </div>
        )}
      </aside>
      <div className={`overlay ${isOpen ? 'open' : ''}`} onClick={onClose} />
    </>
  );
};

export default Sidebar;