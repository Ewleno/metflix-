export default function AboutPage() {
  return (
    <div className="page about-page">
      <h2>About This Project</h2>

      <p>
        This is a simple React application built as part of the Web Applications Programming and Engineering course.
      </p>
      <p>
        Features include:
      </p>
      <ul>
        <li>Component-based structure using React functional components and hooks.</li>
        <li>Client-side routing with React Router.</li>
        <li>Dynamic movie data display with search and sort functionality.</li>
        <li>Responsive design for desktop and mobile screens.</li>
        <li>Simple placeholder Login and Registration pages.</li>
      </ul>

      <p>
        This project demonstrates teamwork, React knowledge, and modern front-end development practices.
      </p>

      {/* Navigation links */}
      <nav>
        <a href="/">Home</a>
        <a href="/login">Login</a>
        <a href="/register">Register</a>
      </nav>
    </div>
  );
}
