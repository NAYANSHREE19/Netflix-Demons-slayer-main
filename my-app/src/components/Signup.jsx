import React, { useState } from "react";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Signup clicked:", { name, email, password });
    // Add your signup logic here
  };

  return (
    <div className="signup-page">
      {/* Background Image */}
      <div className="signup-background"></div>

      {/* Overlay */}
      <div className="signup-overlay"></div>
      {/* 
      {/* Header */}
      {/* <div className="signup-header">
        <h1 className="signup-logo">NETFLIX</h1>
      </div>  */}

      {/* Signup Form */}
      <div className="signup-container">
        <div className="signup-box">
          <h2 className="signup-title">Sign Up</h2>

          <form onSubmit={handleSubmit} className="signup-form">
            <div className="input-group">
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="signup-input"
                required
              />
            </div>

            <div className="input-group">
              <input
                type="email"
                placeholder="Email or phone number"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="signup-input"
                required
              />
            </div>

            <div className="input-group">
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="signup-input"
                required
              />
            </div>

            <button type="submit" className="signup-btn">
              Sign Up
            </button>

            <div className="signup-options">
              <label className="remember-me">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
              <a href="#" className="need-help">
                Need help?
              </a>
            </div>
          </form>

          <div className="signup-footer">
            <p className="signup-text">
              Already have an account?
              <a href="#" className="signup-link">
                {" "}
                Sign in now
              </a>
            </p>

            <p className="signup-info">
              This page is protected by Google reCAPTCHA to ensure you're not a
              bot.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
