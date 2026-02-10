import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../../api/axios";

const ServiceDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    pricingModel: "FIXED",
    category: "cleaning",
    price: "",
    durationMinutes: ""
  });

  useEffect(() => {
    const fetchServiceDetails = async () => {
      try {
        setLoading(true);
        const res = await API.get(`/service/${id}`);
        setService(res.data);
        setFormData({
          title: res.data.title,
          description: res.data.description,
          pricingModel: res.data.pricingModel,
          category: res.data.category,
          price: res.data.price || "",
          durationMinutes: res.data.durationMinutes || ""
        });

        // Fetch bookings for this service
        try {
          const bookingsRes = await API.get(`/booking/service/${id}`);
          setBookings(bookingsRes.data.bookings || []);
        } catch (err) {
          console.log("No bookings endpoint or no bookings found");
          setBookings([]);
        }
      } catch (err) {
        console.error(err);
        alert("Service not found");
        navigate("/provider/services");
      } finally {
        setLoading(false);
      }
    };

    fetchServiceDetails();
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    
    try {
      await API.put(`/service/${id}`, {
        title: formData.title,
        description: formData.description,
        pricingModel: formData.pricingModel,
        category: formData.category,
        price: Number(formData.price),
        durationMinutes: Number(formData.durationMinutes)
      });
      
      alert("Service updated successfully! ✅");
      setEditing(false);
      
      // Refresh service data
      const res = await API.get(`/service/${id}`);
      setService(res.data);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to update service");
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this service? This action cannot be undone.")) {
      return;
    }

    try {
      await API.delete(`/service/${id}`);
      alert("Service deleted successfully!");
      navigate("/provider/services");
    } catch (err) {
      console.error(err);
      alert("Failed to delete service");
    }
  };

  const handleToggleStatus = async () => {
    try {
      await API.patch(`/service/${id}`, { 
        isActive: !service.isActive 
      });
      
      const res = await API.get(`/service/${id}`);
      setService(res.data);
      alert(`Service ${!service.isActive ? "activated" : "deactivated"} successfully!`);
    } catch (err) {
      console.error(err);
      alert("Failed to update service status");
    }
  };

  const categoryOptions = [
    { value: "cleaning", label: "Cleaning", icon: "🧹" },
    { value: "plumbing", label: "Plumbing", icon: "🔧" },
    { value: "electrical", label: "Electrical", icon: "⚡" },
    { value: "ac_repair", label: "AC Repair", icon: "❄️" },
    { value: "painting", label: "Painting", icon: "🎨" },
    { value: "moving", label: "Moving", icon: "📦" }
  ];

  const getCategoryIcon = (category) => {
    const cat = categoryOptions.find(c => c.value === category);
    return cat ? cat.icon : "🔧";
  };

  const getCategoryLabel = (category) => {
    return category.replace("_", " ").charAt(0).toUpperCase() + category.replace("_", " ").slice(1);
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

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  if (loading) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
        <div className="text-center">
          <div className="spinner-border text-primary mb-3" role="status" style={{ width: "3rem", height: "3rem" }}>
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-muted">Loading service details...</p>
        </div>
      </div>
    );
  }

  if (!service) return null;

  return (
    <div className="min-vh-100 bg-light">
      {/* Header */}
      <div className="text-white py-4 shadow-sm">
        <div className="container">
          <button 
            className="btn btn-light btn-sm mb-3"
            onClick={() => navigate("/provider/services")}
          >
            ← Back to Services
          </button>
        </div>
      </div>

      <div className="container py-4">
        <div className="row g-4">
          {/* Service Information */}
          <div className="col-lg-8">
            {editing ? (
              // Edit Form
              <div className="card shadow-sm border-0 mb-4">
                <div className="card-body p-4">
                  <h5 className="fw-bold mb-4">Edit Service</h5>

                  <form onSubmit={handleUpdate}>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label fw-semibold">
                          Service Title <span className="text-danger">*</span>
                        </label>
                        <input
                          type="text"
                          name="title"
                          className="form-control form-control-lg"
                          value={formData.title}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label className="form-label fw-semibold">
                          Category <span className="text-danger">*</span>
                        </label>
                        <select
                          name="category"
                          className="form-select form-select-lg"
                          value={formData.category}
                          onChange={handleChange}
                          required
                        >
                          {categoryOptions.map(cat => (
                            <option key={cat.value} value={cat.value}>
                              {cat.icon} {cat.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="col-12">
                        <label className="form-label fw-semibold">
                          Description <span className="text-danger">*</span>
                        </label>
                        <textarea
                          name="description"
                          className="form-control"
                          rows="4"
                          value={formData.description}
                          onChange={handleChange}
                          required
                        ></textarea>
                      </div>

                      <div className="col-md-4">
                        <label className="form-label fw-semibold">
                          Pricing Model <span className="text-danger">*</span>
                        </label>
                        <select
                          name="pricingModel"
                          className="form-select form-select-lg"
                          value={formData.pricingModel}
                          onChange={handleChange}
                          required
                        >
                          <option value="FIXED">💰 Fixed Price</option>
                          <option value="INSPECTION">🔍 After Inspection</option>
                          <option value="CONSULTATION">💬 After Consultation</option>
                        </select>
                      </div>

                      <div className="col-md-4">
                        <label className="form-label fw-semibold">
                          Price (LKR)
                        </label>
                        <input
                          type="number"
                          name="price"
                          className="form-control form-control-lg"
                          value={formData.price}
                          onChange={handleChange}
                          min="0"
                        />
                      </div>

                      <div className="col-md-4">
                        <label className="form-label fw-semibold">
                          Duration (minutes)
                        </label>
                        <input
                          type="number"
                          name="durationMinutes"
                          className="form-control form-control-lg"
                          value={formData.durationMinutes}
                          onChange={handleChange}
                          min="0"
                        />
                      </div>
                    </div>

                    <div className="mt-4 d-flex gap-2">
                      <button type="submit" className="btn btn-primary btn-lg px-4">
                        ✓ Save Changes
                      </button>
                      <button 
                        type="button" 
                        className="btn btn-outline-secondary btn-lg"
                        onClick={() => setEditing(false)}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            ) : (
              // View Mode
              <div className="card shadow-sm border-0 mb-4">
                <div 
                  className="card-img-top"
                  style={{
                    height: "100px",
                    backgroundImage: service.image 
                      ? `url(${service.image})` 
                      : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    backgroundSize: "cover",
                    backgroundPosition: "center"
                  }}
                >
                  {!service.image && (
                    <div className="d-flex align-items-center justify-content-center h-100">
                      <span style={{ fontSize: "4rem" }}>
                        {getCategoryIcon(service.category)}
                      </span>
                    </div>
                  )}
                </div>

                <div className="card-body p-4">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div>
                      <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 mb-2">
                        {getCategoryIcon(service.category)} {getCategoryLabel(service.category)}
                      </span>
                    </div>
                    <span className={`badge ${service.isActive ? 'bg-success' : 'bg-danger'} px-3 py-2`}>
                      {service.isActive ? "● Active" : "● Inactive"}
                    </span>
                  </div>

                  <h3 className="fw-bold mb-3">{service.title}</h3>

                  <div className="mb-4">
                    <h6 className="fw-semibold mb-2">Description</h6>
                    <p className="text-muted mb-0">{service.description}</p>
                  </div>

                  <div className="row g-3 mb-4">
                    <div className="col-md-4">
                      <div className="bg-light rounded p-3">
                        <small className="text-muted d-block mb-1">Pricing Model</small>
                        <strong>{service.pricingModel}</strong>
                      </div>
                    </div>
                    {service.price > 0 && (
                      <div className="col-md-4">
                        <div className="bg-light rounded p-3">
                          <small className="text-muted d-block mb-1">Price</small>
                          <strong className="text-success">LKR {service.price}</strong>
                        </div>
                      </div>
                    )}
                    {service.durationMinutes > 0 && (
                      <div className="col-md-4">
                        <div className="bg-light rounded p-3">
                          <small className="text-muted d-block mb-1">Duration</small>
                          <strong>{service.durationMinutes} minutes</strong>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="border-top pt-3">
                    <small className="text-muted">
                      Created: {formatDate(service.createdAt)}
                    </small>
                  </div>
                </div>
              </div>
            )}

            {/* Bookings for this Service */}
            <div className="card shadow-sm border-0">
              <div className="card-body p-4">
                <h5 className="fw-bold mb-4">📋 Bookings ({bookings.length})</h5>

                {bookings.length === 0 ? (
                  <div className="text-center py-5">
                    <div className="mb-3" style={{ fontSize: "3rem" }}>📭</div>
                    <p className="text-muted mb-0">No bookings yet for this service</p>
                  </div>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-hover align-middle">
                      <thead className="table-light">
                        <tr>
                          <th>Customer</th>
                          <th>Date & Time</th>
                          <th>Location</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {bookings.map(booking => (
                          <tr key={booking._id}>
                            <td>
                              <div className="fw-semibold">{booking.customerId?.name || "N/A"}</div>
                              <small className="text-muted">{booking.customerId?.email}</small>
                            </td>
                            <td>
                              <div>{formatDate(booking.bookingDate)}</div>
                              {booking.startTime && (
                                <small className="text-muted">{booking.startTime}</small>
                              )}
                            </td>
                            <td>
                              <small>
                                {booking.address?.area}, {booking.address?.city}
                              </small>
                            </td>
                            <td>
                              <span className={`badge ${getStatusBadge(booking.status)}`}>
                                {booking.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar - Actions */}
          <div className="col-lg-4">
            <div className="card shadow-sm border-0 sticky-top" style={{ top: "20px" }}>
              <div className="card-body p-4">
                <h5 className="fw-bold mb-4">Actions</h5>

                <div className="d-grid gap-2">
                  {!editing && (
                    <button 
                      className="btn btn-primary btn-lg"
                      onClick={() => setEditing(true)}
                    >
                      ✏️ Edit Service
                    </button>
                  )}

                  <button 
                    className={`btn ${service.isActive ? 'btn-warning' : 'btn-success'} btn-lg`}
                    onClick={handleToggleStatus}
                  >
                    {service.isActive ? "⏸️ Deactivate" : "▶️ Activate"}
                  </button>

                  <button 
                    className="btn btn-outline-danger btn-lg"
                    onClick={handleDelete}
                  >
                    🗑️ Delete Service
                  </button>

                  <button 
                    className="btn btn-outline-secondary btn-lg"
                    onClick={() => navigate("/provider/services")}
                  >
                    ← Back to Services
                  </button>
                </div>

                {/* Statistics */}
                <div className="mt-4 pt-4 border-top">
                  <h6 className="fw-bold mb-3">Statistics</h6>
                  <div className="mb-3">
                    <small className="text-muted d-block">Total Bookings</small>
                    <h4 className="fw-bold mb-0">{bookings.length}</h4>
                  </div>
                  <div className="mb-3">
                    <small className="text-muted d-block">Completed</small>
                    <h4 className="fw-bold mb-0 text-success">
                      {bookings.filter(b => b.status === "COMPLETED").length}
                    </h4>
                  </div>
                  <div>
                    <small className="text-muted d-block">Pending</small>
                    <h4 className="fw-bold mb-0 text-warning">
                      {bookings.filter(b => b.status === "PENDING").length}
                    </h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetails;