
import { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(e) {
    e.preventDefault();
    alert("Login demo submitted successfully!");
  }

  return (
    <section className="login-page">
      <div className="login-decoration">
        <span>✨</span>
        <h1>Your Future Starts With One Step.</h1>
        <p>Keep learning. Keep growing. Keep achieving.</p>
      </div>

      <form className="login-form" onSubmit={handleLogin}>
        <span className="tag">WELCOME BACK</span>
        <h1>Student Login</h1>
        <p>Enter your details to continue learning.</p>

        <label>Email Address</label>
        <input
          type="email"
          placeholder="student@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" className="primary-btn">
          Login →
        </button>

        <p className="login-note">
          New to EduNova? <Link to="/courses">Explore courses</Link>
        </p>
      </form>
    </section>
  );
}

export default Login;
