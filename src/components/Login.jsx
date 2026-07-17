import { useState } from "react";
import ThemeToggle from "../themes/classic/ThemeToggle";
import "./Login.css";

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const success = await onLogin(username, password);
    setLoading(false);

    if (!success) {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="login-card">
      <div className="login-header">
        <div>
          <h1>Calculator</h1>
          <p className="login-subtitle">Sign in to continue</p>
        </div>
        <ThemeToggle />
      </div>
      <form onSubmit={handleSubmit}>
        <label>
          Username
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
            required
          />
        </label>
        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />
        </label>
        {error && <p className="login-error">{error}</p>}
        <button type="submit" className="login-submit" disabled={loading}>
          {loading ? "Signing in…" : "Sign in"}
        </button>
      </form>
      <p className="login-hint">Try nick / 1234</p>
    </div>
  );
};

export default Login;
