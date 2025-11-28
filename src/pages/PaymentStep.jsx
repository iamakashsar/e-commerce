import React from 'react';

const PaymentStep = ({ form, handleChange, nextStep, prevStep }) => {
  return (
    <div>
      <h4 className="mb-3">Payment Method</h4>
      <form onSubmit={(e) => { e.preventDefault(); nextStep(); }}>
        <div className="mb-3">
          <label className="form-label fw-bold">Select Payment Method</label>
          <select name="paymentMethod" className="form-select" value={form.paymentMethod} onChange={handleChange}>
            <option value="card">Credit / Debit Card</option>
            <option value="upi">UPI / Wallet</option>
            <option value="cod">Cash on Delivery</option>
          </select>
        </div>
        <div className="d-flex justify-content-between">
          <button type="button" className="btn btn-outline-secondary" onClick={prevStep}>Back: Shipping</button>
          <button type="submit" className="btn btn-primary">Next: Review</button>
        </div>
      </form>
    </div>
  );
};

export default PaymentStep;
