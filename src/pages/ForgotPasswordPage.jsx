import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';
import { Link } from 'react-router-dom';

const ForgotPasswordPage = () => {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const { resetPassword } = useAuth(); // Get the resetPassword function

    const handleSubmit = (e) => {
        e.preventDefault();
        setMessage(''); // Clear previous messages
        setError('');   // Clear previous errors

        if (!email) {
            setError('Please enter your email address.');
            return;
        }

        // Call the resetPassword function from AuthContext
        if (resetPassword(email)) {
            // Success message displayed whether email exists or not, 
            // to prevent exposing registered emails (a security best practice)
            setMessage('If an account exists, a password reset link has been sent to your email.');
            setEmail(''); // Clear the email field
        } else {
            // In the dummy context, we'll give a simple success message anyway for security.
            setMessage('If an account exists, a password reset link has been sent to your email.');
            setEmail('');
        }
    };

    return (
        <>
            {/* Page Title Section */}
            <section className="hero-page-title d-flex align-items-center" style={{ minHeight: '150px', backgroundColor: '#f8f9fa' }}>
                <div className="container text-center">
                    <h1 className="fw-bold">Password Recovery</h1>
                </div>
            </section>

            {/* Form Section */}
            <section className="py-5">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-md-5">
                            <div className="card shadow-lg p-4">
                                <h4 className="card-title text-center mb-4">Reset Your Password</h4>
                                
                                {message && (
                                    <div className="alert alert-success" role="alert">{message}</div>
                                )}
                                {error && (
                                    <div className="alert alert-danger" role="alert">{error}</div>
                                )}

                                <form onSubmit={handleSubmit}>
                                    <div className="mb-3">
                                        <label htmlFor="resetEmail" className="form-label">Email Address</label>
                                        <input
                                            type="email"
                                            className="form-control"
                                            id="resetEmail"
                                            placeholder="Enter your registered email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <button type="submit" className="btn btn-warning w-100 mt-3 fw-bold">
                                        Send Reset Link
                                    </button>
                                </form>
                                
                                <p className="text-center mt-4 mb-0 small">
                                    Remembered your password? <Link to="/login" className="text-decoration-none fw-bold">Login here</Link>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default ForgotPasswordPage;