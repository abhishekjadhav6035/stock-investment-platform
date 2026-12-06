import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="navbar navbar-expand-lg bg-white border-bottom py-3">
        <div className="container">
          {/* Left: Brand Logo */}
          <Link className="navbar-brand" to="/">
            <img 
              src="media/images/logo.svg" 
              style={{ width: "130px" }} 
              alt="Zerodha Logo" 
            />
          </Link>

          {/* Right: Desktop Links OR Mobile Hamburger Icon */}
          <div className="d-flex align-items-center ms-auto">
            {/* Visible ONLY on medium+ screens (hidden on small screens) */}
            <ul className="navbar-nav flex-row gap-4 d-none d-md-flex">
              <li className="nav-item">
                <Link className="nav-link text-secondary" to="/signup">Signup</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-secondary" to="/about">About</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-secondary" to="/product">Products</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-secondary" to="/pricing">Pricing</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-secondary" to="/support">Support</Link>
              </li>
            </ul>

            {/* Visible ONLY on small screens (d-md-none hides it on medium+ screens) */}
            <button
              className="btn border-0 p-1 d-md-none"
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
          </div>
        </div>
      </nav>

      {/* Slide-out Menu Drawer (Only opens on small screens) */}
      {isOpen && (
        <div className="d-md-none">
          {/* Dark Backdrop (Click outside to close) */}
          <div 
            className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"
            style={{ zIndex: 1040 }}
            onClick={() => setIsOpen(false)}
          ></div>

          {/* Drawer Content */}
          <div 
            className="position-fixed top-0 end-0 h-100 bg-white shadow p-4"
            style={{ width: "280px", zIndex: 1050 }}
          >
            <div className="d-flex justify-content-between align-items-center border-bottom pb-3 mb-3">
              <h5 className="mb-0">Menu</h5>
              <button 
                type="button" 
                className="btn-close" 
                onClick={() => setIsOpen(false)}
                aria-label="Close"
              ></button>
            </div>

            <ul className="nav flex-column gap-3">
              <li className="nav-item">
                <Link className="nav-link text-dark p-0" to="/signup" onClick={() => setIsOpen(false)}>Signup</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-dark p-0" to="/about" onClick={() => setIsOpen(false)}>About</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-dark p-0" to="/product" onClick={() => setIsOpen(false)}>Products</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-dark p-0" to="/pricing" onClick={() => setIsOpen(false)}>Pricing</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-dark p-0" to="/support" onClick={() => setIsOpen(false)}>Support</Link>
              </li>
            </ul>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
