export default function LoginPage() {
  return (
    <div className="page">
      <h2>Login</h2>
      
      {/* Login form */}
      <form className="auth-form">
        <label>
          Email:
          <input type="email" placeholder="Enter your email" />
        </label>

        <label>
          Password:
          <input type="password" placeholder="Enter your password" />
        </label>

        <button type="submit">Login</button>
      </form>

      {/* Sign up link */}
      <p style={{ textAlign: "center" }}>
        Don't have an account? <a href="/register">Sign up</a>
      </p>

      {/* Navigation links */}
      <nav>
        <a href="/">Home</a> | <a href="/about">About</a>
      </nav>
    </div>
  );
}
