import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext.jsx';
import { useNavigate } from 'react-router-dom';
import ShippingStep from './ShippingStep.jsx';
import PaymentStep from './PaymentStep.jsx';
import ReviewStep from './ReviewStep.jsx';

const CheckoutPage = () => {
  const { cartItems, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '', email: '', address: '', city: '', state: '', zip: '', paymentMethod: 'card',
  });
  const [step, setStep] = useState(1);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const shippingFee = cartItems.length > 0 ? 100 : 0;

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  const nextStep = () => setStep(prev => Math.min(prev + 1, 3));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
    clearCart();

    // Mock email alert
    const orderDetails = `
      Order Confirmation ✅
      Name: ${form.name}
      Email: ${form.email}
      Total Paid: ₹${(totalPrice + shippingFee)?.toLocaleString('en-IN')}
      Shipping Address: ${form.address}, ${form.city}, ${form.state}, ${form.zip}
      Payment Method: ${form.paymentMethod.toUpperCase()}
    `;
    alert(orderDetails);
  };

  if (cartItems.length === 0 && !orderPlaced) {
    return (
      <div className="container py-5 text-center">
        <div className="alert alert-info p-5 shadow-sm">
          <h2 className="fw-bold mb-3">Your Cart is Empty 🛒</h2>
          <p className="lead">Add products before proceeding to checkout.</p>
        </div>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="container py-5 text-center">
        <div className="alert alert-success p-5 shadow-sm">
          <h2 className="fw-bold mb-3">Order Placed Successfully ✅</h2>
          <p className="lead">Thank you, {form.name}! Your order has been received.</p>
          <p>Total Paid: <b>₹{(totalPrice + shippingFee)?.toLocaleString('en-IN')}</b></p>
          <button className="btn btn-primary mt-3" onClick={() => navigate('/products')}>Continue Shopping</button>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h1 className="fw-bold mb-4">Checkout</h1>

      {/* Step Progress */}
      <div className="mb-4">
        <div className="progress mb-2" style={{ height: '8px' }}>
          <div
            className="progress-bar bg-primary"
            role="progressbar"
            style={{ width: `${(step / 3) * 100}%` }}
            aria-valuenow={(step / 3) * 100}
            aria-valuemin="0"
            aria-valuemax="100"
          ></div>
        </div>

        <div className="d-flex justify-content-between">
          <div className="text-center flex-fill">
            <div className={`rounded-circle p-2 ${step >= 1 ? 'bg-primary text-white' : 'bg-light text-muted border'}`}>1</div>
            <small>Shipping</small>
          </div>
          <div className="text-center flex-fill">
            <div className={`rounded-circle p-2 ${step >= 2 ? 'bg-primary text-white' : 'bg-light text-muted border'}`}>2</div>
            <small>Payment</small>
          </div>
          <div className="text-center flex-fill">
            <div className={`rounded-circle p-2 ${step >= 3 ? 'bg-primary text-white' : 'bg-light text-muted border'}`}>3</div>
            <small>Review</small>
          </div>
        </div>
      </div>

      <div className="row">
        {/* Left: Cart Summary */}
        <div className="col-lg-6 mb-4">
          <h4 className="mb-3">Your Order</h4>
          {cartItems.map(item => (
            <div key={item.id} className="card mb-3 shadow-sm">
              <div className="row g-0 align-items-center">
                <div className="col-4">
                  <img src={item.img} className="img-fluid rounded-start" alt={item.name} style={{ objectFit: 'cover', height: '80px' }} />
                </div>
                <div className="col-8">
                  <div className="card-body p-2">
                    <h6 className="fw-bold mb-1">{item.name}</h6>
                    <p className="mb-0 small">Qty: {item.quantity}</p>
                    <p className="mb-0 text-primary fw-bold">₹{(item.price * item.quantity)?.toLocaleString('en-IN')}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
          <div className="card p-3 shadow-sm">
            <p className="d-flex justify-content-between mb-1"><span>Subtotal:</span> <span>₹{totalPrice?.toLocaleString('en-IN')}</span></p>
            <p className="d-flex justify-content-between mb-1"><span>Shipping:</span> <span>₹{shippingFee?.toLocaleString('en-IN')}</span></p>
            <hr />
            <p className="d-flex justify-content-between fw-bold text-primary"><span>Total:</span> <span>₹{(totalPrice + shippingFee)?.toLocaleString('en-IN')}</span></p>
          </div>
        </div>

        {/* Right: Step Component */}
        <div className="col-lg-6">
          {step === 1 && <ShippingStep form={form} handleChange={handleChange} nextStep={nextStep} />}
          {step === 2 && <PaymentStep form={form} handleChange={handleChange} nextStep={nextStep} prevStep={prevStep} />}
          {step === 3 && <ReviewStep cartItems={cartItems} totalPrice={totalPrice} shippingFee={shippingFee} form={form} prevStep={prevStep} handlePlaceOrder={handlePlaceOrder} />}
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
