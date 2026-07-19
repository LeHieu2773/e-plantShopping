// ============================================================
// FILE: src/store/CartSlice.jsx
// ============================================================
import { createSlice } from "@reduxjs/toolkit";

const loadCartFromStorage = () => {
    try {
        const saved = localStorage.getItem("paradise_nursery_cart");
        if (saved) {
            return JSON.parse(saved);
        }
    } catch (e) {
        console.warn("Failed to load cart from storage", e);
    }
    return [];
};

const saveCartToStorage = (items) => {
    try {
        localStorage.setItem("paradise_nursery_cart", JSON.stringify(items));
    } catch (e) {
        console.warn("Failed to save cart to storage", e);
    }
};

const initialState = {
    items: loadCartFromStorage(),
};

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        // Thêm sản phẩm vào giỏ (nếu đã có thì tăng số lượng)
        addItem: (state, action) => {
            const plant = action.payload;
            const existingItem = state.items.find((item) => item.id === plant.id);

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                state.items.push({
                    id: plant.id,
                    name: plant.name,
                    price: plant.price,
                    image: plant.image,
                    quantity: 1,
                });
            }
            saveCartToStorage(state.items);
        },

        // Xóa sản phẩm khỏi giỏ theo id
        removeItem: (state, action) => {
            const plantId = action.payload;
            state.items = state.items.filter((item) => item.id !== plantId);
            saveCartToStorage(state.items);
        },

        // Cập nhật số lượng sản phẩm (nếu quantity <= 0 thì xóa)
        updateQuantity: (state, action) => {
            const { id, quantity } = action.payload;
            const item = state.items.find((item) => item.id === id);
            if (item) {
                if (quantity <= 0) {
                    state.items = state.items.filter((item) => item.id !== id);
                } else {
                    item.quantity = quantity;
                }
                saveCartToStorage(state.items);
            }
        },
    },
});

export const { addItem, removeItem, updateQuantity } = cartSlice.actions;

// Selectors
export const selectCartItems = (state) => state.cart.items;
export const selectCartTotalItems = (state) =>
    state.cart.items.reduce((total, item) => total + item.quantity, 0);
export const selectCartTotalPrice = (state) =>
    state.cart.items.reduce((total, item) => total + item.price * item.quantity, 0);

export default cartSlice.reducer;