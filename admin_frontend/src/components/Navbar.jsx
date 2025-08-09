import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ admin, handleLogout }) => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">Credentials System - Admin Portal</Link>
        {admin && (
          <div className="navbar-nav">
            <Link className="nav-link" to="/dashboard">Dashboard</Link>
            <Link className="nav-link" to="/departments">Departments</Link>
            <Link className="nav-link" to="/exams">Exams</Link>
            <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
