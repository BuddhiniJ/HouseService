import { useEffect, useState } from "react";
import API from "../../api/axios";
import { useNavigate } from "react-router-dom";

const CustomerDashboard = () => {
  const [services, setServices] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true);
        const res = await API.get("/service/all");
        setServices(res.data.services);
      } catch (err) {
        console.error(err);
        alert("Failed to load services");
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  const handleBook = (serviceId) => {
    navigate(`/customer/book?serviceId=${serviceId}`);
  };

  const filteredServices = categoryFilter
    ? services.filter(s => s.category === categoryFilter)
    : services;

  const categoryOptions = [
    { value: "", label: "All Categories", icon: "🏠" },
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

  return (
    <div className="min-vh-100" style={{ background: "linear-gradient(to top, #71c3f5 0%, #e7eff2 100%)" }}>
      <div className="container py-4">
        {/* Filter Section */}
        <div className="card shadow-sm border-0 mb-4">
          <div className="card-body">
            <div className="row align-items-center">
              <div className="col-md-3">
                <label className="form-label fw-semibold mb-2">Filter by Category</label>
              </div>
              <div className="col-md-9">
                <select
                  className="form-select form-select-lg"
                  value={categoryFilter}
                  onChange={e => setCategoryFilter(e.target.value)}
                >
                  {categoryOptions.map(cat => (
                    <option key={cat.value} value={cat.value}>
                      {cat.icon} {cat.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="text-muted mt-3">Loading services...</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredServices.length === 0 && (
          <div className="text-center py-5">
            <div className="mb-4" style={{ fontSize: "4rem" }}>😔</div>
            <h3 className="fw-bold mb-2">No Services Found</h3>
            <p className="text-muted">
              {categoryFilter
                ? "No services available in this category. Try selecting a different category."
                : "No services are currently available. Please check back later."}
            </p>
          </div>
        )}

        {/* Services Grid */}
        {!loading && filteredServices.length > 0 && (
          <>
            <div className="mb-3">
              <p className="text-muted">
                Showing <strong>{filteredServices.length}</strong> service{filteredServices.length !== 1 ? 's' : ''}
              </p>
            </div>

            <div className="row g-4">
              {filteredServices.map(service => (
                <div key={service._id} className="col-md-6 col-lg-4">
                  <div className="card h-100 shadow-sm border-0 hover-card">
                    <div className="card-body">
                      {/* Category Badge */}
                      <div className="mb-3">
                        <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2">
                          {getCategoryIcon(service.category)} {getCategoryLabel(service.category)}
                        </span>
                      </div>

                      {/* Service Title */}
                      <h5 className="card-title fw-bold mb-3">{service.title}</h5>

                      {/* Service Description */}
                      {service.description && (
                        <p className="card-text text-muted mb-3 small">
                          {service.description.length > 100
                            ? service.description.substring(0, 100) + "..."
                            : service.description}
                        </p>
                      )}

                      {/* Pricing */}
                      <div className="mb-3">
                        <div className="d-flex align-items-center">
                          <span className="text-muted me-2">Price:</span>
                          <span className="h5 mb-0 fw-bold text-success">
                            {service.pricingModel === "FIXED"
                              ? `LKR ${service.price}`
                              : service.pricingModel}
                          </span>
                        </div>
                      </div>

                      {/* Provider Info (if available) */}
                      {service.provider && (
                        <div className="mb-3 pb-3 border-bottom">
                          <small className="text-muted">
                            <strong>Provider:</strong> {service.provider.businessName || service.provider.name}
                          </small>
                        </div>
                      )}

                      {/* Book Button */}
                      <button
                        className="btn btn-primary w-100 fw-semibold"
                        onClick={() => handleBook(service._id)}
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Add custom hover effect */}
      <style>{`
        .hover-card {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .hover-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
        }
      `}</style>
    </div>
  );
};

export default CustomerDashboard;