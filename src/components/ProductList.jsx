// ============================================================
// FILE: src/components/ProductList.jsx
// ============================================================
import { useDispatch, useSelector } from "react-redux";
import { addItem, selectCartItems } from "../store/CartSlice";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, selectCartItems } from "../store/CartSlice";
import { plants, getCategories } from "../data/plants";
import "./ProductList.css";

const ProductList = () => {
    const dispatch = useDispatch();
    const cartItems = useSelector(selectCartItems);
    const categories = getCategories();

    const [addedItems, setAddedItems] = useState({});

    const isInCart = (plantId) => {
        return cartItems.some((item) => item.id === plantId);
    };

    const handleAddToCart = (plant) => {
        dispatch(addItem(plant));
        setAddedItems((prev) => ({ ...prev, [plant.id]: true }));
    };

    return (
        <div className="product-list-container">
            <div className="product-list-header">
                <h1>🌱 Our Plants</h1>
                <p>Discover the perfect plant for your space</p>
            </div>

            {categories.map((category) => {
                const categoryPlants = plants.filter(
                    (p) => p.category === category
                );
                return (
                    <div key={category} className="category-section">
                        <h2 className="category-title">{category}</h2>
                        <div className="plant-grid">
                            {categoryPlants.map((plant) => {
                                const inCart = isInCart(plant.id);
                                const isAdded = addedItems[plant.id] || inCart;

                                return (
                                    <div key={plant.id} className="plant-card">
                                        <div className="plant-image-wrapper">
                                            <img
                                                src={plant.image}
                                                alt={plant.name}
                                                className="plant-image"
                                                loading="lazy"
                                            />
                                        </div>
                                        <div className="plant-info">
                                            <h3 className="plant-name">{plant.name}</h3>
                                            <p className="plant-description">
                                                {plant.description}
                                            </p>
                                            <div className="plant-bottom">
                                                <span className="plant-price">
                                                    ${plant.price.toFixed(2)}
                                                </span>
                                                <button
                                                    className={`add-btn ${isAdded ? "added" : ""}`}
                                                    onClick={() => handleAddToCart(plant)}
                                                    disabled={isAdded}
                                                >
                                                    {isAdded ? "✓ In Cart" : "Add to Cart"}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default ProductList;