import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <nav className="navbar">
        <Link to="/" className="logo">
          VaaniSetu
        </Link>

        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <Link to="/login" className="nav-login">
            Login
          </Link>
        </div>
      </nav>

      <main>
        <section className="hero">
          <div className="hero-content">
            <p className="tagline">YOUR CAMPUS, YOUR VOICE</p>

            <h1>
              Your Intelligent
              <span> Campus Companion</span>
            </h1>

            <p className="description">
              VaaniSetu is an AI-powered campus assistant that helps students
              access study materials, quizzes, schedules, assignments, and
              campus information through simple voice and text interaction.
            </p>

            <div className="hero-buttons">
              <Link to="/login" className="primary-button">
                Get Started
              </Link>

              <a href="#features" className="secondary-button">
                Explore Features
              </a>
            </div>

            <div className="hero-stats">
              <div>
                <strong>AI</strong>
                <span>Powered</span>
              </div>

              <div>
                <strong>24/7</strong>
                <span>Accessible</span>
              </div>

              <div>
                <strong>Voice</strong>
                <span>Enabled</span>
              </div>
            </div>
          </div>

          <div className="hero-image">
            <div className="image-glow"></div>
            <img src="/src/assets/hero.png" alt="VaaniSetu AI Assistant" />
          </div>
        </section>

        <section id="features" className="features-section">
          <p className="section-label">WHAT VAANISETU OFFERS</p>

          <h2>Everything you need for a smarter campus experience.</h2>

          <div className="feature-grid">
            <div className="feature-card">
              <div className="feature-icon">🎙️</div>
              <h3>Voice Assistant</h3>
              <p>
                Interact naturally with VaaniSetu using voice or text to get
                quick campus and study-related information.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">📚</div>
              <h3>Study Support</h3>
              <p>
                Access notes, study materials, and AI-generated quizzes to make
                learning easier and more interactive.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">📅</div>
              <h3>Campus Management</h3>
              <p>
                Keep track of timetables, attendance, assignments, and your
                daily academic activities.
              </p>
            </div>
          </div>
        </section>

        <section id="about" className="about-section">
          <div>
            <p className="section-label">ABOUT VAANISETU</p>

            <h2>Connecting students with their campus.</h2>

            <p>
              VaaniSetu brings essential academic and campus services together
              in one intelligent platform. Its goal is to reduce the effort
              required to find information and help students stay organized.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Home;