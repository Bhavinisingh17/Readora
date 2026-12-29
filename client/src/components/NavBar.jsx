
import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/authContext";
import Profile from "./profile";

function Navbar() {
  const { user, loading } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (loading) return null;

  return (
    <>
      <nav className="navbar">
        <Link to="/" className="logo">
          readora<span>.</span>
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/browse">Browse</Link>
          <a href="#how-it-works">How It Works</a>
          <a href="#recommendations">For You</a>
        </div>

        <div className="nav-actions">
          {user ? (
            <button
              onClick={() => setSidebarOpen(true)}
              className="login-btn"
            >
              Welcome, {user.name} 👤
            </button>
          ) : (
            <>
              <Link to="/login" className="login-btn">
                Login
              </Link>

              <Link to="/register" className="signup-btn">
                Join Readora
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* Account Sidebar */}
      {user && (
        <Profile
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
      )}
    </>
  );
}

export default Navbar;
