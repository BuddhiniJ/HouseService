import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import CustomerDashboard from "./pages/customer/Dashboard";
import ProviderDashboard from "./pages/provider/Dashboard";
import BookService from "./pages/customer/BookService";
import Bookings from "./pages/customer/Bookings";
import BookingDetailsCus from "./pages/customer/BookingDetails";
import ServiceManagement from "./pages/provider/Services";
import ServiceDetails from "./pages/provider/ServiceDetails";
import BookingDetails from "./pages/provider/BookingDetails";
import Home from "./pages/public/Home";

/* ✅ MUST be inside AuthProvider */
const HomeRedirect = () => {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>;

  if (!user) return <Navigate to="/home" replace />;

  if (user.role === "customer")
    return <Navigate to="/customer/services" replace />;

  if (user.role === "provider")
    return <Navigate to="/provider/dashboard" replace />;

  return <Navigate to="/home" replace />;
};

function AppRoutes() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomeRedirect />} />

        {/* Public */}
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Customer */}
        <Route element={<ProtectedRoute role="customer" />}>
          <Route path="/customer/dashboard" element={<CustomerDashboard />} />
          <Route path="/customer/book" element={<BookService />} />
          <Route path="/customer/mybookings" element={<Bookings />} />
          <Route path="/customer/bookingDetails/:id" element={<BookingDetailsCus />} />
        </Route>

        {/* Provider */}
        <Route element={<ProtectedRoute role="provider" />}>
          <Route path="/provider/dashboard" element={<ProviderDashboard />} />
          <Route path="/provider/services" element={<ServiceManagement />} />
          <Route path="/provider/serviceDetails/:id" element={<ServiceDetails />} />
          <Route path="/provider/bookingDetails/:id" element={<BookingDetails />} />
        </Route>
      </Routes>
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
