import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext.jsx';

const CartPage = () => {
    const { 
        cartItems, 
        updateQuantity, 
        removeFromCart, 
        clearCart, 
        totalItems, 
        totalPrice 
    } = useCart();

    if (cartItems.length === 0) {
        return (
            <div className="container py-5 text-center" style={{ marginTop: '100px' }}>
                <div className="alert alert-info p-5 shadow-sm">
                    <h2 className="fw-bold mb-3">Your Cart is Empty 🛒</h2>
                    <p className="lead">Browse our products and add items to your cart.</p>
                    <Link to="/products" className="btn btn-primary btn-lg mt-3">
                        Go Shopping
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="container py-5" style={{ marginTop: '70px' }}>
            <h1 className="fw-bold mb-4">My Cart ({totalItems} Items)</h1>
            <div className="row">
                <div className="col-lg-8">
                    {cartItems.map(item => (
                        <div key={item.id} className="card mb-3 border-0 shadow-sm hover-shadow-sm">
                            <div className="row g-0 align-items-center">
                                <div className="col-md-3">
                                    <img 
                                        src={item.img} 
                                        className="img-fluid rounded-start" 
                                        alt={item.name} 
                                        style={{ objectFit: 'cover', height: '120px', width: '100%' }}
                                    />
                                </div>
                                <div className="col-md-6">
                                    <div className="card-body">
                                        <h5 className="card-title fw-bold mb-1">{item.name}</h5>
                                        <p className="text-primary fw-semibold mb-1">
                                            ₹{item.price?.toLocaleString('en-IN')}
                                        </p>
                                        <p className="small text-muted mb-2">
                                            Subtotal: ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                                        </p>
                                        <div className="d-flex align-items-center gap-2">
                                            <label className="mb-0 small">Qty:</label>
                                            <input 
                                                type="number" 
                                                min="1" 
                                                value={item.quantity} 
                                                onChange={(e) => updateQuantity(item.id, parseInt(e.target.value, 10))}
                                                className="form-control form-control-sm w-auto"
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-3 text-center">
                                    <button 
                                        className="btn btn-sm btn-outline-danger mt-2"
                                        onClick={() => removeFromCart(item.id)}
                                    >
                                        <i className="bi bi-trash me-1"></i> Remove
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}

                    <div className="d-flex justify-content-between align-items-center mt-4">
                        <Link to="/products" className="btn btn-outline-secondary">
                            ← Continue Shopping
                        </Link>
                        <button className="btn btn-outline-danger" onClick={clearCart}>
                            Clear Cart
                        </button>
                    </div>
                </div>

                <div className="col-lg-4">
                    <div className="card shadow-sm p-4 rounded-3 sticky-top" style={{ top: '90px' }}>
                        <h4 className="fw-bold mb-3">Order Summary</h4>
                        <hr />
                        <p className="d-flex justify-content-between mb-2">
                            <span>Total Items:</span> 
                            <span>{totalItems}</span>
                        </p>
                        <p className="d-flex justify-content-between mb-3">
                            <span>Total Price:</span> 
                            <span className="fw-bold text-primary">
                                ₹{totalPrice?.toLocaleString('en-IN')}
                            </span>
                        </p>

                        {/* Dynamic Discount Message */}
                        {totalPrice > 5000 && (
                            <div className="alert alert-success py-2 small text-center mb-3">
                                🎉 You’ve earned free shipping and a 5% discount!
                            </div>
                        )}

                        <Link to="/checkout" className="btn btn-primary w-100 mt-2">
                            Proceed to Checkout
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartPage;
