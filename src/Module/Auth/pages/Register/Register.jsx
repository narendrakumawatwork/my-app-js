import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../Auth.css";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const existingUsers = JSON.parse(localStorage.getItem("users") || "[]");

    const userExists = existingUsers.some((user) => user.email === email);
    if (userExists) {
      alert("User with this email already exists!");
      return;
    }

    const userData = { name, email, password };
    existingUsers.push(userData);
    localStorage.setItem("users", JSON.stringify(existingUsers));

    console.log("Registered:", userData);
    navigate("/login");
  };

  return (
    <div className="auth-split-wrapper">
      <div className="auth-form-side">
        <div className="auth-card-modern">
          <div className="auth-header-modern">
            <h1 className="auth-title-modern">Create Account</h1>
            <p className="auth-subtitle-modern">
              Fill in your details to get started.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="modern-input-group">
              <input
                type="text"
                id="name"
                className="modern-input"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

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
              Sign Up
            </button>
          </form>

          <p className="auth-footer-modern">
            Already have an account?
            <Link to="/login" className="auth-link-modern">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
