import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const OrderConfirmationPage = () => {
  const location = useLocation();
  const { orderId, totalPrice, name } = location.state || {};

  if (!orderId) {
    return (
      <div className="container py-5 text-center" style={{ marginTop: '100px' }}>
        <h2 className="fw-bold">No Order Found</h2>
        <Link to="/products" className="btn btn-primary mt-3">Go Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container py-5" style={{ marginTop: '70px' }}>
      <div className="card p-5 text-center shadow-sm">
        <h2 className="fw-bold mb-3">Thank you, {name}!</h2>
        <p className="lead mb-2">Your order has been placed successfully.</p>
        <p className="mb-3">Order ID: <strong>{orderId}</strong></p>
        <p className="mb-4">Total Paid: <strong>₹{totalPrice?.toLocaleString('en-IN')}</strong></p>
        <Link to="/products" className="btn btn-primary">Continue Shopping</Link>
      </div>
    </div>
  );
};

export default OrderConfirmationPage;
