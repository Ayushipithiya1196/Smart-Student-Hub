import React, { useState } from "react";
import "../../styles/register.css";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

import {
  FaUser,
  FaEnvelope,
  FaIdCard,
  FaGraduationCap,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [fullName, setFullName] = useState("");
  const [enrollment, setEnrollment] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [semester, setSemester] = useState("1");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    const res = register({
      name: fullName.trim(),
      fullName: fullName.trim(),
      email: email.trim(),
      studentId: enrollment.trim(),
      enrollmentNumber: enrollment.trim(),
      department: department || "Computer Science & Engineering",
      semester: `Semester ${semester}`,
      role: "student"
    });

    if (res && res.success) {
      alert("Registration Successful! Welcome to Smart Student Hub.");
      navigate("/dashboard");
    } else {
      setError("Failed to register. Please check your details.");
    }
  };

  return (
    <div className="register-page">
      {/* LEFT SECTION */}
      <div className="register-left">
        <div className="logo">
          <h2>🎓 Smart Student Hub</h2>
        </div>

        <div className="hero-content">
          <h1>
            Start Your
            <br />
            Academic Journey
          </h1>

          <p>
            Join Smart Student Hub to manage your certificates,
            activities, internships and build your professional portfolio.
          </p>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="register-right">
        <div className="register-card">
          <h2>Create Account</h2>
          <p>Fill in your information to get started.</p>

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

          <form onSubmit={handleRegister}>
            {/* Full Name */}
            <div className="input-group">
              <label>Full Name</label>
              <div className="input-box">
                <FaUser />
                <input
                  type="text"
                  placeholder="Enter Full Name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Enrollment */}
            <div className="input-group">
              <label>Enrollment / Student ID</label>
              <div className="input-box">
                <FaIdCard />
                <input
                  type="text"
                  placeholder="e.g. CS2022045"
                  value={enrollment}
                  onChange={(e) => setEnrollment(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div className="input-group">
              <label>Email Address</label>
              <div className="input-box">
                <FaEnvelope />
                <input
                  type="email"
                  placeholder="Enter Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Department */}
            <div className="input-group">
              <label>Department</label>
              <div className="input-box">
                <FaGraduationCap />
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  required
                >
                  <option value="">Select Department</option>
                  <option value="Computer Science & Engineering">Computer Science & Engineering</option>
                  <option value="Information Technology">Information Technology</option>
                  <option value="AI & Data Science">AI & Data Science</option>
                  <option value="Mechanical Engineering">Mechanical Engineering</option>
                  <option value="Civil Engineering">Civil Engineering</option>
                  <option value="Electrical Engineering">Electrical Engineering</option>
                </select>
              </div>
            </div>

            {/* Semester */}
            <div className="input-group">
              <label>Semester</label>
              <div className="input-box">
                <FaGraduationCap />
                <select
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                  required
                >
                  <option value="1">Semester 1</option>
                  <option value="2">Semester 2</option>
                  <option value="3">Semester 3</option>
                  <option value="4">Semester 4</option>
                  <option value="5">Semester 5</option>
                  <option value="6">Semester 6</option>
                  <option value="7">Semester 7</option>
                  <option value="8">Semester 8</option>
                </select>
              </div>
            </div>

            {/* Password */}
            <div className="input-group">
              <label>Password</label>
              <div className="password-box">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create Password"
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

            {/* Confirm Password */}
            <div className="input-group">
              <label>Confirm Password</label>
              <div className="password-box">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="eye-btn"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            <button type="submit" className="register-btn">
              Create Account
            </button>
          </form>

          <div className="login-link">
            Already have an account?{" "}
            <Link to="/">Sign In</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;