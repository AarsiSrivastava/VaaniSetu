import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <nav className="navbar">
        <h1 className="logo">VaaniSetu</h1>

        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <Link to="/login">Login</Link>
        </div>
      </nav>

      <main className="hero">
        <div className="hero-content">
          <p className="tagline">Your Campus, Your Voice</p>

          <h2>AI-Powered Campus Voice Assistant</h2>

          <p className="description">
            VaaniSetu helps students, teachers, and colleges access
            information, study materials, quizzes, schedules, and more
            through simple voice and text interaction.
          </p>

          <Link to="/login" className="primary-button">
            Get Started
          </Link>
        </div>
      </main>
    </div>
  );
}

export default Home;