// src/pages/AdminPage.jsx
import React from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";

// Admin sections
import ProductsPage from "./admin/ProductsPage.jsx";
import OrdersPage from "./admin/OrdersPage.jsx";
import GalleryPage from "./admin/GalleryPage.jsx";
import UsersPage from "./admin/UsersPage.jsx";
import ReportsPage from "./admin/ReportsPage.jsx";

const AdminPage = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Remove admin status from localStorage
    localStorage.removeItem("isAdmin");
    // Redirect to admin login page
    navigate("/admin/login");
  };

  return (
    <div className="d-flex" style={{ minHeight: "100vh" }}>
      {/* Sidebar */}
      <div style={{ width: "250px", background: "#1e293b", color: "white", padding: "20px" }}>
        <h3>Admin Panel</h3>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li><Link to="products" style={{ color: "white" }}>Products</Link></li>
          <li><Link to="orders" style={{ color: "white" }}>Orders</Link></li>
          <li><Link to="gallery" style={{ color: "white" }}>Gallery</Link></li>
          <li><Link to="users" style={{ color: "white" }}>Users</Link></li>
          <li><Link to="reports" style={{ color: "white" }}>Reports</Link></li>
          <li style={{ marginTop: "20px" }}>
            <button 
              onClick={handleLogout} 
              style={{ padding: "8px 12px", cursor: "pointer", background: "#ef4444", border: "none", borderRadius: "5px", color: "white" }}
            >
              Logout
            </button>
            <li>
  <button onClick={() => { 
      localStorage.removeItem("isAdmin"); 
      window.location.href="/admin/login"; 
  }} style={{ color: "white", background: "transparent", border: "none", cursor: "pointer" }}>
      Logout
  </button>
</li>

          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-grow-1 p-4">
        <h1>Welcome to Admin Dashboard</h1>
        <Routes>
          <Route path="products" element={<ProductsPage />} />
          <Route path="orders" element={<OrdersPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="reports" element={<ReportsPage />} />
          <Route path="*" element={<h2>Select a section from the sidebar</h2>} />
        </Routes>
      </div>
    </div>
  );
};

export default AdminPage;
