import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/axios";

const ProviderDashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    confirmed: 0,
    inProgress: 0,
    completed: 0,
    cancelled: 0
  });
  const navigate = useNavigate();

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const res = await API.get("/booking/provider");
      setBookings(res.data.bookings);
      
      // Calculate stats
      const bookingsData = res.data.bookings;
      setStats({
        total: bookingsData.length,
        pending: bookingsData.filter(b => b.status === "PENDING").length,
        confirmed: bookingsData.filter(b => b.status === "CONFIRMED").length,
        inProgress: bookingsData.filter(b => b.status === "IN_PROGRESS").length,
        completed: bookingsData.filter(b => b.status === "COMPLETED").length,
        cancelled: bookingsData.filter(b => b.status === "CANCELLED").length
      });
    } catch (err) {
      console.error(err);
      alert("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleStatusChange = async (bookingId, newStatus) => {
    try {
      await API.put(`/booking/${bookingId}/status`, { status: newStatus });
      alert(`Booking status updated to ${newStatus}!`);
      fetchBookings(); // Refresh bookings
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to update status");
    }
  };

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
      weekday: 'short', 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const getNextStatus = (currentStatus) => {
    const statusFlow = {
      PENDING: ["CONFIRMED", "CANCELLED"],
      CONFIRMED: ["IN_PROGRESS", "CANCELLED"],
      IN_PROGRESS: ["COMPLETED", "CANCELLED"],
      COMPLETED: [],
      CANCELLED: []
    };
    return statusFlow[currentStatus] || [];
  };

  const filteredBookings = filter === "all" 
    ? bookings 
    : bookings.filter(b => b.status === filter);

  if (loading) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center bg-primary">
        <div className="text-center">
          <div className="spinner-border text-primary mb-3" role="status" style={{ width: "3rem", height: "3rem" }}>
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-muted">Loading bookings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-vh-100 bg-light">

      <div className="container py-4">
        {/* Statistics Cards */}
        <div className="row g-3 mb-4">
          <div className="col-md-2">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body text-center">
                <div className="h2 fw-bold text-primary mb-1">{stats.total}</div>
                <small className="text-muted">Total Bookings</small>
              </div>
            </div>
          </div>
          <div className="col-md-2">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body text-center">
                <div className="h2 fw-bold text-warning mb-1">{stats.pending}</div>
                <small className="text-muted">Pending</small>
              </div>
            </div>
          </div>
          <div className="col-md-2">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body text-center">
                <div className="h2 fw-bold text-info mb-1">{stats.confirmed}</div>
                <small className="text-muted">Confirmed</small>
              </div>
            </div>
          </div>
          <div className="col-md-2">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body text-center">
                <div className="h2 fw-bold text-primary mb-1">{stats.inProgress}</div>
                <small className="text-muted">In Progress</small>
              </div>
            </div>
          </div>
          <div className="col-md-2">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body text-center">
                <div className="h2 fw-bold text-success mb-1">{stats.completed}</div>
                <small className="text-muted">Completed</small>
              </div>
            </div>
          </div>
          <div className="col-md-2">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body text-center">
                <div className="h2 fw-bold text-danger mb-1">{stats.cancelled}</div>
                <small className="text-muted">Cancelled</small>
              </div>
            </div>
          </div>
        </div>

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
                ⏳ Pending ({stats.pending})
              </button>
              <button
                className={`btn ${filter === "CONFIRMED" ? "btn-info" : "btn-outline-info"}`}
                onClick={() => setFilter("CONFIRMED")}
              >
                ✓ Confirmed ({stats.confirmed})
              </button>
              <button
                className={`btn ${filter === "IN_PROGRESS" ? "btn-primary" : "btn-outline-primary"}`}
                onClick={() => setFilter("IN_PROGRESS")}
              >
                🔄 In Progress ({stats.inProgress})
              </button>
              <button
                className={`btn ${filter === "COMPLETED" ? "btn-success" : "btn-outline-success"}`}
                onClick={() => setFilter("COMPLETED")}
              >
                ✅ Completed ({stats.completed})
              </button>
              <button
                className={`btn ${filter === "CANCELLED" ? "btn-danger" : "btn-outline-danger"}`}
                onClick={() => setFilter("CANCELLED")}
              >
                ❌ Cancelled ({stats.cancelled})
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
                ? "You haven't received any bookings yet. Make sure your services are active!"
                : `No ${filter.toLowerCase().replace("_", " ")} bookings at the moment.`}
            </p>
            <button 
              className="btn btn-primary btn-lg"
              onClick={() => navigate("/provider/services")}
            >
              Manage Your Services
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
                    <div className="row">
                      {/* Service & Customer Info */}
                      <div className="col-lg-4 mb-3 mb-lg-0">
                        <div className="d-flex align-items-start mb-3">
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
                            <p className="text-muted mb-0 small">
                              ID: <code>{booking._id.slice(-8)}</code>
                            </p>
                          </div>
                        </div>

                        <div className="border-top pt-3">
                          <h6 className="fw-semibold mb-2">👤 Customer</h6>
                          <p className="mb-1 fw-semibold">{booking.customerId?.name || "N/A"}</p>
                          <p className="mb-1 small text-muted">{booking.customerId?.email}</p>
                          {booking.customerId?.phone && (
                            <p className="mb-0 small text-muted">📞 {booking.customerId.phone}</p>
                          )}
                        </div>
                      </div>

                      {/* Booking Details */}
                      <div className="col-lg-4 mb-3 mb-lg-0">
                        <h6 className="fw-semibold mb-3">📋 Booking Details</h6>
                        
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
                          <div className="mb-2">
                            <small className="text-muted d-block">📍 Location</small>
                            <strong>{booking.address.area}, {booking.address.city}</strong>
                          </div>
                        )}

                        {booking.address?.notes && (
                          <div className="mt-3">
                            <small className="text-muted d-block mb-1">📝 Notes</small>
                            <p className="mb-0 small">{booking.address.notes}</p>
                          </div>
                        )}
                      </div>

                      {/* Status & Actions */}
                      <div className="col-lg-4">
                        <h6 className="fw-semibold mb-3">Status Management</h6>
                        
                        <div className="mb-3">
                          <span className={`badge ${getStatusBadge(booking.status)} px-3 py-2 fs-6`}>
                            {getStatusIcon(booking.status)} {booking.status.replace("_", " ")}
                          </span>
                        </div>

                        {/* Status Change Buttons */}
                        {getNextStatus(booking.status).length > 0 && (
                          <div className="mb-3">
                            <small className="text-muted d-block mb-2">Update Status:</small>
                            <div className="d-grid gap-2">
                              {getNextStatus(booking.status).map(status => (
                                <button
                                  key={status}
                                  className={`btn btn-sm ${getStatusBadge(status).replace("bg-", "btn-")}`}
                                  onClick={() => handleStatusChange(booking._id, status)}
                                >
                                  {getStatusIcon(status)} Mark as {status.replace("_", " ")}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {booking.status === "COMPLETED" && (
                          <div className="alert alert-success mb-0" role="alert">
                            <small>✅ This booking is completed</small>
                          </div>
                        )}

                        {booking.status === "CANCELLED" && (
                          <div className="alert alert-danger mb-0" role="alert">
                            <small>❌ This booking was cancelled</small>
                          </div>
                        )}

                        {/* View Details Button */}
                        <button 
                          className="btn btn-outline-secondary btn-sm w-100 mt-3"
                          onClick={() => navigate(`/provider/bookingDetails/${booking._id}`)}
                        >
                          View Full Details
                        </button>
                      </div>
                    </div>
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

export default ProviderDashboard;