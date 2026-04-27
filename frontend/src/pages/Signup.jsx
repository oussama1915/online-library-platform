import React from 'react';

const Signup = ({ isOpen, onClose, onSignup, error }) => {
  const [username, setUsername] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [localError, setLocalError] = React.useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username || !email || !password) {
      setLocalError('All fields are required');
      return;
    }
    // Appeler la fonction de validation parente
    onSignup(username, email, password);
  };

  // Si l'erreur parente change, on l'affiche
  React.useEffect(() => {
    if (error) setLocalError(error);
  }, [error]);

  // Reset du formulaire quand le modal se ferme
  const handleClose = () => {
    setUsername('');
    setEmail('');
    setPassword('');
    setLocalError('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={handleClose}>✕</button>
        <h2>Sign Up</h2>
        <form onSubmit={handleSubmit}>
          <div className="modal-field">
            <label>Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
            />
          </div>
          <div className="modal-field">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />
          </div>
          <div className="modal-field">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
          </div>
          {localError && <div className="modal-error">{localError}</div>}
          <button type="submit" className="modal-submit">Sign Up</button>
        </form>
      </div>
    </div>
  );
};

export default Signup;