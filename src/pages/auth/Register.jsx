import React, { useState } from "react";
import "../../styles/register.css";
import { Link, useNavigate } from "react-router-dom";

import {
  FaUser,
  FaEnvelope,
  FaIdCard,
  FaGraduationCap,
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

import heroImage from "../../assets/Hero.png";

function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();

    alert("Registration Successful!");

    navigate("/");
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

        <img
          src={heroImage}
          alt="Student"
          className="hero-image"
        />

      </div>

      {/* RIGHT SECTION */}

      <div className="register-right">

        <div className="register-card">

          <h2>Create Account</h2>

          <p>
            Fill in your information to get started.
          </p>

          <form onSubmit={handleRegister}>

            {/* Full Name */}

            <div className="input-group">

              <label>Full Name</label>

              <div className="input-box">

                <FaUser />

                <input
                  type="text"
                  placeholder="Enter Full Name"
                  required
                />

              </div>

            </div>

            {/* Enrollment */}

            <div className="input-group">

              <label>Enrollment Number</label>

              <div className="input-box">

                <FaIdCard />

                <input
                  type="text"
                  placeholder="Enrollment Number"
                  required
                />

              </div>

            </div>

            {/* Email */}

            <div className="input-group">

              <label>Email</label>

              <div className="input-box">

                <FaEnvelope />

                <input
                  type="email"
                  placeholder="Enter Email"
                  required
                />

              </div>

            </div>

            {/* Department */}

            <div className="input-group">

              <label>Department</label>

              <div className="input-box">

                <FaGraduationCap />

                <select required>

                  <option value="">
                    Select Department
                  </option>

                  <option>
                    Computer Engineering
                  </option>

                  <option>
                    Information Technology
                  </option>

                  <option>
                    Mechanical Engineering
                  </option>

                  <option>
                    Civil Engineering
                  </option>

                  <option>
                    Electrical Engineering
                  </option>

                </select>

              </div>

            </div>

            {/* Semester */}

            <div className="input-group">

              <label>Semester</label>

              <div className="input-box">

                <FaGraduationCap />

                <select required>

                  <option value="">
                    Select Semester
                  </option>

                  <option>1</option>
                  <option>2</option>
                  <option>3</option>
                  <option>4</option>
                  <option>5</option>
                  <option>6</option>
                  <option>7</option>
                  <option>8</option>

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
                  required
                />

                <button
                  type="button"
                  className="eye-btn"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  {showPassword ? (
                    <FaEyeSlash />
                  ) : (
                    <FaEye />
                  )}
                </button>

              </div>

            </div>

            {/* Confirm Password */}

            <div className="input-group">

              <label>Confirm Password</label>

              <div className="password-box">

                <input
                  type={
                    showConfirmPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Confirm Password"
                  required
                />

                <button
                  type="button"
                  className="eye-btn"
                  onClick={() =>
                    setShowConfirmPassword(
                      !showConfirmPassword
                    )
                  }
                >
                  {showConfirmPassword ? (
                    <FaEyeSlash />
                  ) : (
                    <FaEye />
                  )}
                </button>

              </div>

            </div>

            <button
              type="submit"
              className="register-btn"
            >
              Create Account
            </button>

          </form>

          <div className="login-link">

            Already have an account?

            <Link to="/">
              Sign In
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Register;