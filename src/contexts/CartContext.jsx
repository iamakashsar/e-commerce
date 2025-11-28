import React, { createContext, useContext, useState, useMemo, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

// Key for local storage
const CART_STORAGE_KEY = 'trivyxa_cart';

export const CartProvider = ({ children }) => {
    // 1. Initialize state by reading from local storage, or default to an empty array
    const [cartItems, setCartItems] = useState(() => {
        try {
            const storedCart = localStorage.getItem(CART_STORAGE_KEY);
            // Ensure stored data is an array
            const parsedData = storedCart ? JSON.parse(storedCart) : [];
            return Array.isArray(parsedData) ? parsedData : [];
        } catch (error) {
            console.error("Could not load cart from storage:", error);
            return [];
        }
    });

    // 2. Use useEffect to save cartItems to local storage whenever they change
    useEffect(() => {
        try {
            localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
        } catch (error) {
            // Handle storage quota exceeded errors gracefully if necessary
            console.error("Could not save cart to storage:", error);
        }
    }, [cartItems]);


    // --- Core Logic ---

    // Adds product to cart (or increments quantity)
    const addToCart = (productToAdd, quantity = 1) => {
        const qty = Math.max(1, quantity); 
        
        setCartItems(prevItems => {
            const existingItem = prevItems.find(item => item.id === productToAdd.id);

            if (existingItem) {
                // Increment by the specified quantity
                return prevItems.map(item =>
                    item.id === productToAdd.id
                        ? { ...item, quantity: item.quantity + qty }
                        : item
                );
            } else {
                // Add new item with the specified quantity
                // Spread productToAdd to ensure we only store necessary properties
                return [...prevItems, { 
                    id: productToAdd.id,
                    name: productToAdd.name,
                    price: productToAdd.price,
                    img: productToAdd.img,
                    quantity: qty 
                }];
            }
        });
    };
    
    // Removes item completely from cart
    const removeFromCart = (id) => {
        setCartItems(prev => prev.filter(item => item.id !== id));
    };

    // Updates the quantity of a specific item
    const updateQuantity = (id, newQuantity) => {
        setCartItems(prevItems => {
            // If new quantity is 0 or less, remove the item
            if (newQuantity <= 0) {
                return prevItems.filter(item => item.id !== id);
            }
            
            // Otherwise, update the quantity
            return prevItems.map(item =>
                item.id === id
                    ? { ...item, quantity: newQuantity }
                    : item
            );
        });
    };
    
    // Clears the entire cart
    const clearCart = () => {
        setCartItems([]);
    };


    // --- Derived Values (Memoized for performance) ---

    // Total number of unique items
    const totalUniqueItems = useMemo(() => cartItems.length, [cartItems]);
    
    // Total count of all items (quantity sum)
    const totalItems = useMemo(() => 
        cartItems.reduce((total, item) => total + item.quantity, 0), 
        [cartItems]
    );
    
    // Total price of all items
    const totalPrice = useMemo(() => 
        cartItems.reduce((total, item) => total + (item.price * item.quantity), 0), 
        [cartItems]
    );

    // --- Provider Value ---

    const contextValue = {
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalUniqueItems,
        totalPrice,
    };

    return (
        <CartContext.Provider value={contextValue}>
            {children}
        </CartContext.Provider>
    );
};