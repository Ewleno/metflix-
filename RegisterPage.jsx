export default function RegisterPage() {
  return (
    <div className="page">
      <h2>Register</h2>

      {/* Registration form */}
      <form className="auth-form">
        <label>
          Name:
          <input type="text" placeholder="Enter your name" />
        </label>

        <label>
          Email:
          <input type="email" placeholder="Enter your email" />
        </label>

        <label>
          Password:
          <input type="password" placeholder="Enter your password" />
        </label>

        <button type="submit">Register</button>
      </form>

      {/* Navigation links */}
      <nav>
        <a href="/">Home</a> | <a href="/login">Login</a> | <a href="/about">About</a>
      </nav>
    </div>
  );
}
