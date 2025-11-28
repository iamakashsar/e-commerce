import React from 'react';
import { products } from '../data/productsData.js';
import ProductCard from '../components/ProductCard.jsx'; // your existing ProductCard

const SalePage = () => {
  const saleProducts = products.filter(p => p.onSale);

  return (
    <div className="container py-5" style={{ paddingTop: '80px' }}>
      <h1 className="fw-bold mb-4 text-center">All Sale Items 🔥</h1>

      {saleProducts.length === 0 ? (
        <p className="text-center text-muted fs-5">
          No items on sale at the moment. Check back soon!
        </p>
      ) : (
        <div className="row g-4">
          {saleProducts.map(product => (
            <div className="col-sm-6 col-md-4 col-lg-3" key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SalePage;
