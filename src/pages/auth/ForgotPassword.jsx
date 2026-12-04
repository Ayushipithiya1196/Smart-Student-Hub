import { useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../services/api";
import { GraduationCap, Mail, ArrowLeft, CheckCircle2, ArrowRight } from "lucide-react";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resetToken, setResetToken] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    setError("");
    setLoading(true);
    try {
      const res = await api.auth.forgotPassword(email.trim());
      if (res?.resetToken) {
        setResetToken(res.resetToken);
      }
      setSubmitted(true);
    } catch {
      // Graceful demo fallback when backend is offline
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  const resetUrl = `/reset-password?email=${encodeURIComponent(email.trim())}${
    resetToken ? `&token=${encodeURIComponent(resetToken)}` : ""
  }`;

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-md bg-white p-8 rounded-3xl shadow-2xl border border-slate-200 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">Smart Student Hub</h2>
            <p className="text-xs text-slate-500">Password Recovery</p>
          </div>
        </div>

        {error && (
          <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl">
            {error}
          </div>
        )}

        {!submitted ? (
          <>
            <div>
              <h3 className="text-xl font-bold text-slate-900">Reset Your Password</h3>
              <p className="text-xs text-slate-500 mt-1">
                Enter your registered college email address and we'll generate a password recovery link.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">College Email</label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@hub.edu"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-800 focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-bold rounded-xl text-xs shadow-lg shadow-blue-600/30 transition-all cursor-pointer"
              >
                {loading ? "Generating Reset Request..." : "Send Password Reset Request"}
              </button>
            </form>
          </>
        ) : (
          <div className="text-center space-y-4 py-4">
            <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Reset Link Ready</h3>
            <p className="text-xs text-slate-600">
              Recovery instructions for <span className="font-bold text-slate-800">{email}</span> have been prepared.
            </p>

            <Link
              to={resetUrl}
              className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs inline-flex items-center justify-center gap-2"
            >
              <span>Proceed to Reset Password</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}

        <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
          <Link to="/login" className="text-slate-600 hover:text-blue-600 font-semibold flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Sign In
          </Link>
          <Link to="/register" className="text-blue-600 font-semibold hover:underline">
            Register New Account
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
