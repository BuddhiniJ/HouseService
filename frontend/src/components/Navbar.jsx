import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null; // hide navbar if not logged in

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary fixed-top ">
      <div className="container-fluid">
        <h3 className="navbar-brand">
          HomeServices
          </h3>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarText" aria-controls="navbarText" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarText">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {user.role === "customer" && (
              <>
                <li className="nav-item">
                  <Link to="/customer/dashboard" className="nav-link">Services</Link>
                </li>
                <li className="nav-item">
                  <Link to="/customer/mybookings" className="nav-link">My Bookings</Link>
                </li>
              </>
            )}
            {user.role === "provider" && (
              <>
                <li className="nav-item">
                  <Link to="/provider/dashboard" className="nav-link">Bookings</Link>
                </li>
                <li className="nav-item">
                  <Link to="/provider/services" className="nav-link">My Services</Link>
                </li>
              </>
            )}
          </ul>
          <span className="navbar-text">
            <span className="me-2">
            👤 {user.name} 
            </span>
            <button onClick={handleLogout} className="btn btn-outline-danger me-2">
              Logout
            </button>
          </span>
        </div>
      </div>
    </nav>
  );
};



export default Navbar;
