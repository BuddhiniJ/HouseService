import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import API from "../../api/axios";

const BookService = () => {
  const [service, setService] = useState(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [address, setAddress] = useState({
    city: "",
    area: "",
    notes: ""
  });
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);
  const [provider, setProvider] = useState(null);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const serviceIdFromQuery = searchParams.get("serviceId");

    if (!serviceIdFromQuery) {
      navigate("/customer/dashboard");
      return;
    }

    const fetchService = async () => {
      try {
        const res = await API.get(`/service/${serviceIdFromQuery}`);
        setService(res.data);

        // Fetch provider profile
        const providerRes = await API.get(`/provider/${res.data.providerId}`);
        setProvider(providerRes.data);
      } catch (err) {
        console.error(err);
        alert("Service not found");
        navigate("/customer/dashboard");
      } finally {
        setLoading(false);
      }
    };

    fetchService();
  }, [searchParams, navigate]);

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setAddress({ ...address, [name]: value });
  };

  const handleBooking = async () => {
    if (!date || !time) {
      alert("Please select a date and time");
      return;
    }

    if (!address.city || !address.area) {
      alert("Please provide your address details");
      return;
    }

    try {
      setBooking(true);
      await API.post("/booking", {
        serviceId: service._id,
        bookingDate: date,
        startTime: time,
        address: {
          city: address.city,
          area: address.area,
          notes: address.notes
        }
      });
      alert("Booking created successfully! 🎉");
      navigate("/customer/dashboard");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to create booking");
    } finally {
      setBooking(false);
    }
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
    return category.replace("_", " ").charAt(0).toUpperCase() + category.replace("_", " ").slice(1);
  };

  // Get minimum date (today)
  const today = new Date().toISOString().split('T')[0];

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
    <div className="min-vh-100 py-5" style={{ background: "linear-gradient(to top, #71c3f5 0%, #e7eff2 100%)" }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10 col-xl-9">


            <div className="row g-4">
              {/* Service Details Card */}
              <div className="col-lg-5">
                <div className="card shadow-sm border-0 sticky-top" style={{ top: "20px" }}>
                  {/* Service Image */}
                  <div 
                    className="card-img-top"
                    style={{
                      height: "250px",
                      backgroundImage: service.image 
                        ? `url(${service.image})` 
                        : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      backgroundSize: "cover",
                      backgroundPosition: "center"
                    }}
                  >
                    {!service.image && (
                      <div className="d-flex align-items-center justify-content-center h-100">
                        <span style={{ fontSize: "5rem" }}>
                          {getCategoryIcon(service.category)}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="card-body p-4">
                    {/* Category Badge */}
                    <div className="mb-3">
                      <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2">
                        {getCategoryIcon(service.category)} {getCategoryLabel(service.category)}
                      </span>
                    </div>

                    {/* Service Title */}
                    <h4 className="fw-bold mb-3">{service.title}</h4>

                    {/* Description */}
                    <div className="mb-4">
                      <h6 className="fw-semibold mb-2">Description</h6>
                      <p className="text-muted mb-0">{service.description}</p>
                    </div>

                    {/* Pricing */}
                    <div className="bg-light rounded p-3 mb-3">
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="text-muted fw-semibold">Price:</span>
                        <span className="h4 mb-0 fw-bold text-success">
                          {service.pricingModel === "FIXED" 
                            ? `LKR ${service.price}` 
                            : service.pricingModel}
                        </span>
                      </div>
                    </div>

                    {/* Provider Info */}
                    {provider && (
                      <div className="border-top pt-3 mt-3">
                        <h6 className="fw-bold mb-3">👤 Provider Information</h6>
                        <div className="d-flex align-items-start mb-2">
                          <div className="bg-primary bg-opacity-10 rounded-circle p-2 me-3">
                            <span style={{ fontSize: "1.5rem" }}>💼</span>
                          </div>
                          <div>
                            <p className="mb-1 fw-semibold">{provider.businessName}</p>
                            {provider.experienceYears && (
                              <p className="mb-0 text-muted small">
                                ⭐ {provider.experienceYears} years of experience
                              </p>
                            )}
                          </div>
                        </div>
                        {provider.contactNo && (
                          <p className="mb-0 text-muted small">
                            📞 {provider.contactNo}
                          </p>
                        )}
                        {provider.serviceArea.city && (
                          <p className="mb-0 text-muted small">
                            📍 {provider.serviceArea.city}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Booking Form */}
              <div className="col-lg-7">
                <div className="card shadow-sm border-0">
                  <div className="card-body p-4">
                    <h5 className="fw-bold mb-4">📝 Booking Information</h5>

                    <form>
                      {/* Date and Time */}
                      <div className="row g-3 mb-4">
                        <div className="col-md-6">
                          <label className="form-label fw-semibold">
                            📅 Booking Date <span className="text-danger">*</span>
                          </label>
                          <input
                            type="date"
                            className="form-control form-control-lg"
                            value={date}
                            min={today}
                            onChange={(e) => setDate(e.target.value)}
                            required
                          />
                          <small className="text-muted">Select your preferred date</small>
                        </div>

                        <div className="col-md-6">
                          <label className="form-label fw-semibold">
                            🕐 Preferred Time <span className="text-danger">*</span>
                          </label>
                          <input
                            type="time"
                            className="form-control form-control-lg"
                            value={time}
                            onChange={(e) => setTime(e.target.value)}
                            required
                          />
                          <small className="text-muted">Select your preferred time</small>
                        </div>
                      </div>

                      {/* Address Section */}
                      <div className="mb-4">
                        <h6 className="fw-bold mb-3">📍 Service Location</h6>
                        
                        <div className="row g-3">
                          <div className="col-md-6">
                            <label className="form-label fw-semibold">
                              City <span className="text-danger">*</span>
                            </label>
                            <input
                              type="text"
                              name="city"
                              className="form-control form-control-lg"
                              placeholder="e.g., Colombo"
                              value={address.city}
                              onChange={handleAddressChange}
                              required
                            />
                          </div>

                          <div className="col-md-6">
                            <label className="form-label fw-semibold">
                              Area <span className="text-danger">*</span>
                            </label>
                            <input
                              type="text"
                              name="area"
                              className="form-control form-control-lg"
                              placeholder="e.g., Colombo 03"
                              value={address.area}
                              onChange={handleAddressChange}
                              required
                            />
                          </div>

                          <div className="col-12">
                            <label className="form-label fw-semibold">
                              Additional Notes (Optional)
                            </label>
                            <textarea
                              name="notes"
                              className="form-control"
                              rows="4"
                              placeholder="Any special instructions, requirements, or details we should know..."
                              value={address.notes}
                              onChange={handleAddressChange}
                            ></textarea>
                          </div>
                        </div>
                      </div>

                      {/* Booking Summary */}
                      <div className="alert alert-info border-0 mb-4">
                        <h6 className="fw-bold mb-3">📋 Booking Summary</h6>
                        <div className="row g-2">
                          <div className="col-6">
                            <small className="text-muted d-block">Service</small>
                            <strong className="d-block">{service.title}</strong>
                          </div>
                          <div className="col-6">
                            <small className="text-muted d-block">Category</small>
                            <strong className="d-block">{getCategoryLabel(service.category)}</strong>
                          </div>
                          {date && (
                            <div className="col-6 mt-2">
                              <small className="text-muted d-block">Date</small>
                              <strong className="d-block">{new Date(date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</strong>
                            </div>
                          )}
                          {time && (
                            <div className="col-6 mt-2">
                              <small className="text-muted d-block">Time</small>
                              <strong className="d-block">{time}</strong>
                            </div>
                          )}
                          {address.city && address.area && (
                            <div className="col-12 mt-2">
                              <small className="text-muted d-block">Location</small>
                              <strong className="d-block">{address.area}, {address.city}</strong>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="d-grid gap-2">
                        <button
                          type="button"
                          className="btn btn-primary btn-lg fw-semibold"
                          onClick={handleBooking}
                          disabled={booking}
                        >
                          {booking ? (
                            <>
                              <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                              Processing Booking...
                            </>
                          ) : (
                            <>
                              ✓ Confirm Booking
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          className="btn btn-outline-secondary btn-lg"
                          onClick={() => navigate("/customer/dashboard")}
                          disabled={booking}
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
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

export default BookService;