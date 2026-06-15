import { useState } from "react";
import { Eye, EyeOff, GraduationCap, KeyRound } from "lucide-react";

export default function Login({
  screen,
  setScreen,
  onLoginSuccess,
  message,
  setMessage,
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  function handleLogin(event) {
    event.preventDefault();
    if (email === "admin@student.test" && password === "password123") {
      onLoginSuccess();
      setMessage("");
      return;
    }
    setMessage("Incorrect email or password. Please try again.");
  }

  function handleForgot(event) {
    event.preventDefault();
    setMessage(
      `Password reset instructions sent to ${email || "your email address"}.`,
    );
  }

  function handleCreate(event) {
    event.preventDefault();
    if (newPassword.length < 6) {
      setMessage("Password should be at least 6 characters.");
      return;
    }
    setMessage("New password created. You can now log in.");
    setScreen("login");
  }

  return (
    <main className="auth-shell">
      <section className="auth-panel" aria-label="Student management sign in">
        <div className="brand-lockup">
          <span className="brand-icon">
            <GraduationCap size={30} />
          </span>
          <div>
            <p>Student Management System</p>
            <h1>
              {screen === "login"
                ? "Staff Login"
                : screen === "forgot"
                  ? "Forgot Password"
                  : "Create Password"}
            </h1>
          </div>
        </div>

        {screen === "login" && (
          <form onSubmit={handleLogin} className="auth-form">
            <label>
              Email
              <input
                data-cy="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="admin@student.test"
              />
            </label>
            <label>
              Password
              <span className="password-field">
                <input
                  data-cy="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="password123"
                />
                <button
                  data-cy="toggle-password"
                  className="password-toggle"
                  type="button"
                  title={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((current) => !current)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </span>
            </label>
            <button
              data-cy="login-submit"
              className="primary-button"
              type="submit"
            >
              Login
            </button>
            <div className="auth-links">
              <button
                data-cy="forgot-link"
                type="button"
                onClick={() => setScreen("forgot")}
              >
                Forgot password?
              </button>
              <button
                data-cy="create-link"
                type="button"
                onClick={() => setScreen("create")}
              >
                Create password
              </button>
            </div>
          </form>
        )}

        {screen === "forgot" && (
          <form onSubmit={handleForgot} className="auth-form">
            <label>
              Email
              <input
                data-cy="forgot-email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="your@email.com"
              />
            </label>
            <button
              data-cy="send-reset"
              className="primary-button"
              type="submit"
            >
              Send Reset Link
            </button>
            <button
              className="ghost-button"
              type="button"
              onClick={() => setScreen("login")}
            >
              Back to login
            </button>
          </form>
        )}

        {screen === "create" && (
          <form onSubmit={handleCreate} className="auth-form">
            <label>
              New Password
              <span className="password-field">
                <input
                  data-cy="new-password"
                  type={showNewPassword ? "text" : "password"}
                  value={newPassword}
                  onChange={(event) => setNewPassword(event.target.value)}
                  placeholder="Minimum 6 characters"
                />
                <button
                  data-cy="toggle-new-password"
                  className="password-toggle"
                  type="button"
                  title={showNewPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowNewPassword((current) => !current)}
                >
                  {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </span>
            </label>
            <button
              data-cy="create-password"
              className="primary-button"
              type="submit"
            >
              <KeyRound size={18} /> Create Password
            </button>
            <button
              className="ghost-button"
              type="button"
              onClick={() => setScreen("login")}
            >
              Back to login
            </button>
          </form>
        )}

        {message && (
          <p data-cy="auth-message" className="message">
            {message}
          </p>
        )}
      </section>
    </main>
  );
}
