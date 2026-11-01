import React from "react";
import { Link } from "react-router-dom";
import "../../styles/resetPassword.css";

function ResetPassword() {
  return (
    <div className="reset-container">

      <div className="reset-card">

        <h1>Reset Password</h1>

        <p>Create your new password.</p>

        <input
          type="password"
          placeholder="New Password"
        />

        <input
          type="password"
          placeholder="Confirm Password"
        />

        <button>
          Reset Password
        </button>

        <Link to="/">
          Back to Login
        </Link>

      </div>

    </div>
  );
}

export default ResetPassword;