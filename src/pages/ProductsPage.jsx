import React, { useState, useMemo, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, SlidersHorizontal } from "lucide-react";
import { useProducts } from "../contexts/ProductContext.jsx";
import { useCart } from "../contexts/CartContext.jsx";
import ProductCard from "../components/ProductCard.jsx";

const ProductsPage = () => {
  const navigate = useNavigate();
  const { products, loading, error } = useProducts();
  const { addToCart } = useCart();

  const [searchParams] = useSearchParams();
  const categoryFromURL = searchParams.get("category");

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [filters, setFilters] = useState({ metal: [], stone: [], priceMax: 50000 });
  const [sortBy, setSortBy] = useState("newest");
  const [searchTerm, setSearchTerm] = useState("");
  const [cartMessages, setCartMessages] = useState({});
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    if (categoryFromURL && categoryFromURL !== selectedCategory) {
      setSelectedCategory(categoryFromURL);
    }
  }, [categoryFromURL]);

  // --- Filter Options ---
  const metalOptions = useMemo(
    () => (loading || error ? [] : [...new Set(products.map((p) => p.metal))]),
    [products, loading, error]
  );
  const stoneOptions = useMemo(
    () => (loading || error ? [] : [...new Set(products.map((p) => p.stone))]),
    [products, loading, error]
  );
  const categories = useMemo(
    () => (loading || error ? [] : ["all", ...new Set(products.map((p) => p.category))]),
    [products, loading, error]
  );

  // --- Handlers ---
  const handleFilterChange = (filterType, value) => {
    setFilters((prev) => {
      const current = prev[filterType];
      if (current.includes(value))
        return { ...prev, [filterType]: current.filter((item) => item !== value) };
      return { ...prev, [filterType]: [...current, value] };
    });
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    setCartMessages((prev) => ({ ...prev, [product.id]: `Added ${product.name} to bag!` }));
    setTimeout(() => setCartMessages((prev) => ({ ...prev, [product.id]: "" })), 2000);
  };

  const handleProductClick = (id) => navigate(`/products/${id}`);

  // --- Filter + Sort + Search ---
  const filteredProducts = useMemo(() => {
    if (loading || error) return [];

    let current = products.filter((p) => {
      if (selectedCategory !== "all" && p.category !== selectedCategory) return false;
      if (p.price > filters.priceMax) return false;
      if (filters.metal.length > 0 && !filters.metal.includes(p.metal)) return false;
      if (filters.stone.length > 0 && !filters.stone.includes(p.stone)) return false;
      if (searchTerm && !p.name.toLowerCase().includes(searchTerm.toLowerCase())) return false;
      return true;
    });

    if (sortBy === "price-asc") current.sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") current.sort((a, b) => b.price - a.price);
    return current;
  }, [filters, sortBy, selectedCategory, products, searchTerm, loading, error]);

  // --- Loading / Error States ---
  if (loading)
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh]">
        <div className="spinner-border text-primary"></div>
        <p className="mt-3 text-muted">Fetching the jewelry collection...</p>
      </div>
    );

  if (error)
    return (
      <div className="container py-5 text-center">
        <div className="alert alert-danger">Failed to load products: {error}</div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      {/* 🌟 Header */}
      <section className="text-center py-16 bg-amber-100 relative">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 drop-shadow-sm">
          Fine <span className="text-amber-600">Jewelry</span> Collection
        </h1>
        <p className="text-gray-600 mt-2">
          Discover handcrafted elegance and timeless designs
        </p>
      </section>

      {/* 🧭 Toolbar */}
      <div className="container mx-auto px-3 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3 border-b">
        {/* Categories */}
        <div className="flex overflow-x-auto gap-2 pb-2 md:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 text-sm rounded-full whitespace-nowrap transition ${selectedCategory === cat
                  ? "bg-amber-600 text-white shadow"
                  : "bg-white border hover:bg-amber-50 text-gray-700"
                }`}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        {/* Search + Sort + Filter */}
        <div className="flex flex-wrap items-center justify-between gap-2 md:gap-3">
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border rounded-full px-3 py-1 text-sm w-40 md:w-56 focus:ring-2 focus:ring-amber-400"
          />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border rounded-full px-3 py-1 text-sm"
          >
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
          <button
            onClick={() => setIsFilterOpen(true)}
            className="flex items-center gap-2 bg-amber-600 text-white px-3 py-1 rounded-full hover:bg-amber-700 transition"
          >
            <SlidersHorizontal size={16} /> Filters
          </button>
        </div>
      </div>

      {/* 🪄 Filter Drawer */}
      <AnimatePresence>
        {isFilterOpen && (
          <motion.div
            className="fixed inset-0 bg-black/50 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsFilterOpen(false)}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{
                x: window.innerWidth >= 768 ? "-100%" : 0,
                y: window.innerWidth < 768 ? "100%" : 0,
              }}
              animate={{ x: 0, y: 0 }}
              exit={{
                x: window.innerWidth >= 768 ? "-100%" : 0,
                y: window.innerWidth < 768 ? "100%" : 0,
              }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
              className={`fixed bg-white shadow-2xl z-50 overflow-y-auto
                ${window.innerWidth >= 768
                  ? "top-[var(--navbar-height,64px)] left-0 h-[calc(100vh-var(--navbar-height,64px))] w-80 rounded-r-2xl"
                  : "bottom-0 left-0 right-0 h-[80vh] rounded-t-2xl"
                }
              `}
            >
              <button
                onClick={() => setIsFilterOpen(false)}
                className="absolute top-4 right-4 text-gray-600 hover:text-black"
              >
                <X size={22} />
              </button>

              <div className="p-6 pb-20">
                <h3 className="text-xl font-bold mb-6 text-gray-800">Refine Your Selection</h3>

                {/* Price Filter */}
                <div className="mb-6">
                  <label className="block font-semibold text-sm mb-2">
                    Max Price: ₹{filters.priceMax.toLocaleString("en-IN")}
                  </label>
                  <input
                    type="range"
                    min="1000"
                    max="50000"
                    step="1000"
                    value={filters.priceMax}
                    onChange={(e) =>
                      setFilters((prev) => ({ ...prev, priceMax: +e.target.value }))
                    }
                    className="w-full accent-amber-600"
                  />
                </div>

                {/* Metal */}
                <div className="mb-6">
                  <h6 className="font-semibold text-sm mb-2">Metal</h6>
                  <div className="flex flex-wrap gap-2">
                    {metalOptions.map((m) => (
                      <button
                        key={m}
                        onClick={() => handleFilterChange("metal", m)}
                        className={`px-3 py-1 rounded-full text-sm border transition ${filters.metal.includes(m)
                            ? "bg-amber-600 text-white border-amber-600"
                            : "border-gray-300 hover:bg-gray-100"
                          }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Stone */}
                <div className="mb-6">
                  <h6 className="font-semibold text-sm mb-2">Stone</h6>
                  <div className="flex flex-wrap gap-2">
                    {stoneOptions.map((s) => (
                      <button
                        key={s}
                        onClick={() => handleFilterChange("stone", s)}
                        className={`px-3 py-1 rounded-full text-sm border transition ${filters.stone.includes(s)
                            ? "bg-amber-600 text-white border-amber-600"
                            : "border-gray-300 hover:bg-gray-100"
                          }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => setFilters({ metal: [], stone: [], priceMax: 50000 })}
                  className="w-full bg-gray-100 text-gray-800 py-2 rounded-full font-medium hover:bg-gray-200 transition"
                >
                  Reset Filters
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 💎 Product Grid */}
      <section className="container mx-auto px-3 py-8">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => handleProductClick(product.id)}
                className="cursor-pointer"
              >
                <ProductCard
                  product={product}
                  onAddToCart={(e) => {
                    e.stopPropagation();
                    handleAddToCart(product);
                  }}
                  onQuickView={(e) => {
                    e.stopPropagation();
                    setQuickViewProduct(product);
                  }}
                />
                {cartMessages[product.id] && (
                  <p className="text-green-600 text-sm mt-1">
                    {cartMessages[product.id]}
                  </p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-500">
            <h3 className="text-xl font-semibold mb-2">No Products Found</h3>
            <p>Try adjusting your filters or search term.</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default ProductsPage;
