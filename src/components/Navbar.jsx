// ============================================================
// FILE: src/components/Navbar.jsx
// ============================================================
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectCartTotalItems } from "../store/CartSlice";
import "./Navbar.css";

const Navbar = () => {
    const location = useLocation();
    const cartItemCount = useSelector(selectCartTotalItems);

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-brand">
                    <span className="brand-icon">🌿</span>
                    <span className="brand-name">Paradise Nursery</span>
                </Link>

                <div className="navbar-links">
                    <Link
                        to="/"
                        className={`nav-link ${isActive("/") ? "active" : ""}`}
                    >
                        Home
                    </Link>
                    <Link
                        to="/plants"
                        className={`nav-link ${isActive("/plants") ? "active" : ""}`}
                    >
                        Plants
                    </Link>
                    <Link
                        to="/about"
                        className={`nav-link ${isActive("/about") ? "active" : ""}`}
                    >
                        About
                    </Link>
                    <Link
                        to="/cart"
                        className={`nav-link cart-link ${isActive("/cart") ? "active" : ""}`}
                    >
                        <span className="cart-icon">🛒</span>
                        {cartItemCount > 0 && (
                            <span className="cart-badge">{cartItemCount}</span>
                        )}
                        <span className="cart-label">Cart</span>
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;