import React, { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

// REAL CONTEXTS (IMPORTANT)
import { useAuth } from "../contexts/AuthContext.jsx";
import { useCart } from "../contexts/CartContext.jsx";
import { useFavorites } from "../contexts/FavoritesContext.jsx";

// Placeholder Data
const CATEGORIES_DATA = [
  { name: "Rings", img: "https://via.placeholder.com/300/F08080/FFFFFF?text=Rings" },
  { name: "Pendant Necklaces", img: "https://via.placeholder.com/300/40E0D0/000000?text=Necklaces" },
  { name: "Bracelets", img: "https://via.placeholder.com/300/DAA520/FFFFFF?text=Bracelets" },
  { name: "Earrings", img: "https://via.placeholder.com/300/87CEFA/000000?text=Earrings" },
  { name: "Jewellery Sets", img: "https://via.placeholder.com/300/90EE90/000000?text=Sets" },
  { name: "Custom Engraving", img: "https://via.placeholder.com/300/F5DEB3/000000?text=Custom" },
];

const COUNTRIES = [
  { name: "India", flag: "🇮🇳", currency: "₹" },
  { name: "USA", flag: "🇺🇸", currency: "$" },
];

// --- Helper Component for Icon Links ---
const NavIconLink = ({ to, label, children, count }) => (
  <Link
    to={to}
    className="btn btn-link text-dark position-relative p-0 me-3"
    aria-label={label}
  >
    {children}
    {count > 0 && (
      <span
        className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
        style={{ fontSize: "0.65rem", padding: "0.3em 0.5em" }}
      >
        {count}
      </span>
    )}
  </Link>
);

const Navbar = () => {
  const { user, isLoggedIn, logout } = useAuth();
  const { totalItems } = useCart();
  const { getTotalFavoriteItems } = useFavorites();

  const favoritesCount = getTotalFavoriteItems();
  const navigate = useNavigate();

  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showCategories, setShowCategories] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest(".dropdown")) {
        setShowProfileDropdown(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleCategorySelect = (category) => {
    setSearchQuery(category);
    setShowCategories(false);
    navigate(`/products?category=${encodeURIComponent(category)}`);
    setMenuOpen(false);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    }
    setMenuOpen(false);
  };

  const handleCountrySelect = (country) => {
    setSelectedCountry(country);
  };

  return (
    <nav
      className={`navbar navbar-expand-lg navbar-light bg-white fixed-top ${
        isScrolled ? "shadow-sm" : ""
      }`}
    >
      <div className="container-xl d-flex align-items-center">

        {/* Brand */}
        <div className="d-flex align-items-center me-4">
          <Link className="navbar-brand fw-bold fs-3 text-primary me-3" to="/">
            Trivyxa
          </Link>

          {/* Categories Dropdown */}
          <div
            className="dropdown d-none d-lg-block position-relative"
            onMouseEnter={() => setShowCategories(true)}
            onMouseLeave={() => setShowCategories(false)}
          >
            <button className="btn d-flex align-items-center px-2 py-1 categori">
              <i className="bi bi-list me-1"></i>
              <span className="small">Categories</span>
            </button>

            {showCategories && (
              <div
                className="position-absolute bg-white border rounded shadow-lg"
                style={{ zIndex: 1050, minWidth: "200px" }}
              >
                {CATEGORIES_DATA.map((cat) => (
                  <div
                    key={cat.name}
                    className="d-flex align-items-center p-2 category-item"
                    style={{ cursor: "pointer" }}
                    onClick={() => handleCategorySelect(cat.name)}
                  >
                    <img
                      src={cat.img}
                      alt={cat.name}
                      className="me-2 rounded"
                      style={{ width: "30px", height: "30px", objectFit: "cover" }}
                    />
                    <span className="fw-medium small">{cat.name}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Hamburger */}
        <button
          className="navbar-toggler border-0"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Content */}
        <div
          className={`navbar-mobile-collapse navbar-collapse ${
            menuOpen ? "show" : ""
          } justify-content-lg-between align-items-lg-center`}
        >
          {/* Search Bar */}
          <form
            className="d-flex me-lg-4 my-2 my-lg-0"
            onSubmit={handleSearchSubmit}
            style={{ maxWidth: "450px" }}
          >
            <div className="input-group position-relative w-100">
              <input
                type="text"
                className="form-control rounded-pill ps-5 pe-5 shadow-sm"
                placeholder="Search products or categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />

              <button
                className="btn text-dark p-0 position-absolute top-50 start-0 translate-middle-y ms-1"
                type="submit"
              >
                <img src="/images/icons/search.png" alt="Search" width="25" />
              </button>

              {searchQuery && (
                <button
                  className="btn text-dark p-0 position-absolute top-50 end-0 translate-middle-y me-2"
                  type="button"
                  onClick={() => setSearchQuery("")}
                >
                  <img src="/images/icons/close.png" alt="Clear" width="25" />
                </button>
              )}
            </div>
          </form>

          {/* Links */}
          {["Home", "Products", "Gallery", "About", "Contact"].map((item) => (
            <NavLink
              key={item}
              className="nav-link text-dark fw-bold small me-lg-2 my-1"
              to={`/${item === "Home" ? "" : item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </NavLink>
          ))}

          {/* Right Icons */}
          <div className="d-flex justify-content-between align-items-center mt-2 mt-lg-0">
            {/* Country Selector */}
            <div className="dropdown me-3">
              <button
                className="btn btn-outline-secondary rounded-circle p-2"
                data-bs-toggle="dropdown"
              >
                {selectedCountry.flag}
              </button>

              <ul className="dropdown-menu">
                {COUNTRIES.map((country) => (
                  <li key={country.name}>
                    <button
                      className="dropdown-item"
                      onClick={() => handleCountrySelect(country)}
                    >
                      {country.flag} {country.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Favorites */}
            <NavIconLink to="/favorites" label="Favorites" count={favoritesCount}>
              <img src="/images/icons/favorite.png" alt="Fav" width="25" />
            </NavIconLink>

            {/* Cart */}
            <NavIconLink to="/cart" label="Cart" count={totalItems}>
              <img src="/images/icons/cart.png" alt="Cart" width="25" />
            </NavIconLink>

            {/* Profile */}
            <div className="dropdown me-3 position-relative">
              <button
                className="btn btn-link text-dark p-0"
                onClick={() => setShowProfileDropdown(!showProfileDropdown)}
              >
                <img src="/images/icons/profile.png" alt="Profile" width="25" />
              </button>

              {showProfileDropdown && (
                <div
                  className="position-absolute end-0 mt-2 bg-white border rounded shadow-lg py-2"
                  style={{ zIndex: 1050, minWidth: "220px" }}
                >
                  {isLoggedIn ? (
                    <>
                      <div className="d-flex align-items-center px-3 pb-2 border-bottom">
                        <img
                          src="https://via.placeholder.com/40"
                          className="rounded-circle me-2"
                          width="40"
                          alt="User"
                        />
                        <div>
                          <div className="fw-semibold small">
                            Hi, {user?.name}
                          </div>
                          <div className="text-muted small">
                            {user?.email}
                          </div>
                        </div>
                      </div>

                      <Link className="dropdown-item small py-2" to="/profile">
                        My Profile
                      </Link>
                      <Link className="dropdown-item small py-2" to="/orders">
                        My Orders
                      </Link>
                      <hr className="my-1" />
                      <button
                        className="dropdown-item text-danger small py-2"
                        onClick={handleLogout}
                      >
                        Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="px-3 pb-2 text-center">
                        <div className="fw-semibold small">Welcome, Guest!</div>
                        <div className="text-muted small">
                          Please sign in to continue
                        </div>
                      </div>

                      <Link
                        to="/login"
                        className="dropdown-item text-primary fw-semibold small text-center py-2"
                      >
                        Sign In
                      </Link>

                      <Link
                        to="/register"
                        className="dropdown-item small text-center py-2"
                      >
                        Register
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
