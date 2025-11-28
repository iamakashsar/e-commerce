import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.jsx'; 

const ProtectedRoute = ({ children, adminRequired = false }) => {
    // 💡 UPDATE: Now getting both isLoggedIn and isAdmin directly from context
    const { isLoggedIn, isAdmin } = useAuth();
    
    // --- Admin Route Protection ---
    if (adminRequired) {
        if (!isAdmin) {
            // If isAdmin is false, redirect to admin login page
            return <Navigate to="/admin/login" replace />; 
        }
    } 
    
    // --- Standard User Route Protection ---
    else {
        // Protect user routes
        if (!isLoggedIn) {
            // If isLoggedIn is false, redirect to standard user login page
            return <Navigate to="/login" replace />;
        }
    }

    // If all checks pass, render the protected page content
    return children;
};

export default ProtectedRoute;