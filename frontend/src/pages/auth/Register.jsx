import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../../api/axios";

const Register = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState("customer");
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    city: "",
    area: "",

    // provider-only
    businessName: "",
    contactNo: "",
    categories: [],
    serviceCity: "",
    serviceAreas: "",
    experienceYears: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleCategoryChange = (category) => {
    setForm((prev) => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter((c) => c !== category)
        : [...prev.categories, category]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        name: form.name,
        email: form.email,
        password: form.password,
        phone: form.phone,
        address: {
          city: form.city,
          area: form.area
        },
        role
      };

      if (role === "provider") {
        payload.providerProfile = {
          businessName: form.businessName,
          contactNo: form.contactNo,
          categories: form.categories,
          serviceArea: {
            city: form.serviceCity,
            areas: form.serviceAreas.split(",").map(a => a.trim())
          },
          experienceYears: Number(form.experienceYears || 0)
        };
      }

      const res = await API.post("/auth/register", payload);

      console.log("Registered:", res.data);
      alert("Registration successful 🎉");
      navigate("/login");

    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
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

  return (
    <div 
      className="min-vh-100 d-flex align-items-center justify-content-center py-5"
      style={{
        backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200)',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8 col-xl-7">
            <div className="card shadow-lg border-0 rounded-4">
              <div className="card-body p-4 p-md-5">
                {/* Header */}
                <div className="text-center mb-4">
                  <h2 className="fw-bold mb-2">Create an Account</h2>
                  <p className="text-muted">Join our platform today</p>
                </div>

                {/* Role Toggle */}
                <div className="d-flex gap-3 mb-4">
                  {["customer", "provider"].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRole(r)}
                      className={`flex-fill py-3 rounded-3 fw-semibold border-2 transition
                        ${role === r
                          ? "btn btn-primary"
                          : "btn btn-outline-secondary"}`}
                    >
                      {r === "customer" ? "👤 Customer" : "💼 Service Provider"}
                    </button>
                  ))}
                </div>

                <form onSubmit={handleSubmit}>
                  {/* Common Fields */}
                  <div className="row g-3 mb-3">
                    <div className="col-12">
                      <label className="form-label fw-semibold">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        placeholder="Enter your full name"
                        className="form-control"
                        value={form.name}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-12">
                      <label className="form-label fw-semibold">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        className="form-control"
                        value={form.email}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-12">
                      <label className="form-label fw-semibold">Password</label>
                      <input
                        type="password"
                        name="password"
                        placeholder="Create a strong password"
                        className="form-control"
                        value={form.password}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-12">
                      <label className="form-label fw-semibold">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="Enter your phone number"
                        className="form-control"
                        value={form.phone}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">City</label>
                      <input
                        type="text"
                        name="city"
                        placeholder="Your city"
                        className="form-control"
                        value={form.city}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Area</label>
                      <input
                        type="text"
                        name="area"
                        placeholder="Your area"
                        className="form-control"
                        value={form.area}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  {/* Provider Section */}
                  {role === "provider" && (
                    <div className="border-top pt-4 mt-4">
                      <h4 className="fw-bold mb-4">💼 Provider Details</h4>

                      <div className="row g-3">
                        <div className="col-12">
                          <label className="form-label fw-semibold">Business Name</label>
                          <input
                            type="text"
                            name="businessName"
                            placeholder="Your business name"
                            className="form-control"
                            value={form.businessName}
                            onChange={handleChange}
                            required={role === "provider"}
                          />
                        </div>

                        <div className="col-12">
                          <label className="form-label fw-semibold">Business Contact Number</label>
                          <input
                            type="tel"
                            name="contactNo"
                            placeholder="Business contact number"
                            className="form-control"
                            value={form.contactNo}
                            onChange={handleChange}
                            required={role === "provider"}
                          />
                        </div>

                        {/* Categories */}
                        <div className="col-12">
                          <label className="form-label fw-semibold">Services Offered</label>
                          <div className="d-flex flex-wrap gap-2">
                            {categoryOptions.map((cat) => (
                              <button
                                key={cat.value}
                                type="button"
                                onClick={() => handleCategoryChange(cat.value)}
                                className={`btn btn-sm rounded-pill px-3 py-2
                                  ${form.categories.includes(cat.value)
                                    ? "btn-primary"
                                    : "btn-outline-secondary"}`}
                              >
                                {cat.icon} {cat.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="col-md-6">
                          <label className="form-label fw-semibold">Service City</label>
                          <input
                            type="text"
                            name="serviceCity"
                            placeholder="City you serve"
                            className="form-control"
                            value={form.serviceCity}
                            onChange={handleChange}
                            required={role === "provider"}
                          />
                        </div>

                        <div className="col-md-6">
                          <label className="form-label fw-semibold">Years of Experience</label>
                          <input
                            type="number"
                            name="experienceYears"
                            placeholder="0"
                            min="0"
                            className="form-control"
                            value={form.experienceYears}
                            onChange={handleChange}
                          />
                        </div>

                        <div className="col-12">
                          <label className="form-label fw-semibold">Service Areas</label>
                          <input
                            type="text"
                            name="serviceAreas"
                            placeholder="e.g., Downtown, Westside, Eastend (comma separated)"
                            className="form-control"
                            value={form.serviceAreas}
                            onChange={handleChange}
                            required={role === "provider"}
                          />
                          <small className="text-muted">Separate multiple areas with commas</small>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-primary btn-lg w-100 mt-4"
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Creating account...
                      </>
                    ) : (
                      "Create Account"
                    )}
                  </button>

                  {/* Login Link */}
                  <div className="text-center mt-4">
                    <p className="text-muted mb-0">
                      Already have an account?{" "}
                      <Link to="/login" className="text-decoration-none fw-semibold">
                        Login
                      </Link>
                    </p>
                  </div>
                </form>
              </div>
            </div>

            {/* Back to Home */}
            <div className="text-center mt-3">
              <Link to="/" className="text-white text-decoration-none">
                ← Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;