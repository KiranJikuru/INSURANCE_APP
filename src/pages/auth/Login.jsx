import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../config/supabaseClient";
import "./Login.css";

export default function Login() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("customer");
  const [loading, setLoading] = useState(false);
  const [advisors, setAdvisors] = useState([]);
  const [selectedAdvisorId, setSelectedAdvisorId] = useState(null);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    if (role === "customer" && isSignUp) {
      const fetchAdvisors = async () => {
        const { data } = await supabase
          .from("advisors")
          .select("id, name")
          .eq("status", "approved");
        if (data) setAdvisors(data);
      };
      fetchAdvisors();
    }
  }, [role, isSignUp]);

  const getTableName = (role) => {
    switch (role) {
      case "customer": return "customers";
      case "manager": return "manager";
      case "advisor": return "advisors";
      case "agency": return "agencies";
      default: return null;
    }
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError("");

    if (!name || !email || !password || !confirmPassword) {
      setError("Please fill in all fields");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (role === "customer" && !selectedAdvisorId) {
      setError("Please select an advisor");
      return;
    }

    if (role === "manager") {
      setError("Manager registration not available");
      return;
    }

    setLoading(true);

    try {
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: email.trim(),
        password: password.trim(),
      });
      
      if (authError?.message?.includes("rate limit")) {
        throw new Error("Too many sign-ups. Please try again in a few minutes.");
      }
      if (authError) throw authError;

      const tableName = getTableName(role);
      const { error: dbError } = await supabase.from(tableName).insert([
        {
          user_id: authData.user.id,
          name,
          email: authData.user.email,
          status: "pending",
          created_at: new Date(),
        },
      ]);
      if (dbError) throw dbError;

      setError("");
      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
      alert("Sign up successful! Pending approval.");
      setIsSignUp(false);
    } catch (err) {
      console.error(err);
      if (err.message?.includes("rate limit")) {
        setError("⏳ Email rate limit exceeded. Try different email or wait a few minutes.");
      } else if (err.message?.includes("already registered")) {
        setError("Email already registered. Please login.");
      } else {
        setError(err.message || "Signup failed");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }

    setLoading(true);

    try {
      if (role === "manager") {
        const { data, error } = await supabase
          .from("manager")
          .select("*")
          .eq("email", email)
          .eq("password", password)
          .single();

        if (error || !data) throw new Error("Invalid manager credentials");
        navigate("/manager/dashboard");
        return;
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password: password.trim(),
      });
      if (error) throw error;

      const tableName = getTableName(role);
      const { data: userData, error: statusError } = await supabase
        .from(tableName)
        .select("status")
        .eq("user_id", data.user.id)
        .single();

      if (statusError || !userData) throw new Error("Account not found");
      if (userData.status !== "approved") throw new Error("Account pending approval");

      navigate(`/${role}/dashboard`);
    } catch (err) {
      console.error(err);
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-shell">
        {/* Left Side - Visual */}
        <div className="auth-visual">
          <div className="auth-brand">
            <div className="auth-badge">🔐</div>
            <div>InsureFlow</div>
          </div>
          <h2 className="auth-heading">
            {isSignUp ? "Join thousands of happy customers" : "Welcome back"}
          </h2>
          <p className="auth-sub">
            {isSignUp
              ? "Get instant insurance coverage with transparent pricing and 24/7 support."
              : "Log in to your account to manage your policies and claims."}
          </p>
          <div className="auth-illustration">
            <img
              className="auth-visual-img"
              src={
                isSignUp
                  ? "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=80"
                  : "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=600&q=80"
              }
              alt="Auth"
            />
          </div>
          <div className="auth-feature">
            <div className="auth-feature-icon">✓</div>
            <div>
              <div className="auth-feature-title">Fast & Secure</div>
              <div className="auth-feature-desc">Bank-level encryption</div>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="auth-form-container">
          <div className="auth-form-head">
            <div className="auth-tab-group">
              <button
                className={`auth-tab ${!isSignUp ? "active" : ""}`}
                onClick={() => setIsSignUp(false)}
              >
                Login
              </button>
              <button
                className={`auth-tab ${isSignUp ? "active" : ""}`}
                onClick={() => setIsSignUp(true)}
              >
                Sign Up
              </button>
            </div>
          </div>

          <form onSubmit={isSignUp ? handleSignUp : handleLogin} className="auth-form">
            {/* Role selector */}
            <div className="auth-field">
              <label className="auth-label">Account Type</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="auth-select"
              >
                <option value="customer">Customer</option>
                <option value="advisor">Advisor</option>
                <option value="agency">Agency</option>
                <option value="manager">Manager</option>
              </select>
            </div>

            {/* Name field (signup only) */}
            {isSignUp && role !== "manager" && (
              <div className="auth-field">
                <label className="auth-label">Full Name</label>
                <input
                  type="text"
                  className="auth-input"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            )}

            {/* Email field */}
            <div className="auth-field">
              <label className="auth-label">Email Address</label>
              <input
                type="email"
                className="auth-input"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* Password field */}
            <div className="auth-field">
              <label className="auth-label">Password</label>
              <input
                type="password"
                className="auth-input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {/* Confirm Password (signup only) */}
            {isSignUp && (
              <div className="auth-field">
                <label className="auth-label">Confirm Password</label>
                <input
                  type="password"
                  className="auth-input"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>
            )}

            {/* Advisor selector (signup + customer) */}
            {isSignUp && role === "customer" && (
              <div className="auth-field">
                <label className="auth-label">Select Advisor</label>
                <select
                  value={selectedAdvisorId || ""}
                  onChange={(e) => setSelectedAdvisorId(Number(e.target.value) || null)}
                  className="auth-select"
                  required
                >
                  <option value="">Choose an advisor...</option>
                  {advisors.map((adv) => (
                    <option key={adv.id} value={adv.id}>
                      {adv.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Error message */}
            {error && <div className="auth-error">{error}</div>}

            {/* Submit button */}
            <button
              type="submit"
              className="auth-btn auth-btn-primary"
              disabled={loading}
            >
              {loading
                ? isSignUp
                  ? "Creating account..."
                  : "Logging in..."
                : isSignUp
                  ? "Create Account"
                  : "Login Now"}
            </button>
          </form>

          {/* Footer text */}
          <div className="auth-footer">
            {isSignUp ? (
              <p>
                Already have an account?{" "}
                <button
                  type="button"
                  className="auth-link"
                  onClick={() => setIsSignUp(false)}
                >
                  Login here
                </button>
              </p>
            ) : (
              <p>
                Don't have an account?{" "}
                <button
                  type="button"
                  className="auth-link"
                  onClick={() => setIsSignUp(true)}
                >
                  Sign up here
                </button>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}