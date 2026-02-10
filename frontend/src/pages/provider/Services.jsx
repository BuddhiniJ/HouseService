import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/axios";

const ServiceManagement = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    pricingModel: "FIXED",
    category: "cleaning",
    price: "",
    durationMinutes: ""
  });

  const navigate = useNavigate();

  const fetchServices = async () => {
    try {
      setLoading(true);
      const res = await API.get("/service");
      setServices(res.data.services);
    } catch (err) {
      console.error(err);
      alert("Failed to load services");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { 
    fetchServices(); 
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      pricingModel: "FIXED",
      category: "cleaning",
      price: "",
      durationMinutes: ""
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    
    if (!formData.title || !formData.description) {
      alert("Please fill in all required fields");
      return;
    }

    try {
      setSubmitting(true);
      await API.post("/service", {
        title: formData.title,
        category: formData.category,
        pricingModel: formData.pricingModel,
        price: Number(formData.price),
        durationMinutes: Number(formData.durationMinutes),
        description: formData.description
      });
      alert("Service added successfully! ✅");
      resetForm();
      fetchServices();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to add service");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this service?")) return;
    
    try {
      await API.delete(`/service/${id}`);
      alert("Service deleted successfully!");
      fetchServices();
    } catch (err) {
      console.error(err);
      alert("Failed to delete service");
    }
  };

  const handleToggleStatus = async (id, currentStatus) => {
    try {
      await API.put(`/service/${id}`, { 
        isActive: !currentStatus 
      });
      fetchServices();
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

  const getPricingBadge = (model) => {
    const badges = {
      FIXED: "bg-success",
      INSPECTION: "bg-info",
      CONSULTATION: "bg-warning text-dark"
    };
    return badges[model] || "bg-secondary";
  };

  if (loading) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
        <div className="text-center">
          <div className="spinner-border text-primary mb-3" role="status" style={{ width: "3rem", height: "3rem" }}>
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-muted">Loading services...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-vh-100 bg-light">
      {/* Header */}
      <div className="text-white py-4 shadow-sm">
        <div className="container">
          <div className="row align-items-center">
            <div className="col">
              
            </div>
            <div className="col-auto">
              <button 
                className="btn btn-light btn-outline-secondary"
                onClick={() => setShowForm(!showForm)}
              >
                {showForm ? "Cancel" : "+ Add New Service"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-4">
        {/* Add Service Form */}
        {showForm && (
          <div className="card shadow-sm border-0 mb-4">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-4">
                {editingId ? "Edit Service" : "Add New Service"}
              </h5>

              <form onSubmit={handleAdd}>
                <div className="row g-3">
                  {/* Service Title */}
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Service Title <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      name="title"
                      className="form-control form-control-lg"
                      placeholder="e.g., Deep House Cleaning"
                      value={formData.title}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Category */}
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

                  {/* Description */}
                  <div className="col-12">
                    <label className="form-label fw-semibold">
                      Description <span className="text-danger">*</span>
                    </label>
                    <textarea
                      name="description"
                      className="form-control"
                      rows="3"
                      placeholder="Describe your service in detail..."
                      value={formData.description}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>

                  {/* Pricing Model */}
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

                  {/* Price */}
                  <div className="col-md-4">
                    <label className="form-label fw-semibold">
                      Price (LKR) {formData.pricingModel === "FIXED" && <span className="text-danger">*</span>}
                    </label>
                    <input
                      type="number"
                      name="price"
                      className="form-control form-control-lg"
                      placeholder="0"
                      min="0"
                      value={formData.price}
                      onChange={handleChange}
                      required={formData.pricingModel === "FIXED"}
                    />
                    {formData.pricingModel !== "FIXED" && (
                      <small className="text-muted">Leave as 0 for non-fixed pricing</small>
                    )}
                  </div>

                  {/* Duration */}
                  <div className="col-md-4">
                    <label className="form-label fw-semibold">
                      Duration (minutes)
                    </label>
                    <input
                      type="number"
                      name="durationMinutes"
                      className="form-control form-control-lg"
                      placeholder="60"
                      min="0"
                      value={formData.durationMinutes}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                {/* Submit Buttons */}
                <div className="mt-4 d-flex gap-2">
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg px-4"
                    disabled={submitting}
                  >
                    {submitting ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                        Adding...
                      </>
                    ) : (
                      <>✓ Add Service</>
                    )}
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-secondary btn-lg"
                    onClick={resetForm}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Services List */}
        <div className="card shadow-sm border-0">
          <div className="card-body p-4">
            <h5 className="fw-bold mb-4">
              Your Services ({services.length})
            </h5>

            {services.length === 0 ? (
              <div className="text-center py-5">
                <div className="mb-4" style={{ fontSize: "4rem" }}>📦</div>
                <h4 className="fw-bold mb-2">No Services Yet</h4>
                <p className="text-muted mb-4">Create your first service to get started!</p>
                <button 
                  className="btn btn-primary btn-lg"
                  onClick={() => setShowForm(true)}
                >
                  + Add Your First Service
                </button>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>Service</th>
                      <th>Category</th>
                      <th>Pricing</th>
                      <th>Duration</th>
                      <th>Status</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {services.map(service => (
                      <tr key={service._id}>
                        <td>
                          <div>
                            <div className="fw-semibold">{service.title}</div>
                            <small className="text-muted">
                              {service.description?.substring(0, 60)}
                              {service.description?.length > 60 ? "..." : ""}
                            </small>
                          </div>
                        </td>
                        <td>
                          <span className="badge bg-light text-dark">
                            {getCategoryIcon(service.category)} {service.category.replace("_", " ").toUpperCase()}
                          </span>
                        </td>
                        <td>
                          <span className={`badge ${getPricingBadge(service.pricingModel)}`}>
                            {service.pricingModel}
                          </span>
                          {service.pricingModel === "FIXED" && (
                            <div className="fw-bold text-success mt-1">
                              LKR {service.price}
                            </div>
                          )}
                        </td>
                        <td>
                          {service.durationMinutes ? `${service.durationMinutes} min` : "-"}
                        </td>
                        <td>
                          <div className="form-check form-switch">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              checked={service.isActive}
                              onChange={() => handleToggleStatus(service._id, service.isActive)}
                              style={{ cursor: "pointer" }}
                            />
                            <label className="form-check-label small">
                              {service.isActive ? "Active" : "Inactive"}
                            </label>
                          </div>
                        </td>
                        <td className="text-end">
                          <div className="btn-group">
                            <button 
                              className="btn btn-sm btn-outline-primary"
                              onClick={() => navigate(`/provider/serviceDetails/${service._id}`)}
                            >
                              View
                            </button>
                            <button 
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => handleDelete(service._id)}
                            >
                              Delete
                            </button>
                          </div>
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
    </div>
  );
};

export default ServiceManagement;