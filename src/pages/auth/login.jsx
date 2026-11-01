import React, { useState } from "react";
import "./login.css";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

import {
  FaGoogle,
  FaMicrosoft,
  FaApple,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await login(email, password);
      setLoading(false);

      if (res && res.success && res.user) {
        const role = res.user.role;
        if (role === "faculty") {
          navigate("/faculty");
        } else if (role === "admin") {
          navigate("/admin");
        } else {
          navigate("/dashboard");
        }
      } else {
        setError(res?.message || "Invalid credentials. Please enter a valid email & password.");
      }
    } catch (err) {
      setLoading(false);
      setError("An unexpected error occurred during login. Please try again.");
    }
  };

  const setQuickDemo = (demoEmail) => {
    setEmail(demoEmail);
    setPassword("password123");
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
      </div>

      {/* Right Section */}
      <div className="login-right">
        <div className="login-card">

          <h2>Welcome Back 👋</h2>
          <p>Login to continue to your Smart Student Hub</p>

          {error && (
            <div style={{
              backgroundColor: '#fee2e2',
              color: '#dc2626',
              padding: '10px 14px',
              borderRadius: '8px',
              fontSize: '14px',
              marginBottom: '16px',
              border: '1px solid #fca5a5'
            }}>
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleLogin}>
            {/* Email */}
            <div className="input-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="e.g. faculty@demo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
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

            {/* Quick Demo Shortcuts */}
            <div style={{
              display: 'flex',
              gap: '6px',
              marginBottom: '16px',
              flexWrap: 'wrap'
            }}>
              <span style={{ fontSize: '12px', color: '#64748b', alignSelf: 'center', fontWeight: '500' }}>Quick Fill:</span>
              <button
                type="button"
                onClick={() => setQuickDemo('faculty@demo.com')}
                style={{
                  padding: '4px 10px',
                  borderRadius: '6px',
                  border: '1px solid #cbd5e1',
                  background: '#f8fafc',
                  fontSize: '12px',
                  cursor: 'pointer',
                  color: '#2563eb'
                }}
              >
                👨‍🏫 Faculty
              </button>
              <button
                type="button"
                onClick={() => setQuickDemo('student@demo.com')}
                style={{
                  padding: '4px 10px',
                  borderRadius: '6px',
                  border: '1px solid #cbd5e1',
                  background: '#f8fafc',
                  fontSize: '12px',
                  cursor: 'pointer',
                  color: '#2563eb'
                }}
              >
                🎓 Student
              </button>
              <button
                type="button"
                onClick={() => setQuickDemo('admin@demo.com')}
                style={{
                  padding: '4px 10px',
                  borderRadius: '6px',
                  border: '1px solid #cbd5e1',
                  background: '#f8fafc',
                  fontSize: '12px',
                  cursor: 'pointer',
                  color: '#2563eb'
                }}
              >
                🛡️ Admin
              </button>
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
              disabled={loading}
            >
              {loading ? "Signing In..." : "Sign In"}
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