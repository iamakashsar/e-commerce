import React from "react";
import { useAuth } from "../contexts/AuthContext.jsx";
import { useNavigate } from "react-router-dom";

const ProfilePage = () => {
  const { userEmail, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      {/* ✅ Hero Section */}
      <section
        className="hero-page-title d-flex align-items-center justify-content-center text-center"
        style={{
          minHeight: "180px",
          backgroundColor: "#d1e7dd",
          borderBottom: "3px solid #198754",
        }}
      >
        <div>
          <h1 className="fw-bold text-success">User Profile</h1>
          <p className="text-muted mt-2">
            Welcome to your personal dashboard.
          </p>
        </div>
      </section>

      {/* ✅ Profile Card Section */}
      <section className="py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-8 col-lg-6">
              <div className="card shadow-lg border-0 p-5 text-center">
                <i className="bi bi-person-circle display-1 text-primary mb-3"></i>

                <h3 className="fw-bold mb-2">Welcome!</h3>
                <p className="text-muted mb-4">
                  You are logged in as{" "}
                  <span className="fw-semibold text-primary">{userEmail}</span>
                </p>

                <p className="badge bg-success fs-6 mb-3">
                  {isAdmin ? "Administrator" : "Standard User"}
                </p>

                <hr className="my-4" />

                <p className="text-secondary mb-4">
                  This area is secure and accessible only to authenticated users.
                </p>

                <button
                  className="btn btn-danger btn-lg w-50 mx-auto fw-bold"
                  onClick={handleLogout}
                >
                  Log Out
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ProfilePage;
