import React from 'react';

const ShippingStep = ({ form, handleChange, nextStep }) => {
  return (
    <div>
      <h4 className="mb-3">Shipping Information</h4>
      <form onSubmit={(e) => { e.preventDefault(); nextStep(); }}>
        <div className="mb-3">
          <label className="form-label fw-bold">Full Name</label>
          <input type="text" name="name" className="form-control" value={form.name} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label fw-bold">Email</label>
          <input type="email" name="email" className="form-control" value={form.email} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label fw-bold">Address</label>
          <input type="text" name="address" className="form-control" value={form.address} onChange={handleChange} required />
        </div>
        <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label fw-bold">City</label>
            <input type="text" name="city" className="form-control" value={form.city} onChange={handleChange} required />
          </div>
          <div className="col-md-6 mb-3">
            <label className="form-label fw-bold">State</label>
            <input type="text" name="state" className="form-control" value={form.state} onChange={handleChange} required />
          </div>
        </div>
        <div className="mb-3">
          <label className="form-label fw-bold">ZIP / Postal Code</label>
          <input type="text" name="zip" className="form-control" value={form.zip} onChange={handleChange} required />
        </div>
        <button type="submit" className="btn btn-primary w-100">Next: Payment</button>
      </form>
    </div>
  );
};

export default ShippingStep;
