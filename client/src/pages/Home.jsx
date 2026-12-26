
import { Link } from "react-router-dom";

function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">YOUR PERSONAL BOOK RENTAL SPACE</p>

          <h1>
            Read more.
            <br />
            <span>Spend less.</span>
          </h1>

          <p className="hero-description">
            Your favourite stories are closer than ever.
            Discover books, rent them at affordable prices
            and return them when you're done.
          </p>

          <div className="hero-buttons">
            <Link to="/books" className="primary-btn">
              Explore Books →
            </Link>

            <a href="#how-it-works" className="secondary-btn">
              How It Works
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <strong>1000+</strong>
              <span>Books to explore</span>
            </div>

            <div>
              <strong>Affordable</strong>
              <span>Rental prices</span>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=900"
            alt="Books in a beautiful library"
          />

          <div className="image-note">
            <span>READ • RENT • REPEAT</span>
            <p>A new story awaits you.</p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section how-section" id="how-it-works">
        <div className="section-heading">
          <div>
            <p className="eyebrow">SIMPLE AND CONVENIENT</p>
            <h2>How Readora Works</h2>
          </div>
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <span>01</span>
            <h3>Discover</h3>
            <p>Find books that match your interests.</p>
          </div>

          <div className="step-card">
            <span>02</span>
            <h3>Rent</h3>
            <p>Choose your rental duration and rent a book.</p>
          </div>

          <div className="step-card">
            <span>03</span>
            <h3>Enjoy Reading</h3>
            <p>Enjoy your favourite book without buying it.</p>
          </div>

          <div className="step-card">
            <span>04</span>
            <h3>Return</h3>
            <p>Return the book when your rental period ends.</p>
          </div>
        </div>
      </section>

      {/* AI Recommendations */}
      <section className="recommendation-section" id="recommendations">
        <div>
          <p className="eyebrow">POWERED BY AI</p>

          <h2>Books picked just for you.</h2>

          <p>
            Discover personalized book recommendations
            based on your interests and reading history.
          </p>
        </div>

        <Link to="/register" className="primary-btn">
          Discover Your Books →
        </Link>
      </section>

      {/* Final CTA */}
      <section className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">YOUR NEXT STORY STARTS HERE</p>
            <h2>Ready to find your next favourite book?</h2>
            <p>Explore our collection and rent a book today.</p>
          </div>

          <Link to="/books" className="primary-btn">
            Browse Books →
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;
