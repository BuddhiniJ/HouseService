import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-vh-100">
      {/* Hero Section */}
      <div
        className="bg-dark text-white py-5"
        style={{
          backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          minHeight: '60vh'
        }}
      >
        <div className="container">
          <div className="row align-items-center min-vh-60">
            <div className="col-lg-8 mx-auto text-center py-5">
              <h1 className="display-3 fw-bold mb-4">
                Home Services at Your Fingertips
              </h1>
              <p className="lead fs-4 mb-5">
                Book trusted professionals for all your home service needs.
                Fast, reliable, and affordable.
              </p>

              <div className="d-flex gap-3 justify-content-center flex-wrap">
                <Link to="/login" className="text-decoration-none">
                  <button className="btn btn-primary btn-lg px-5 py-3 shadow">
                    Login
                  </button>
                </Link>
                <Link to="/register" className="text-decoration-none">
                  <button className="btn btn-success btn-lg px-5 py-3 shadow">
                    Sign Up
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-light py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-5">Our Services</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 shadow-sm border-0">
                <img
                  src="/cleaner.png"
                  className="card-img-top"
                  alt="Cleaning Service"
                  style={{ height: '200px', objectFit: 'cover' }}
                />
                <div className="card-body text-center">
                  <h5 className="card-title fw-bold"> Cleaning Services</h5>
                  <p className="card-text text-muted">
                    Professional cleaning for your home or office
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 shadow-sm border-0">
                <img
                  src="/plumber.png"
                  className="card-img-top"
                  alt="Plumbing Service"
                  style={{ height: '200px', objectFit: 'cover' }}
                />
                <div className="card-body text-center">
                  <h5 className="card-title fw-bold"> Plumbing</h5>
                  <p className="card-text text-muted">
                    Expert plumbers for repairs and installations
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 shadow-sm border-0">
                <img
                  src="/electrician.png"
                  className="card-img-top"
                  alt="Electrical Service"
                  style={{ height: '200px', objectFit: 'cover' }}
                />
                <div className="card-body text-center">
                  <h5 className="card-title fw-bold"> Electrical</h5>
                  <p className="card-text text-muted">
                    Licensed electricians for all electrical needs
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 shadow-sm border-0">
                <img
                  src="/AC.png"
                  className="card-img-top"
                  alt="AC Repair Service"
                  style={{ height: '200px', objectFit: 'cover' }}
                />
                <div className="card-body text-center">
                  <h5 className="card-title fw-bold"> AC Repairs</h5>
                  <p className="card-text text-muted">
                    Expert AC repair and maintenance services
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 shadow-sm border-0">
                <img
                  src="painter.png"
                  className="card-img-top"
                  alt="Painting Service"
                  style={{ height: '200px', objectFit: 'cover' }}
                />
                <div className="card-body text-center">
                  <h5 className="card-title fw-bold"> Painting</h5>
                  <p className="card-text text-muted">
                    Professional painting for interior and exterior
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 shadow-sm border-0">
                <img
                  src="mover.png"
                  className="card-img-top"
                  alt="Moving Service"
                  style={{ height: '200px', objectFit: 'cover' }}
                />
                <div className="card-body text-center">
                  <h5 className="card-title fw-bold"> Moving</h5>
                  <p className="card-text text-muted">
                    Reliable moving services for home and office
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="bg-white py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-5">Why Choose Us?</h2>
          <div className="row g-4">
            <div className="col-md-3 text-center">
              <div className="mb-3">
                <span className="display-4">✓</span>
              </div>
              <h5 className="fw-bold">Verified Professionals</h5>
              <p className="text-muted">All service providers are background checked</p>
            </div>

            <div className="col-md-3 text-center">
              <div className="mb-3">
                <span className="display-4">💰</span>
              </div>
              <h5 className="fw-bold">Best Prices</h5>
              <p className="text-muted">Competitive rates with transparent pricing</p>
            </div>

            <div className="col-md-3 text-center">
              <div className="mb-3">
                <span className="display-4">⏰</span>
              </div>
              <h5 className="fw-bold">Quick Booking</h5>
              <p className="text-muted">Book services in just a few clicks</p>
            </div>

            <div className="col-md-3 text-center">
              <div className="mb-3">
                <span className="display-4">⭐</span>
              </div>
              <h5 className="fw-bold">Quality Service</h5>
              <p className="text-muted">Rated highly by thousands of customers</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-4">
        <div className="container">
          <p className="mb-0">&copy; 2026 Buddhini Jayasooriya. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;