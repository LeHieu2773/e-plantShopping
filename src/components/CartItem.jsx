// ============================================================
// FILE: src/components/CartItem.jsx
// ============================================================
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
    selectCartItems,
    selectCartTotalItems,
    selectCartTotalPrice,
    updateQuantity,
    removeItem,
} from "../store/CartSlice";
import "./CartItem.css";

const CartItem = () => {
    const dispatch = useDispatch();
    const cartItems = useSelector(selectCartItems);
    const totalItems = useSelector(selectCartTotalItems);
    const totalPrice = useSelector(selectCartTotalPrice);

    const handleIncrease = (id) => {
        const item = cartItems.find((item) => item.id === id);
        if (item) {
            dispatch(updateQuantity({ id, quantity: item.quantity + 1 }));
        }
    };

    const handleDecrease = (id) => {
        const item = cartItems.find((item) => item.id === id);
        if (item) {
            dispatch(updateQuantity({ id, quantity: item.quantity - 1 }));
        }
    };

    const handleRemove = (id) => {
        dispatch(removeItem(id));
    };

    const handleClearCart = () => {
        if (window.confirm("Are you sure you want to clear your cart?")) {
            dispatch(clearCart());
        }
    };

    if (cartItems.length === 0) {
        return (
            <div className="cart-empty-container">
                <div className="cart-empty-content">
                    <div className="empty-icon">🛒</div>
                    <h2>Your cart is empty</h2>
                    <p>Looks like you haven't added any plants yet.</p>
                    <Link to="/plants" className="continue-shopping-btn">
                        Browse Plants 🌱
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="cart-container">
            <div className="cart-header">
                <h1>🛒 Your Cart</h1>
                <div className="cart-summary">
                    <span className="cart-item-count">
                        {totalItems} {totalItems === 1 ? "item" : "items"}
                    </span>
                    <span className="cart-total-price">
                        Total: ${totalPrice.toFixed(2)}
                    </span>
                </div>
            </div>

            <div className="cart-grid">
                <div className="cart-items-list">
                    {cartItems.map((item) => (
                        <div key={item.id} className="cart-item-card">
                            <div className="cart-item-image-wrapper">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="cart-item-image"
                                />
                            </div>

                            <div className="cart-item-details">
                                <h3 className="cart-item-name">{item.name}</h3>
                                <span className="cart-item-unit-price">
                                    ${item.price.toFixed(2)} each
                                </span>

                                <div className="cart-item-actions">
                                    <div className="quantity-controls">
                                        <button
                                            className="qty-btn"
                                            onClick={() => handleDecrease(item.id)}
                                            aria-label="Decrease quantity"
                                        >
                                            −
                                        </button>
                                        <span className="qty-display">{item.quantity}</span>
                                        <button
                                            className="qty-btn"
                                            onClick={() => handleIncrease(item.id)}
                                            aria-label="Increase quantity"
                                        >
                                            +
                                        </button>
                                    </div>

                                    <span className="cart-item-total">
                                        ${(item.price * item.quantity).toFixed(2)}
                                    </span>

                                    <button
                                        className="remove-btn"
                                        onClick={() => handleRemove(item.id)}
                                        aria-label="Remove item"
                                    >
                                        ✕
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="cart-sidebar">
                    <div className="cart-sidebar-content">
                        <h3>Order Summary</h3>
                        <div className="sidebar-row">
                            <span>Items ({totalItems})</span>
                            <span>${totalPrice.toFixed(2)}</span>
                        </div>
                        <div className="sidebar-row shipping">
                            <span>Shipping</span>
                            <span className="free-shipping">FREE</span>
                        </div>
                        <div className="sidebar-divider"></div>
                        <div className="sidebar-row total">
                            <span>Total</span>
                            <span>${totalPrice.toFixed(2)}</span>
                        </div>

                        <button
                            className="checkout-btn"
                            onClick={() => alert("🚧 Coming Soon! Checkout will be available shortly.")}
                        >
                            Proceed to Checkout
                        </button>

                        <div className="sidebar-actions">
                            <Link to="/plants" className="continue-shopping-btn">
                                ← Continue Shopping
                            </Link>
                            <button
                                className="clear-cart-btn"
                                onClick={handleClearCart}
                            >
                                Clear Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartItem;