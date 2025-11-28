import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext.jsx";

const AdminLoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { adminLogin } = useAuth();

  const handleLogin = async (e) => {
  e.preventDefault();
  setError("");

  const ok = await adminLogin(email, password);

  if (!ok) {
    setError("Invalid admin credentials");
    return;
  }

  navigate("/admin/dashboard");
};


  return (
    <div className="container mt-5">
      <h2 className="text-center">Admin Login</h2>

      <form
        onSubmit={handleLogin}
        className="mt-3"
        style={{ maxWidth: "400px", margin: "auto" }}
      >
        {error && <p className="text-danger text-center">{error}</p>}

        <div className="mb-3">
          <label className="form-label">Admin Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter Admin Email"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter Password"
            required
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Login
        </button>
      </form>
    </div>
  );
};

export default AdminLoginPage;
