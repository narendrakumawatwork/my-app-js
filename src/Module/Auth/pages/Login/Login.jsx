import { useState } from "react";
import { Link } from "react-router-dom";
import "../../Auth.css";
import { getUser } from "../../../../data/Service";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const allRegiterdUsers = getUser();

    const user = allRegiterdUsers.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      console.log("Login successful");
      localStorage.setItem("currentUser", JSON.stringify(user));
      window.location.href = "/admin/dashboard";
    } else {
      alert("Invalid credentials or no user found");
    }
  };

  return (
    <div className="auth-split-wrapper">
      <div className="auth-form-side">
        <div className="auth-card-modern">
          <div className="auth-header-modern">
            <h1 className="auth-title-modern">Welcome Back</h1>
            <p className="auth-subtitle-modern">
              Enter your credentials to access your account.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="modern-input-group">
              <input
                type="email"
                id="email"
                className="modern-input"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="modern-input-group">
              <input
                type="password"
                id="password"
                className="modern-input"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="modern-btn">
              Sign In
            </button>
          </form>

          <p className="auth-footer-modern">
            New to Lumina?
            <Link to="/register" className="auth-link-modern">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
