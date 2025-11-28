import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import FavoriteToggleIcon from './FavoriteToggleIcon.jsx';
import { useCart } from '../contexts/CartContext.jsx';

const ProductCard = ({ product, onQuickView }) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const { id, name, price, img, metal, stone, inStock = true } = product;
  const [imageError, setImageError] = useState(false);
  const isOutOfStock = !inStock;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    navigate('/cart'); // optional
  };

  return (
    <div className="product-card h-100 p-card border-0 position-relative overflow-hidden">
             
            <div className="favorite-wrapper">
                <FavoriteToggleIcon product={product} />
            </div>

            {/* Product Image and main interactive area */}
            <Link to={`/products/${id}`} className="d-block position-relative">

                <img
                    src={imageError ? 'https://placehold.co/200x200/cccccc/333?text=No+Image' : img}
                    alt={name}
                    className="product-img-new img w-100 h-150"
                    style={{ aspectRatio: '1/1', objectFit: 'cover' }}
                    onError={() => setImageError(true)}
                />

                {/* ⭐️ NEW: Price Overlay Container */}
                <div className="price-overlay">
                    <p className="card-text fs-5 fw-bold text-primary-my mb-0">
                        ₹{price?.toLocaleString('en-IN') || 'N/A'}
                    </p>
                </div>
                {/* ⭐️ END: Price Overlay Container */}

                {/* Out of Stock overlay (remains) */}
                {isOutOfStock && (
                    <div className="out-of-stock-overlay">Out of Stock</div>
                )}
            </Link>

            {/* Product Details (Title and other text remain here, PRICE REMOVED) */}
            <div className="card-body">
                <p className="small text-muted mb-1">{metal} {stone}</p>
                <Link to={`/products/${id}`} className="text-decoration-none text-dark">
                    <h5 className="card-title fw-bold mb-2">{name}</h5>
                </Link>
                {/* ❌ Price element has been REMOVED from here */}
            </div>
        </div>
  );
};

export default ProductCard;
