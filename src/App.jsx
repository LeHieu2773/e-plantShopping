// ============================================================
// FILE: src/App.jsx
// ============================================================
import React from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import CartItem from "./components/CartItem";
import AboutUs from "./components/AboutUs";
import "./App.css";

const LandingPage = () => {
    const navigate = useNavigate();

    const handleGetStarted = () => {
        navigate("/plants");
    };

    return (
        <div className="landing-page background-image">
            <div className="landing-overlay">
                <div className="landing-content">
                    <h1 className="landing-title">
                        <span className="title-icon">🌿</span>
                        Welcome to Paradise Nursery
                    </h1>
                    <p className="landing-subtitle">
                        Bring nature home — discover the perfect plant for every space.
                    </p>
                    <button className="get-started-btn" onClick={handleGetStarted}>
                        Get Started
                    </button>
                </div>
            </div>
        </div>
    );
};

function App() {
    return (
        <Router>
            <Navbar />
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/plants" element={<ProductList />} />
                <Route path="/cart" element={<CartItem />} />
                <Route path="/about" element={<AboutUs />} />
            </Routes>
        </Router>
    );
}

export default App;