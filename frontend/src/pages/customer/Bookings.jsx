import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/axios";

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true);
        const res = await API.get("/booking/my");
        setBookings(res.data.bookings);
      } catch (err) {
        console.error(err);
        alert("Failed to load bookings");
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  const getStatusBadge = (status) => {
    const badges = {
      PENDING: "bg-warning text-dark",
      CONFIRMED: "bg-info text-white",
      IN_PROGRESS: "bg-primary text-white",
      COMPLETED: "bg-success text-white",
      CANCELLED: "bg-danger text-white"
    };
    return badges[status] || "bg-secondary text-white";
  };

  const getStatusIcon = (status) => {
    const icons = {
      PENDING: "⏳",
      CONFIRMED: "✓",
      IN_PROGRESS: "🔄",
      COMPLETED: "✅",
      CANCELLED: "❌"
    };
    return icons[status] || "📋";
  };

  const getCategoryIcon = (category) => {
    const icons = {
      cleaning: "🧹",
      plumbing: "🔧",
      electrical: "⚡",
      ac_repair: "❄️",
      painting: "🎨",
      moving: "📦"
    };
    return icons[category] || "🔧";
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const filteredBookings = filter === "all" 
    ? bookings 
    : bookings.filter(b => b.status === filter);

  if (loading) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
        <div className="text-center">
          <div className="spinner-border text-primary mb-3" role="status" style={{ width: "3rem", height: "3rem" }}>
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-muted">Loading your bookings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-vh-100" style={{ background: "linear-gradient(to top, #71c3f5 0%, #e7eff2 100%)" }}>

      <div className="container py-4">
        {/* Filter Tabs */}
        <div className="card shadow-sm border-0 mb-4">
          <div className="card-body">
            <div className="d-flex gap-2 flex-wrap">
              <button
                className={`btn ${filter === "all" ? "btn-primary" : "btn-outline-primary"}`}
                onClick={() => setFilter("all")}
              >
                All ({bookings.length})
              </button>
              <button
                className={`btn ${filter === "PENDING" ? "btn-warning text-dark" : "btn-outline-warning"}`}
                onClick={() => setFilter("PENDING")}
              >
                ⏳ Pending ({bookings.filter(b => b.status === "PENDING").length})
              </button>
              <button
                className={`btn ${filter === "CONFIRMED" ? "btn-info" : "btn-outline-info"}`}
                onClick={() => setFilter("CONFIRMED")}
              >
                ✓ Confirmed ({bookings.filter(b => b.status === "CONFIRMED").length})
              </button>
              <button
                className={`btn ${filter === "IN_PROGRESS" ? "btn-primary" : "btn-outline-primary"}`}
                onClick={() => setFilter("IN_PROGRESS")}
              >
                🔄 In Progress ({bookings.filter(b => b.status === "IN_PROGRESS").length})
              </button>
              <button
                className={`btn ${filter === "COMPLETED" ? "btn-success" : "btn-outline-success"}`}
                onClick={() => setFilter("COMPLETED")}
              >
                ✅ Completed ({bookings.filter(b => b.status === "COMPLETED").length})
              </button>
              <button
                className={`btn ${filter === "CANCELLED" ? "btn-danger" : "btn-outline-danger"}`}
                onClick={() => setFilter("CANCELLED")}
              >
                ❌ Cancelled ({bookings.filter(b => b.status === "CANCELLED").length})
              </button>
            </div>
          </div>
        </div>

        {/* Empty State */}
        {filteredBookings.length === 0 && (
          <div className="text-center py-5">
            <div className="mb-4" style={{ fontSize: "4rem" }}>📭</div>
            <h3 className="fw-bold mb-2">No Bookings Found</h3>
            <p className="text-muted mb-4">
              {filter === "all" 
                ? "You haven't made any bookings yet. Start by browsing our services!"
                : `No ${filter.toLowerCase().replace("_", " ")} bookings at the moment.`}
            </p>
            <button 
              className="btn btn-primary btn-lg"
              onClick={() => navigate("/customer/dashboard")}
            >
              Browse Services
            </button>
          </div>
        )}

        {/* Bookings List */}
        {filteredBookings.length > 0 && (
          <div className="row g-4">
            {filteredBookings.map(booking => (
              <div key={booking._id} className="col-12">
                <div className="card shadow-sm border-0 hover-card">
                  <div className="card-body p-4">
                    <div className="row align-items-center">
                      {/* Service Info */}
                      <div className="col-lg-5 mb-3 mb-lg-0">
                        <div className="d-flex align-items-start">
                          <div 
                            className="bg-primary bg-opacity-10 rounded p-3 me-3"
                            style={{ fontSize: "2rem" }}
                          >
                            {booking.serviceId?.category 
                              ? getCategoryIcon(booking.serviceId.category)
                              : "🔧"}
                          </div>
                          <div>
                            <h5 className="fw-bold mb-1">
                              {booking.serviceId?.title || "Service"}
                            </h5>
                            <p className="text-muted mb-2 small">
                              Booking ID: <code>{booking._id.slice(-8)}</code>
                            </p>
                            {booking.serviceId?.category && (
                              <span className="badge bg-light text-dark">
                                {booking.serviceId.category.replace("_", " ").toUpperCase()}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Booking Details */}
                      <div className="col-lg-4 mb-3 mb-lg-0">
                        <div className="mb-2">
                          <small className="text-muted d-block">📅 Date</small>
                          <strong>{formatDate(booking.bookingDate)}</strong>
                        </div>
                        {booking.startTime && (
                          <div className="mb-2">
                            <small className="text-muted d-block">🕐 Time</small>
                            <strong>{booking.startTime}</strong>
                          </div>
                        )}
                        {booking.address && (
                          <div>
                            <small className="text-muted d-block">📍 Location</small>
                            <strong>{booking.address.area}, {booking.address.city}</strong>
                          </div>
                        )}
                      </div>

                      {/* Status and Actions */}
                      <div className="col-lg-3 text-lg-end">
                        <div className="mb-3">
                          <span className={`badge ${getStatusBadge(booking.status)} px-3 py-2`}>
                            {getStatusIcon(booking.status)} {booking.status.replace("_", " ")}
                          </span>
                        </div>
                        
                        {booking.status === "PENDING" && (
                          <button className="btn btn-outline-danger btn-sm">
                            Cancel Booking
                          </button>
                        )}
                        
                        {booking.status === "COMPLETED" && (
                          <button className="btn btn-outline-primary btn-sm">
                            ⭐ Leave Review
                          </button>
                        )}
                        
                        <button 
                          className="btn btn-outline-secondary btn-sm mt-2 w-100"
                          onClick={() => navigate(`/customer/bookingDetails/${booking._id}`)}
                        >
                          View Details
                        </button>
                      </div>
                    </div>

                    {/* Additional Notes */}
                    {booking.address?.notes && (
                      <div className="mt-3 pt-3 border-top">
                        <small className="text-muted d-block mb-1">📝 Notes</small>
                        <p className="mb-0 small">{booking.address.notes}</p>
                      </div>
                    )}

                    {/* Provider Info */}
                    {booking.providerId && (
                      <div className="mt-3 pt-3 border-top">
                        <small className="text-muted">
                          Provider: <strong>{booking.providerId.businessName || booking.providerId.name}</strong>
                        </small>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Hover Effect Styles */}
      <style>{`
        .hover-card {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .hover-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
        }
      `}</style>
    </div>
  );
};

export default Bookings;