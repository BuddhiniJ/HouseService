import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../../api/axios";

const ProviderBookingDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchBookingDetails = async () => {
    try {
      setLoading(true);
      const res = await API.get(`/booking/${id}`);
      setBooking(res.data.booking || res.data);
    } catch (err) {
      console.error(err);
      alert("Booking not found");
      navigate("/provider/dashboard");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookingDetails();
  }, [id]);

  const handleStatusChange = async (newStatus) => {
    if (!window.confirm(`Are you sure you want to change status to ${newStatus}?`)) {
      return;
    }

    try {
      await API.patch(`/booking/${id}/status`, { status: newStatus });
      alert(`Booking status updated to ${newStatus}!`);
      fetchBookingDetails();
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

  const getCategoryLabel = (category) => {
    return category?.replace("_", " ").charAt(0).toUpperCase() + category?.replace("_", " ").slice(1);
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

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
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

  if (loading) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
        <div className="text-center">
          <div className="spinner-border text-primary mb-3" role="status" style={{ width: "3rem", height: "3rem" }}>
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-muted">Loading booking details...</p>
        </div>
      </div>
    );
  }

  if (!booking) return null;

  return (
    <div className="min-vh-100" style={{ background: "linear-gradient(to top, #71c3f5 0%, #e7eff2 100%)" }}>

      <div className="container py-4">
        <div className="row g-4">
          {/* Main Details */}
          <div className="col-lg-8">
            {/* Service Information */}
            <div className="card shadow-sm border-0 mb-4">
              <div className="card-body p-4">
                <h5 className="fw-bold mb-4">🔧 Service Information</h5>

                <div className="d-flex align-items-start mb-4">
                  <div 
                    className="bg-primary bg-opacity-10 rounded p-3 me-3"
                    style={{ fontSize: "3rem" }}
                  >
                    {booking.serviceId?.category 
                      ? getCategoryIcon(booking.serviceId.category)
                      : "🔧"}
                  </div>
                  <div>
                    <h4 className="fw-bold mb-2">{booking.serviceId?.title || "Service"}</h4>
                    {booking.serviceId?.category && (
                      <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 mb-2">
                        {getCategoryIcon(booking.serviceId.category)} {getCategoryLabel(booking.serviceId.category)}
                      </span>
                    )}
                    {booking.serviceId?.description && (
                      <p className="text-muted mb-0 mt-2">{booking.serviceId.description}</p>
                    )}
                  </div>
                </div>

                {booking.serviceId?.pricingModel && (
                  <div className="row g-3">
                    <div className="col-md-6">
                      <div className="bg-light rounded p-3">
                        <small className="text-muted d-block mb-1">Pricing Model</small>
                        <strong>{booking.serviceId.pricingModel}</strong>
                      </div>
                    </div>
                    {booking.serviceId.price > 0 && (
                      <div className="col-md-6">
                        <div className="bg-light rounded p-3">
                          <small className="text-muted d-block mb-1">Price</small>
                          <strong className="text-success">LKR {booking.serviceId.price}</strong>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Customer Information */}
            <div className="card shadow-sm border-0 mb-4">
              <div className="card-body p-4">
                <h5 className="fw-bold mb-4">👤 Service Provider Information</h5>

                <div className="row g-3">
                  <div className="col-md-6">
                    <small className="text-muted d-block mb-1">Name</small>
                    <p className="fw-semibold mb-0">{booking.providerId?.name || "N/A"}</p>
                  </div>
                  <div className="col-md-6">
                    <small className="text-muted d-block mb-1">Email</small>
                    <p className="mb-0">
                      <a href={`mailto:${booking.providerId?.email}`} className="text-decoration-none">
                        {booking.providerId?.email || "N/A"}
                      </a>
                    </p>
                  </div>
                  {booking.providerId?.phone && (
                    <div className="col-md-6">
                      <small className="text-muted d-block mb-1">Phone</small>
                      <p className="mb-0">
                        <a href={`tel:${booking.providerId.phone}`} className="text-decoration-none">
                          📞 {booking.providerId.phone}
                        </a>
                      </p>
                    </div>
                  )}
                  {booking.customerId?.address && (
                    <div className="col-md-6">
                      <small className="text-muted d-block mb-1">Customer Address</small>
                      <p className="mb-0">
                        {booking.customerId.address.area}, {booking.customerId.address.city}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Booking Details */}
            <div className="card shadow-sm border-0 mb-4">
              <div className="card-body p-4">
                <h5 className="fw-bold mb-4">📅 Booking Details</h5>

                <div className="row g-3">
                  <div className="col-md-6">
                    <small className="text-muted d-block mb-1">Booking Date</small>
                    <p className="fw-semibold mb-0">{formatDate(booking.bookingDate)}</p>
                  </div>
                  {booking.startTime && (
                    <div className="col-md-6">
                      <small className="text-muted d-block mb-1">Start Time</small>
                      <p className="fw-semibold mb-0">🕐 {booking.startTime}</p>
                    </div>
                  )}
                  {booking.endTime && (
                    <div className="col-md-6">
                      <small className="text-muted d-block mb-1">End Time</small>
                      <p className="fw-semibold mb-0">🕐 {booking.endTime}</p>
                    </div>
                  )}
                  <div className="col-md-6">
                    <small className="text-muted d-block mb-1">Created At</small>
                    <p className="mb-0">{formatDateTime(booking.createdAt)}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Service Location */}
            {booking.address && (
              <div className="card shadow-sm border-0 mb-4">
                <div className="card-body p-4">
                  <h5 className="fw-bold mb-4">📍 Service Location</h5>

                  <div className="row g-3">
                    <div className="col-md-6">
                      <small className="text-muted d-block mb-1">City</small>
                      <p className="fw-semibold mb-0">{booking.address.city}</p>
                    </div>
                    <div className="col-md-6">
                      <small className="text-muted d-block mb-1">Area</small>
                      <p className="fw-semibold mb-0">{booking.address.area}</p>
                    </div>
                    {booking.address.notes && (
                      <div className="col-12">
                        <small className="text-muted d-block mb-1">Customer Notes</small>
                        <div className="bg-light rounded p-3">
                          <p className="mb-0">{booking.address.notes}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Sidebar - Actions */}
          <div className="col-lg-4">
            {/* Status Management */}
            <div className="card shadow-sm border-0 mb-4 sticky-top" style={{ top: "20px" }}>
              <div className="card-body p-4">
                <h5 className="fw-bold mb-4">⚙️ Actions</h5>

                <div className="mb-4">
                  <small className="text-muted d-block mb-2">Current Status</small>
                  <span className={`badge ${getStatusBadge(booking.status)} w-100 py-3 fs-6`}>
                    {getStatusIcon(booking.status)} {booking.status.replace("_", " ")}
                  </span>
                </div>

                {/* Status Change Buttons */}
                {getNextStatus(booking.status).length > 0 && (
                  <div className="mb-4">
                    <small className="text-muted d-block mb-2">Update Status</small>
                    <div className="d-grid gap-2">
                      {getNextStatus(booking.status).map(status => (
                        <button
                          key={status}
                          className={`btn ${getStatusBadge(status).replace("bg-", "btn-")} btn-lg`}
                          onClick={() => handleStatusChange(status)}
                        >
                          {getStatusIcon(status)} Mark as {status.replace("_", " ")}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {(booking.status === "COMPLETED" || booking.status === "CANCELLED") && (
                  <div className={`alert ${booking.status === "COMPLETED" ? "alert-success" : "alert-danger"} mb-4`}>
                    <small>
                      {booking.status === "COMPLETED" ? "✅ Completed" : "❌ Cancelled"}
                      <br />No further status changes available
                    </small>
                  </div>
                )}

              </div>
            </div>

            {/* Timeline/History */}
            <div className="card shadow-sm border-0">
              <div className="card-body p-4">
                <h6 className="fw-bold mb-3">📊 Booking Timeline</h6>
                <div className="timeline">
                  <div className="timeline-item mb-3">
                    <small className="text-muted d-block">Created</small>
                    <strong className="d-block">{formatDateTime(booking.createdAt)}</strong>
                  </div>
                  {booking.updatedAt !== booking.createdAt && (
                    <div className="timeline-item">
                      <small className="text-muted d-block">Last Updated</small>
                      <strong className="d-block">{formatDateTime(booking.updatedAt)}</strong>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .white-space-pre-wrap {
          white-space: pre-wrap;
        }
      `}</style>
    </div>
  );
};

export default ProviderBookingDetails;