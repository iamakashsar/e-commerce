import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const TwoFactorPage = () => {
  const { tempUser, finalizeLogin } = useAuth();
  const navigate = useNavigate();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [generatedCode, setGeneratedCode] = useState("");

  // ✅ Generate a mock 2FA code when page loads
  useEffect(() => {
    if (!tempUser) {
      // If there's no tempUser (user didn’t come from login), redirect back
      navigate("/login");
      return;
    }

    const mockCode = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedCode(mockCode);

    // In real app, this code would be emailed or SMSed
    console.log("🔐 Your 2FA code:", mockCode);
  }, [tempUser, navigate]);

  // ✅ Handle verification
  const handleVerify = (e) => {
    e.preventDefault();

    if (code === generatedCode) {
      finalizeLogin(); // complete login
      navigate("/"); // go to homepage or dashboard
    } else {
      setError("Invalid code. Please try again.");
    }
  };

  // ✅ If still loading or no user
  if (!tempUser) {
    return (
      <div className="container text-center mt-5">
        <h4>Redirecting...</h4>
      </div>
    );
  }

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
      <div className="card shadow p-4" style={{ maxWidth: "400px", width: "100%" }}>
        <h4 className="text-center mb-3">Two-Factor Verification</h4>
        <p className="text-center text-muted small mb-4">
          A verification code has been sent to your registered email:
          <br />
          <strong>{tempUser.email}</strong>
        </p>

        <form onSubmit={handleVerify}>
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="form-control text-center mb-3"
            placeholder="Enter 6-digit code"
            maxLength={6}
            required
          />

          {error && <p className="text-danger text-center small">{error}</p>}

          <button type="submit" className="btn btn-primary w-100">
            Verify
          </button>
        </form>

        <div className="text-center mt-3">
          <button
            type="button"
            className="btn btn-link text-secondary small"
            onClick={() => navigate("/login")}
          >
            Back to Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default TwoFactorPage;
