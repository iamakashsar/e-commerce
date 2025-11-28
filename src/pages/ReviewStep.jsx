import React from 'react';

const ReviewStep = ({ cartItems, totalPrice, shippingFee, form, prevStep, handlePlaceOrder }) => {
  return (
    <div>
      <h4 className="mb-3">Review Your Order</h4>
      <div className="mb-3">
        {cartItems.map(item => (
          <div key={item.id} className="d-flex justify-content-between mb-2">
            <span>{item.name} x {item.quantity}</span>
            <span>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
          </div>
        ))}
        <hr />
        <div className="d-flex justify-content-between mb-1">
          <span>Subtotal</span>
          <span>₹{totalPrice.toLocaleString('en-IN')}</span>
        </div>
        <div className="d-flex justify-content-between mb-1">
          <span>Shipping</span>
          <span>₹{shippingFee.toLocaleString('en-IN')}</span>
        </div>
        <div className="d-flex justify-content-between fw-bold text-primary">
          <span>Total</span>
          <span>₹{(totalPrice + shippingFee).toLocaleString('en-IN')}</span>
        </div>
      </div>

      <h5 className="mb-3">Shipping Info</h5>
      <p>{form.name}, {form.address}, {form.city}, {form.state} - {form.zip}</p>
      <p>Email: {form.email}</p>
      <p>Payment Method: {form.paymentMethod.toUpperCase()}</p>

      <div className="d-flex justify-content-between">
        <button type="button" className="btn btn-outline-secondary" onClick={prevStep}>Back: Payment</button>
        <button type="button" className="btn btn-success" onClick={handlePlaceOrder}>Place Order</button>
      </div>
    </div>
  );
};

export default ReviewStep;
