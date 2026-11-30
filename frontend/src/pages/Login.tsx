import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem(
  "access_token",
  response.data.access_token
);

const role = response.data.role;

if (role === "admin") {
  navigate("/admin/dashboard");
} else if (role === "student") {
  navigate("/student/dashboard");
} else if (role === "teacher") {
  setError("Teacher dashboard is not available yet.");
  localStorage.removeItem("access_token");
} else {
  setError("Unable to identify your account role. Please try again.");
  localStorage.removeItem("access_token");
}
    } catch (err) {
      console.error(err);
      setError("Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-background-glow"></div>

      <div className="login-container">
        <Link to="/" className="login-logo">
          VaaniSetu
        </Link>

        <div className="login-card">
          <div className="login-header">
            <p className="dashboard-label">STUDENT PORTAL</p>

            <h1>Welcome Back</h1>

            <p>
              Login to continue to your VaaniSetu student dashboard.
            </p>
          </div>

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>

              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>

              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && <p className="login-error">{error}</p>}

            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login to Dashboard"}
            </button>
          </form>

          <div className="login-footer">
            <span>Don't have an account?</span>
            <Link to="/register">Create Account</Link>
          </div>
        </div>

        <Link to="/" className="back-home">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}

export default Login;