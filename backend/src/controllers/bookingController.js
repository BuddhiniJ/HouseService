import Booking from "../models/Booking.js";
import Service from "../models/Service.js";

// CREATE BOOKING
export const createBooking = async (req, res) => {
  const { serviceId, bookingDate, startTime, address } = req.body;
  const customerId = req.user.id;

  try {
    // Fetch service
    const service = await Service.findById(serviceId);
    if (!service) return res.status(404).json({ message: "Service not found" });

    const endHour = parseInt(startTime.split(":")[0]) + Math.floor(service.durationMinutes / 60);
    const endMinute = parseInt(startTime.split(":")[1]) + (service.durationMinutes % 60);
    const endTime = `${String(endHour).padStart(2, "0")}:${String(endMinute).padStart(2, "0")}`;

    // For simplicity, skipping complex overlap checks for now

    const booking = await Booking.create({
      customerId,
      providerId: service.providerId,
      serviceId,
      bookingDate,
      startTime,
      endTime,
      pricingModel: service.pricingModel,
      priceAtBooking: service.price,
      address,
      status: service.pricingModel === "FIXED" ? "CONFIRMED" : "PENDING"
    });

    res.status(201).json({ message: "Booking created", booking });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to create booking" });
  }
};

// GET BOOKINGS FOR CUSTOMER
export const getMyBookings = async (req, res) => {
  const customerId = req.user.id;
  try {
    const bookings = await Booking.find({ customerId }).populate("serviceId").populate("providerId");
    res.json({ bookings });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch bookings" });
  }
};

// GET BOOKINGS FOR PROVIDER
export const getProviderBookings = async (req, res) => {
  const providerId = req.user.id;
  try {
    const bookings = await Booking.find({ providerId }).populate("serviceId").populate("customerId");
    res.json({ bookings });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch bookings" });
  }
};

// UPDATE BOOKING STATUS
export const updateBookingStatus = async (req, res) => {
  const { bookingId } = req.params;
  const { status } = req.body;

  try {
    const booking = await Booking.findById(bookingId);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    // Optional: validate status transitions
    booking.status = status;
    await booking.save();

    res.json({ message: "Booking status updated", booking });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to update booking" });
  }
};

// VIEW BOOKING
export const getBookingById = async (req, res) => {
  const { bookingId } = req.params;

  try {
    const booking = await Booking.findById(bookingId)
      .populate("serviceId")
      .populate("customerId", "name email phone address")
      .populate("providerId");
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    res.json(booking);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to get booking" });
  }
};



