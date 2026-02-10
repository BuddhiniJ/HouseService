import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";
import {
  createBooking,
  getMyBookings,
  getProviderBookings,
  updateBookingStatus,
  getBookingById
} from "../controllers/bookingController.js";

const router = express.Router();

// Customers create bookings
router.post("/", protect, allowRoles("customer"), createBooking);

// Customers view their bookings
router.get("/my", protect, allowRoles("customer"), getMyBookings);

// Providers view bookings
router.get("/provider", protect, allowRoles("provider"), getProviderBookings);

// Update status (provider or admin)
router.put("/:bookingId/status", protect, allowRoles("provider"), updateBookingStatus);

// view a booking
router.get("/:bookingId", getBookingById);

export default router;
