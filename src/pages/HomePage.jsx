import React, { useState, useEffect, useCallback } from 'react';
import { ShoppingCart, Heart, Zap, Star, Gift, ShieldCheck, Leaf, Instagram, Mail, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from "react-router-dom";
import { useProducts } from "../contexts/ProductContext.jsx";



const useCart = () => ({
    addToCart: (product) => console.log(`Added ${product.name} to cart`),
});

const initScrollAnimations = () => {
    console.log("Scroll animations initialized (mocked).");
};

// ... (STATIC DATA: CATEGORIES_DATA, TESTIMONIALS, SOCIAL_PICS, USPs remain the same) ...
/*const CATEGORIES_DATA = [
    { name: "Rings", img: "https://placehold.co/300x300/FCD34D/4B5563?text=Rings" },
    { name: "Pendant necklaces", img: "https://placehold.co/300x300/FCD34D/4B5563?text=Pendants" },
    { name: "Bracelets", img: "https://placehold.co/300x300/FCD34D/4B5563?text=Bracelets" },
    { name: "Earrings", img: "https://placehold.co/300x300/FCD34D/4B5563?text=Earrings" },
    { name: "Jewellery Sets", img: "https://placehold.co/300x300/FCD34D/4B5563?text=Sets" },
    { name: "Custom Engraving", img: "https://placehold.co/300x300/FCD34D/4B5563?text=Custom" },
];*/

const TESTIMONIALS = [
    {
        name: "Riya Sharma",
        feedback: "Absolutely love my ring! The craftsmanship is amazing. Truly unique pieces.",
        img: "https://placehold.co/80x80/D1D5DB/4B5563?text=R",
    },
    {
        name: "Ankit Verma",
        feedback: "Great experience and fast delivery. Highly recommend! The packaging was luxurious.",
        img: "https://placehold.co/80x80/FCA5A5/4B5563?text=A",
        video: "https://www.youtube.com/embed/ScMzIvxBSi4?controls=0", // Simplified for demo
    },
    {
        name: "Pooja Singh",
        feedback: "Beautiful designs and excellent customer service. I found the perfect gift.",
        img: "https://placehold.co/80x80/FDE68A/4B5563?text=P",
    },
];

const SOCIAL_PICS = [
    "https://placehold.co/300x300/A3E4D7/000000?text=%23TrivyxaStyle+1",
    "https://placehold.co/300x300/F9E79F/000000?text=%23TrivyxaStyle+2",
    "https://placehold.co/300x300/D2B4DE/000000?text=%23TrivyxaStyle+3",
    "https://placehold.co/300x300/F5B7B1/000000?text=%23TrivyxaStyle+4",
];

const USPs = [
    { icon: Gift, title: "Handcrafted Quality", description: "Each piece is meticulously crafted by master artisans with decades of experience." },
    { icon: ShieldCheck, title: "Certified & Insured", description: "All diamonds and gemstones are GIA/IGL certified and fully insured during transit." },
    { icon: Leaf, title: "Sustainable Sourcing", description: "We use recycled gold and ethically sourced materials for a positive global impact." },
];
// ===================================
// Helper Components
// ===================================

const FavoriteToggleIcon = ({ isFavorite, onClick }) => (
    <button
        onClick={onClick}
        className="absolute top-3 right-3 p-2 rounded-full bg-white/70 backdrop-blur-sm shadow-md transition-all duration-300 hover:scale-110 z-10"
        aria-label="Toggle favorite"
    >
        <Heart size={20} className={isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-500'} />
    </button>
);

// FIX: Ensure CategoryCard uses the imported Link component.
const CategoryCard = ({ category }) => {
  // Get initials from category name
  const initials = category.name
    ? category.name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "?";

  return (
    <Link
      to={`/products?category=${encodeURIComponent(category.name)}`}
      className="flex flex-col items-center text-center p-2 group transition-transform duration-300"
      aria-label={`View ${category.name} collection`}
    >
      {/* Circle with initials */}
      <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden shadow-md mb-2 relative ring-2 ring-transparent group-hover:ring-amber-500 flex items-center justify-center bg-amber-100 text-amber-800">
        <span className="text-2xl font-bold select-none">{initials}</span>
      </div>

      {/* Category name below */}
      <p className="text-sm font-semibold text-gray-800 group-hover:text-amber-600">
        {category.name}
      </p>
    </Link>
  );
};




const ProductCardHome = ({ product, addToCart, badge }) => {
    const { toggleFavorite } = useProducts(); // This now gets the state-updating function

    // Using the addToCart passed as a prop from HomePage
    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(product); // This calls the mocked addToCart from useCart()
    };

    const handleToggleFavorite = (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(product.id); // This now calls the state-updating function in the hook
    };

    let badgeText = '';
    let badgeClass = '';
    switch (badge) {
        case "badge-hot":
            badgeText = "🔥 HOT";
            badgeClass = "bg-red-600";
            break;
        case "badge-editor":
            badgeText = "✨ EDITOR'S PICK";
            badgeClass = "bg-amber-500";
            break;
        case "badge-sale":
            badgeText = "SALE";
            badgeClass = "bg-green-600";
            break;
        default:
            break;
    }

    return (
        <div className="flex-shrink-0 w-64 md:w-72 relative rounded-xl overflow-hidden shadow-lg bg-white group transition-all duration-300 transform hover:shadow-2xl">
            {/* Badge */}
            {badge && (
                <span className={`absolute top-0 left-0 text-xs text-white font-bold px-3 py-1 rounded-br-lg z-20 ${badgeClass}`}>
                    {badgeText}
                </span>
            )}

            {/* Favorite Button: This is the desired component */}
            <FavoriteToggleIcon isFavorite={product.isFavorite} onClick={handleToggleFavorite} />

            {/* Product Image Link */}
            <Link to={`/products/${product.id}`} className="block relative overflow-hidden">
                <img
                    src={product.img}
                    alt={product.name}
                    className="w-full h-64 object-cover transition duration-500 group-hover:scale-105"
                    onError={(e) => e.target.src = "https://placehold.co/400x400/FCD34D/4B5563?text=Jewel"}
                />

                {/* Add to Cart button overlay */}
                <button
                    onClick={handleAddToCart}
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-11/12 text-center py-3 font-semibold bg-zinc-800 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-t-xl shadow-2xl hover:bg-amber-600"
                >
                    <ShoppingCart size={18} className="inline-block mr-2 align-middle" />
                    Quick Add
                </button>
            </Link>

            {/* Product Details */}
            <div className="p-4 text-center">
                <h3 className="font-semibold text-lg text-gray-800 truncate mb-1">
                    <Link to={`/products/${product.id}`} className="hover:text-amber-600 transition-colors">
                        {product.name}
                    </Link>
                </h3>
                {product.discountPrice && product.discountPrice < product.price ? (
                    <p className="font-bold text-red-500 mb-0">
                        ₹{product.discountPrice.toLocaleString("en-IN")}
                        <span className="text-gray-400 text-sm line-through ml-2 font-normal">
                            ₹{product.price.toLocaleString("en-IN")}
                        </span>
                    </p>
                ) : (
                    <p className="font-semibold text-gray-700 mb-0">₹{product.price?.toLocaleString("en-IN")}</p>
                )}
            </div>
        </div>
    );
};

// ===================================
// HeroCarousel Component for Slide Effect
// ===================================
const HeroCarousel = () => {
    const images = ["/images/gallery/4.jpg", "/images/gallery/5.jpg", "/images/gallery/6.jpg", "/images/gallery/7.jpg"];
    const totalSlides = images.length;
    const AUTO_SCROLL_INTERVAL = 5000; // 5 seconds

    const [activeIndex, setActiveIndex] = useState(0);

    // Function to move to the previous slide (circular loop)
    const prevSlide = () => {
        setActiveIndex((prevIndex) =>
            prevIndex === 0 ? totalSlides - 1 : prevIndex - 1
        );
    };

    // Function to move to the next slide (circular loop)
    const nextSlide = () => {
        setActiveIndex((prevIndex) =>
            prevIndex === totalSlides - 1 ? 0 : prevIndex + 1
        );
    };

    // Effect for automatic scrolling
    useEffect(() => {
        const interval = setInterval(() => {
            nextSlide();
        }, AUTO_SCROLL_INTERVAL);

        return () => clearInterval(interval);
    }, [activeIndex]);

    return (
        <section className="relative hero-home overflow-hidden">
            <div id="heroCarousel" className="relative w-full">
                {/* Carousel items wrapper */}
                <div className="relative h-[65vh]">
                    {images.map((img, idx) => {
                        // Determine the horizontal position of the slide
                        let transformValue;
                        if (idx === activeIndex) {
                            // Active slide is centered (0)
                            transformValue = 'translateX(0%)';
                        } else if (idx < activeIndex) {
                            // Slides before the active one go to the far left (-100%)
                            transformValue = 'translateX(-100%)';
                        } else {
                            // Slides after the active one come from the right (+100%)
                            transformValue = 'translateX(100%)';
                        }

                        return (
                            <div
                                // Use absolute positioning for slides to stack them
                                className={`absolute inset-0 transition-transform duration-1000 ease-in-out`}
                                key={idx}
                                style={{
                                    // Apply the calculated transform for the sliding effect
                                    transform: transformValue,
                                    // Ensure the slide is visible (z-index is often simpler to manage than opacity for slides)
                                    zIndex: idx === activeIndex ? 10 : 5,
                                    backgroundImage: `url(${img})`,
                                    backgroundSize: "cover",
                                    backgroundPosition: "center",
                                }}
                            >
                                <div className="absolute inset-0 bg-black/40 flex justify-center items-center">
                                    <div className="text-center text-white p-4">
                                        <h1 className="font-bold text-4xl sm:text-5xl md:text-6xl mb-4 tracking-tight drop-shadow-lg">Find Your Unique Sparkle</h1>
                                        <p className="text-lg sm:text-xl mb-6 font-light">Discover <b className="font-medium">handcrafted</b> and <b className="font-medium">vintage</b> fine jewellery.</p>
                                        <Link to="/products" className="inline-flex items-center justify-center px-8 py-3 text-lg font-semibold border border-transparent rounded-full shadow-lg text-white bg-amber-500 hover:bg-amber-600 transition duration-300 transform hover:scale-105">Shop All Jewellery →</Link>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Navigation buttons */}
                <button type="button" className="absolute top-0 start-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none" onClick={prevSlide}>
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 group-hover:bg-white/50 group-focus:ring-4 group-focus:ring-white">
                        <ChevronLeft className="w-6 h-6 text-white" />
                    </span>
                </button>
                <button type="button" className="absolute top-0 end-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none" onClick={nextSlide}>
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 group-hover:bg-white/50 group-focus:ring-4 group-focus:ring-white">
                        <ChevronRight className="w-6 h-6 text-white" />
                    </span>
                </button>

                {/* Optional: Slide Indicators */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-30 flex space-x-2">
                    {images.map((_, idx) => (
                        <button
                            key={idx}
                            type="button"
                            onClick={() => setActiveIndex(idx)}
                            className={` h-1 rounded transition-width duration-1000 ${idx === activeIndex ? 'w-12 bg-amber-500' : 'w-2 bg-white/50 hover:bg-white'
                                }`}
                            aria-label={`Go to slide ${idx + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

// ===================================
// HeroProductBanner Component
// ===================================

const HeroProductBannerItem = ({ product }) => (
    <Link
        to={`/products/${product.id}`}
        className="block relative overflow-hidden rounded-xl shadow-xl transition-all duration-500 hover:scale-[1.02] group"
    >
        <img
            src={product.img}
            alt={product.name}
            className="w-full h-80 object-cover"
        />
        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex items-end p-6">
            <div>
                <p className="text-sm font-light text-amber-300 mb-1 uppercase">{product.category}</p>
                <h3 className="text-2xl font-bold text-white mb-2">{product.name}</h3>
                <span className="inline-block px-4 py-2 bg-amber-500 text-white text-sm font-semibold rounded-full hover:bg-amber-600 transition">
                    Shop Now →
                </span>
            </div>
        </div>
    </Link>
);

const HeroProductBanner = ({ products }) => (
    <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-extrabold text-gray-900 text-center mb-8 tracking-tight">Featured Hero Pieces</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {products.map((product) => (
                    <HeroProductBannerItem key={product.id} product={product} />
                ))}
            </div>
        </div>
    </section>
);

// ===================================
// UserFavoritesSection Component
// ===================================

const UserFavoritesSection = ({ favoriteProducts, addToCart }) => {
    if (favoriteProducts.length === 0) {
        return (
            <section className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <Heart size={40} className="text-amber-500 mx-auto mb-4 fill-amber-500" />
                    <h3 className="text-3xl font-bold text-gray-800 mb-3">Your Wishlist is Empty!</h3>
                    <p className="text-gray-600 mb-6">Tap the heart icon on any product to save it here for later.</p>
                    <Link to="/products" className="inline-flex items-center px-6 py-3 border border-transparent text-base font-semibold rounded-full shadow-sm text-white bg-zinc-800 hover:bg-zinc-900 transition-colors">
                        Start Browsing Jewellery
                    </Link>
                </div>
            </section>
        );
    }

    return (
        <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center mb-6 border-b pb-2 border-red-300">
                    <h3 className="text-3xl font-bold text-gray-800 flex items-center">
                        <Heart size={28} className="text-red-500 fill-red-500 mr-2" />
                        Your Favorite Products
                    </h3>
                    <Link to="/favorites" className="text-amber-600 hover:text-amber-700 font-semibold transition-colors">View All Wishlist →</Link>
                </div>

                {/* Scrollable Container for Favorites */}
                <div className="flex overflow-x-auto space-x-6 pb-4 pt-2 -mx-4 px-4 sm:mx-0 sm:px-0">
                    {favoriteProducts.map((prod) => (
                        // No badge needed for favorites, just the standard card
                        <ProductCardHome key={prod.id} product={prod} addToCart={addToCart} />
                    ))}
                </div>
            </div>
        </section>
    );
};


// ===================================
// Main HomePage Component
// ===================================
const HomePage = () => {
    const { products, categories, loading, error } = useProducts();
    const { addToCart } = useCart();
    const [page, setPage] = useState('home');

    // --- Product Filtering ---
    const heroProducts = products.slice(0, 3);
    const hotSelling = products.slice(0, 4);
    const featured = products.slice(4, 8);
    const saleItems = products.filter(p => p.discountPrice && p.discountPrice < p.price).slice(0, 4);

    // Filter for favorite products
    const favoriteProducts = products.filter(p => p.isFavorite);
    // -------------------------

    useEffect(() => {
        initScrollAnimations();
    }, []);

    // Custom Scroll Container for Product Cards (Kept for consistency, although UserFavoritesSection uses its own)
    const ScrollableProductContainer = ({ children }) => (
        <div className="flex overflow-x-auto space-x-6 pb-4 pt-2 -mx-4 px-4 sm:mx-0 sm:px-0">
            {children}
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50 font-inter">

            {/* HERO SECTION */}
            <HeroCarousel />

            {/* CATEGORIES */}
            <section className="py-4 border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-content-between overflow-x-auto space-x-6">
                        {categories.length > 0 ? (
                            categories.map((category, idx) => (
                                <CategoryCard key={idx} category={category} />
                            ))
                        ) : (
                            <p className="text-center text-gray-500">No categories available.</p>
                        )}

                    </div>
                </div>
            </section>

            {/* 🌟 USER FAVORITES SECTION (New Position) 🌟 */}
            <UserFavoritesSection favoriteProducts={favoriteProducts} addToCart={addToCart} />
            {/* ------------------------------------------- */}

            {/* HERO PRODUCT BANNER (3 items) */}
            <HeroProductBanner products={heroProducts} />

            {/* PRODUCT SHOWCASE: HOT, FEATURED, SALE */}
            <section className="py-16 bg-white">
                <div className="mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-extrabold text-gray-900 text-center mb-12 tracking-tight">Our Curated Collections</h2>

                    {/* Hot Selling */}
                    <div className="mb-12">
                        <div className="flex justify-between items-center mb-6 border-b pb-2 border-amber-300">
                            <h3 className="text-3xl font-bold text-gray-800 flex items-center">
                                <Zap size={28} className="text-red-500 mr-2" />
                                Jewellery Hot Sellers
                            </h3>
                            <Link to="/products/hot" className="text-amber-600 hover:text-amber-700 font-semibold transition-colors">Shop Hot Items →</Link>
                        </div>
                        {loading ? <p className="text-center">Loading hot products...</p> : error ? <p className="text-center text-red-500">{error}</p> : (
                            <ScrollableProductContainer>
                                {hotSelling.map((prod) => (
                                    <ProductCardHome key={prod.id} product={prod} addToCart={addToCart} badge="badge-hot" />
                                ))}
                            </ScrollableProductContainer>
                        )}
                    </div>

                    {/* Featured Products */}
                    <div className="mb-12">
                        <div className="flex justify-between items-center mb-6 border-b pb-2 border-gray-300">
                            <h3 className="text-3xl font-bold text-gray-800 flex items-center">
                                <Star size={28} className="text-yellow-500 mr-2" />
                                Editor's Featured Picks
                            </h3>
                            <Link to="/products/featured" className="text-amber-600 hover:text-amber-700 font-semibold transition-colors">View All Featured →</Link>
                        </div>
                        <ScrollableProductContainer>
                            {featured.map((prod) => (
                                <ProductCardHome key={prod.id} product={prod} addToCart={addToCart} badge="badge-editor" />
                            ))}
                        </ScrollableProductContainer>
                    </div>

                    {/* Sale Items */}
                    <div className="mb-12">
                        <div className="flex justify-between items-center mb-6 border-b pb-2 border-green-300">
                            <h3 className="text-3xl font-bold text-gray-800 flex items-center">
                                <ShoppingCart size={28} className="text-green-600 mr-2" />
                                Limited Time Sale 💥
                            </h3>
                            <Link to="/products/sale" className="text-amber-600 hover:text-amber-700 font-semibold transition-colors">Grab a Deal →</Link>
                        </div>
                        <ScrollableProductContainer>
                            {saleItems.map((prod) => (
                                <ProductCardHome key={prod.id} product={prod} addToCart={addToCart} badge="badge-sale" />
                            ))}
                        </ScrollableProductContainer>
                    </div>

                </div>
            </section>

            {/* BRAND STORY / USP SECTION */}
            <section className="py-16 bg-gray-100">
                <div className="mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-extrabold text-gray-900 text-center mb-12 tracking-tight">Why Choose Trivyxa?</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {USPs.map((usp, index) => (
                            <div key={index} className="text-center p-8 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border-t-4 border-amber-500">
                                <usp.icon size={48} className="text-amber-500 mx-auto mb-4" />
                                <h3 className="text-xl font-bold mb-3 text-gray-800">{usp.title}</h3>
                                <p className="text-gray-600">{usp.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* TESTIMONIALS & SOCIAL WALL */}
            <section className="py-16">
                <div className="mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-extrabold text-gray-900 text-center mb-12 tracking-tight">Customer Love & Inspiration</h2>

                    {/* Testimonials Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                        {TESTIMONIALS.map((t, idx) => (
                            <div
                                key={idx}
                                className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 flex flex-col items-center text-center"
                            >
                                <img
                                    src={t.img}
                                    alt={`${t.name}'s photo`}
                                    className="w-20 h-20 rounded-full object-cover mb-4 ring-2 ring-amber-500"
                                />
                                <p className="italic text-gray-700 mb-4">“{t.feedback}”</p>
                                <h4 className="font-bold text-lg text-gray-900">- {t.name}</h4>
                                {t.video && (
                                    <div className="mt-4 w-full aspect-video rounded-lg overflow-hidden shadow-md">
                                        <iframe
                                            src={t.video}
                                            title={`${t.name} video feedback`}
                                            allowFullScreen
                                            className="w-full h-full"
                                        />
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Social Wall */}
                    <div className="text-center mb-8">
                        <h3 className="text-3xl font-bold text-gray-800 mb-4 flex items-center justify-center">
                            <Instagram size={28} className="text-pink-500 mr-2" />
                            #TrivyxaStyle: Tag Us!
                        </h3>
                        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">Share your beautiful looks to be featured on our social wall. We love seeing how you style our jewellery!</p>
                        <div className="flex justify-center gap-4 flex-wrap">
                            {SOCIAL_PICS.map((src, idx) => (
                                <a
                                    href="https://instagram.com/trivyxa"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    key={idx}
                                    className="block w-36 h-36 rounded-xl overflow-hidden shadow-lg transition-transform duration-300 hover:scale-105"
                                >
                                    <img
                                        src={src}
                                        alt={`Trivyxa customer photo #${idx + 1}`}
                                        className="w-full h-full object-cover"
                                        onError={(e) => e.target.src = "https://placehold.co/144x144/FCD34D/4B5563?text=Style"}
                                    />
                                </a>
                            ))}
                        </div>
                        <a
                            href="https://instagram.com/trivyxa"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-8 inline-flex items-center px-6 py-3 border border-gray-300 text-base font-semibold rounded-full text-gray-700 bg-white hover:bg-gray-100 transition-colors shadow-md"
                        >
                            <Instagram size={20} className="mr-2 text-pink-500" /> Follow Us & See More
                        </a>
                    </div>
                </div>
            </section>

            {/* NEWSLETTER SECTION */}
            <section className="bg-amber-500 py-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
                    <h2 className="text-4xl font-extrabold mb-4 tracking-tight">Get 10% Off Your First Order!</h2>
                    <p className="text-lg font-light mb-8">Subscribe to our exclusive newsletter for early access to sales, new arrivals, and special discounts.</p>
                    <form className="max-w-xl mx-auto">
                        <div className="flex rounded-full overflow-hidden shadow-xl">
                            <input
                                type="email"
                                className="w-full px-6 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-white"
                                placeholder="Enter your email address"
                                aria-label="Email address"
                                required
                            />
                            <button
                                className="px-6 py-3 font-semibold bg-zinc-800 text-white hover:bg-zinc-900 transition-colors flex items-center"
                                type="submit"
                                onClick={(e) => { e.preventDefault(); console.log('Subscribed!'); }}
                            >
                                <Mail size={20} className="mr-2" /> Subscribe
                            </button>
                        </div>
                    </form>
                </div>
            </section>

            {/* FOOTER */}
            <footer className="bg-zinc-900 text-white py-10">
                <div className="mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <p className="text-xl font-bold text-amber-500 mb-4">Trivyxa Jewellery</p>
                    <div className="flex justify-center space-x-6 text-sm mb-6">
                        <Link to="/about" className="text-gray-300 hover:text-amber-500 transition-colors">About Us</Link>
                        <Link to="/returns" className="text-gray-300 hover:text-amber-500 transition-colors">Returns & Exchange</Link>
                        <Link to="/faq" className="text-gray-300 hover:text-amber-500 transition-colors">FAQ</Link>
                        <Link to="/contact" className="text-gray-300 hover:text-amber-500 transition-colors">Contact</Link>
                    </div>
                    <div className="border-t border-zinc-700 pt-6">
                        <p className="text-sm text-gray-500">© 2025 Trivyxa. All Rights Reserved. | Designed with ❤️ & Code</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default HomePage;