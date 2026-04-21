import { Link } from 'react-router-dom';

export default function NavBar({ user, onLogout }) {
  return (
    <nav className="navbar">
      <div className="nav-brand">Kuwait Equipment Marketplace</div>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/listings">Listings</Link>
        <Link to="/create">Create Listing</Link>
        {user ? (
          <button className="nav-button" onClick={onLogout}>Logout</button>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
}
