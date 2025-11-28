import React from "react";
import { Routes, Route, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from '../contexts/AuthContext.jsx'; // 💡 Import the context hook

// Assuming you have these pages created in src/pages/admin/
import ProductsPage from "./admin/ProductsPage";
import OrdersPage from "./admin/OrdersPage";
import GalleryPage from "./admin/GalleryPage";
import UsersPage from "./admin/UsersPage";
import ReportsPage from "./admin/ReportsPage";// Ensure this CSS file path is correct
import "../styles/AdminDashboard.css"; 

// A simple component for the default view when path is exactly /admin/dashboard
const DefaultDashboardView = ({ navigate }) => (
    <div className="welcome-card">
        <h2>Welcome to Admin Dashboard</h2>
        <p>Select a section from the sidebar to manage your products, orders, gallery, users, or view reports.</p>
        <button 
            className="btn btn-primary mt-3" 
            onClick={() => navigate('products')}
        >
            Go to Products Management
        </button>
    </div>
);


const AdminDashboard = () => {
    const navigate = useNavigate();
    const { adminLogout } = useAuth(); // 💡 Get the dedicated adminLogout function

    const handleLogout = () => {
        adminLogout(); // 💡 Use the context function to clear admin status
        navigate("/admin/login");
    };

    return (
        <div className="admin-dashboard">
            {/* Sidebar */}
            <aside className="sidebar">
                <h2 className="sidebar-brand">Admin Panel</h2>
                <nav className="sidebar-nav">
                    <NavLink to="/admin/dashboard/products">Products</NavLink>
                    <NavLink to="/admin/dashboard/orders">Orders</NavLink>
                    <NavLink to="/admin/dashboard/gallery">Gallery</NavLink>
                    <NavLink to="/admin/dashboard/users">Users</NavLink>
                    <NavLink to="/admin/dashboard/reports">Reports</NavLink>
                </nav>
                <button className="btn-logout" onClick={handleLogout}>Logout</button>
            </aside>

            {/* Main Content */}
            <main className="admin-main">
                <Routes>
                    {/* Index route for the default view */}
                    <Route 
                        index 
                        element={<DefaultDashboardView navigate={navigate} />} 
                    />
                    
                    <Route path="products/*" element={<ProductsPage />} />
                    <Route path="orders/*" element={<OrdersPage />} />
                    <Route path="gallery/*" element={<GalleryPage />} />
                    <Route path="users/*" element={<UsersPage />} />
                    <Route path="reports/*" element={<ReportsPage />} />
                </Routes>
            </main>
        </div>
    );
};

export default AdminDashboard;
