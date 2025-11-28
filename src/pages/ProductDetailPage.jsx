import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useProducts } from "../contexts/ProductContext.jsx";
import { useCart } from "../contexts/CartContext.jsx";
import FavoriteToggleIcon from "../components/FavoriteToggleIcon.jsx";

const ProductDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const { getProductById, loading, error } = useProducts();
    const { addToCart } = useCart();

    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        if (!loading && getProductById) {
            // Convert id to number for comparison
            const foundProduct = getProductById(Number(id));
            setProduct(foundProduct || null); // null if not found
        }
    }, [id, getProductById, loading]);

    const handleAddToCart = () => {
        if (product) {
            addToCart(product, quantity);
            alert(`${quantity} x ${product.name} added to cart!`);
        }
    };

    if (loading) {
        return (
            <div className="container py-8 text-center" style={{ paddingTop: '100px' }}>
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-3 text-muted">Loading product details...</p>
            </div>
        );
    }

    if (error) {
        return <div className="container py-8 text-danger">Error loading product data: {error}</div>;
    }

    if (!product) {
        return (
            <div className="container py-8 text-center" style={{ paddingTop: '100px' }}>
                <h2 className="text-2xl font-bold text-danger mb-4">Product Not Found</h2>
                <button className="btn btn-outline-primary" onClick={() => navigate('/products')}>
                    ← Back to Products
                </button>
            </div>
        );
    }

    return (
        <div className="container" style={{ paddingTop: '20px' }}>
            <section>
                <div className="row g-5">
                    <div className="col-md-6">
                        <img
                            src={product.img || 'https://placehold.co/600x600/cccccc/333?text=Product+Image'}
                            alt={product.name}
                            className="img-fluid rounded-3 shadow-lg"
                        />
                    </div>
                    <div className="col-md-6">
                        <h1 className="fw-bold mb-3">{product.name}</h1>
                        <p className="text-primary fs-3 fw-bold mb-4">
                            ₹{product.price?.toLocaleString('en-IN') || 'N/A'}
                        </p>
                        <p className="text-muted mb-2">
                            {product.metal} | {product.stone} | Category: {product.category}
                        </p>

                        <div className="d-flex align-items-center mb-4">
                            <label className="me-3 fw-medium">Quantity:</label>
                            <input
                                type="number"
                                min="1"
                                value={quantity}
                                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                                className="form-control"
                                style={{ width: '80px', textAlign: 'center' }}
                            />
                        </div>

                        <div className="d-flex flex-wrap align-items-center gap-3 mb-4">
                            <button className="btn btn-primary btn-lg" onClick={handleAddToCart}>
                                Add to Cart
                            </button>
                            <FavoriteToggleIcon product={product} />
                        </div>

                        <h5 className="fw-semibold mt-4">Product Details</h5>
                        <p className="text-secondary">{product.description || "Description coming soon."}</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ProductDetailPage;
