import React from "react";

const ProductReviewCard = ({ review }) => {
  const { customer, rating, comment } = review;

  // Helper to render stars
  const renderStars = () => {
    const fullStars = Math.floor(rating);
    const emptyStars = 5 - fullStars;
    return (
      <>
        {[...Array(fullStars)].map((_, i) => (
          <span key={i} className="text-warning">&#9733;</span> // Filled star
        ))}
        {[...Array(emptyStars)].map((_, i) => (
          <span key={i} className="text-muted">&#9734;</span> // Empty star
        ))}
      </>
    );
  };

  return (
    <div className="card mb-3 shadow-sm">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <h6 className="mb-0 fw-semibold">{customer}</h6>
          <div>{renderStars()}</div>
        </div>
        <p className="mb-0 text-secondary">{comment}</p>
      </div>
    </div>
  );
};

export default ProductReviewCard;
