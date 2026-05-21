import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="home-page">
      <div className="hero">
        <h1>Reliable Taxi Rides, Anytime You Need Them</h1>

        <p>
          Book_A_Taxi helps you quickly schedule safe, affordable, and
          convenient rides around your city.
        </p>

        <Link className="primary-button" to="/booking">
          Book Your Ride
        </Link>
      </div>

      <div className="features">
        <div className="feature-card">
          <h3>Fast Booking</h3>
          <p>Schedule your taxi in just a few steps.</p>
        </div>

        <div className="feature-card">
          <h3>Safe Drivers</h3>
          <p>Ride with trained and reliable drivers.</p>
        </div>

        <div className="feature-card">
          <h3>Affordable Prices</h3>
          <p>Get where you need to go without overpaying.</p>
        </div>
      </div>
    </section>
  );
}

export default Home;
