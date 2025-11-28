import React, { createContext, useContext, useState, useEffect } from 'react';
// 1. IMPORT YOUR REAL DATA
import { products as initialProductsData } from '../data/productsData.js'; 
// NOTE: Ensure the path '../data/productsData.js' is correct for your project structure.

const ProductContext = createContext();
export const useProducts = () => useContext(ProductContext);

export const ProductProvider = ({ children }) => {
    // 2. State for data, loading, and errors
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // 3. Data Fetching Logic (Now uses your imported data)
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                setError(null);

                // Simulate network latency (0.5 seconds)
                await new Promise(resolve => setTimeout(resolve, 500));

                // Use the imported data array
                setProducts(initialProductsData); 
                
            } catch (err) {
                setError('Failed to load product data.');
                setProducts([]);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []); 

    // ✅ 4. Generate unique categories dynamically
    const categories = React.useMemo(() => {
        if (!products || products.length === 0) return [];

        // Collect all distinct category names
        const uniqueCategories = Array.from(
            new Set(products.map(p => p.category).filter(Boolean))
        );

        // Map each category to an object with name + representative image
        return uniqueCategories.map(cat => {
            // Try to find one product image from this category
            const productWithImage = products.find(p => p.category === cat && p.img);
            return {
                name: cat,
                img:
                    productWithImage?.img ||
                    `https://placehold.co/300x300/FCD34D/4B5563?text=${encodeURIComponent(cat)}`
            };
        });
    }, [products]);

    // 5. Helper function to find a product by ID
    const getProductById = (id) => {
        const productId = parseInt(id, 10);
        return products.find(p => p.id === productId);
    };

    // 6. Context Value (✅ added categories here)
    const contextValue = {
        products,
        categories,   // ← now available to HomePage
        loading,
        error,
        getProductById,
    };

    return (
        <ProductContext.Provider value={contextValue}>
            {children}
        </ProductContext.Provider>
    );
};
