import React, { useState } from "react";
import "./login.css";
import { Link, useNavigate } from "react-router-dom";

import {
  FaGoogle,
  FaMicrosoft,
  FaApple,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

import heroImage from "../../assets/Hero.png";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // TODO: Add authentication here later

    navigate("/dashboard");
  };

  return (
    <div className="login-page">
      {/* Left Section */}

      <div className="login-left">
        <div className="logo">
          <h2>🎓 Smart Student Hub</h2>
        </div>

        <div className="hero-content">
          <h1>
            Empowering Students.
            <br />
            Simplifying Success.
          </h1>

          <p>
            Track achievements, certificates, internships,
            academic progress and build your professional
            portfolio in one place.
          </p>

          <div className="stats">
            <div className="stat-card">
              <h3>25+</h3>
              <span>Certificates</span>
            </div>

            <div className="stat-card">
              <h3>18+</h3>
              <span>Activities</span>
            </div>

            <div className="stat-card">
              <h3>92%</h3>
              <span>Portfolio Score</span>
            </div>
          </div>
        </div>

        <img
          src={heroImage}
          alt="Student Illustration"
          className="hero-image"
        />
      </div>

      {/* Right Section */}

      <div className="login-right">
        <div className="login-card">

          <h2>Welcome Back 👋</h2>

          <p>Login to continue to your Smart Student Hub</p>

          <form onSubmit={handleLogin}>

            {/* Email */}

            <div className="input-group">

              <label>Email Address</label>

              <input
                type="email"
                placeholder="Enter your email"
                required
              />

            </div>

            {/* Password */}

            <div className="input-group">

              <label>Password</label>

              <div className="password-box">

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  required
                />

                <button
                  type="button"
                  className="eye-btn"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>

              </div>

            </div>

            {/* Options */}

            <div className="options">

              <label className="remember">

                <input type="checkbox" />

                Remember Me

              </label>

              <Link to="/forgot-password">
                Forgot Password?
              </Link>

            </div>

            {/* Login Button */}

            <button
              type="submit"
              className="login-btn"
            >
              Sign In
            </button>

          </form>

          {/* Divider */}

          <div className="divider">
            <span>or continue with</span>
          </div>

          {/* Social Login */}

          <div className="social-login">

            <button type="button">
              <FaGoogle />
            </button>

            <button type="button">
              <FaMicrosoft />
            </button>

            <button type="button">
              <FaApple />
            </button>

          </div>

          {/* Register */}

          <div className="register-link">

            Don't have an account?{" "}

            <Link to="/register">
              Create Account
            </Link>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Login;