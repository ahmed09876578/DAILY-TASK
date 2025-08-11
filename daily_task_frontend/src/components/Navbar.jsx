import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar({ token, onLogout }) {
  const navigate = useNavigate();

  const logout = () => {
    onLogout();
    navigate("/");
  };

  return (
    <nav className="nav">
      <div className="nav-left">
        <Link to="/" className="brand">Daily Prism</Link>
      </div>
      <div className="nav-right">
        <Link to="/">Home</Link>
        {!token && <Link to="/login">Login</Link>}
        {!token && <Link to="/register">Register</Link>}
        {token && <Link to="/dashboard">Dashboard</Link>}
        {token && <button className="btn-ghost" onClick={logout}>Logout</button>}
      </div>
    </nav>
  );
}