import { Link } from 'react-router-dom';

import Button from '../components/Button';
import './Home.css';

const Home = () => {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero__overlay" />
        <div className="container hero__content">
          <p className="hero__welcome">WELCOME TO</p>
          <h1 className="hero__title">LUXURY</h1>
          <p className="hero__subtitle">H O T E L S</p>
          <p className="hero__tagline">
            Book your stay and enjoy Luxury<br />
            redefined at the most affordable rates.
          </p>
          <Link to="/rooms">
            <Button variant="primary">
              <span></span> BOOK NOW
            </Button>
          </Link>
        </div>
        <a href="#content" className="hero__scroll" aria-label="Scroll down">
          <span>scroll</span>
          <div className="hero__scroll-icon">↓</div>
        </a>
      </section>

      {/* Intro sections */}
      <section id="content" className="section intro">
        <div className="container">
          <p className="intro__note text-center">
            All our room types are including complementary breakfast
          </p>

          <div className="intro__grid">
            <div className="intro__text">
              <h2 className="section-title">Luxury redefined</h2>
              <p>
                Our rooms are designed to transport you into an environment made for leisure.
                Take your mind off the day-to-day of home life and find a private paradise for yourself.
              </p>
              <Link to="/rooms" className="btn btn-outline">EXPLORE</Link>
            </div>
            <div className="intro__images">
              <img
                src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80"
                alt="Luxury room"
              />
              <img
                src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80"
                alt="Hotel bedroom"
              />
            </div>
          </div>

          <div className="intro__grid intro__grid--reverse">
            <div className="intro__text">
              <h2 className="section-title">Leave your worries in the sand</h2>
              <p>
                We love life at the beach. Being close to the ocean with access to endless sandy
                beach ensures a relaxed state of mind. It seems like time stands still watching the ocean.
              </p>
              <Link to="/facilities" className="btn btn-outline">EXPLORE</Link>
            </div>
            <div className="intro__images">
              <img
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80"
                alt="Beach"
              />
              <img
                src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=80"
                alt="Ocean view"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials teaser */}
      <section className="section testimonials">
        <div className="container text-center">
          <h2 className="section-title">Testimonials</h2>
          <p className="section-subtitle mx-auto">
            “Calm, Serene, Luxury — You can easily spot this hotel while walking on the beach.”
          </p>
          <div className="testimonials__stars">
            <star />
            <star />
            <star />
            <star />
            <star />
          </div>
          <p className="testimonials__author">— John Doe, Guest</p>
        </div>
      </section>
    </>
  );
};

export default Home;
