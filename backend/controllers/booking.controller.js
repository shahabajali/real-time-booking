import Booking from "../models/Booking.js";

export const createBooking = async (req, res, next) => {
  try {
    const { expert, name, email, phone, date, timeSlot, notes } = req.body;

    const booking = await Booking.create({
      expert,
      name,
      email,
      phone,
      date,
      timeSlot,
      notes,
    });

    req.io.emit("slotBooked", { expert, date, timeSlot });

    res.status(201).json({
      success: true,
      message: "Booking Successful",
      booking,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        message: "This slot is already booked",
      });
    }
    next(error);
  }
};

export const updateBookingStatus = async (req, res, next) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    if (!booking)
      return res.status(404).json({ message: "Booking not found" });

    res.json({ success: true, booking });
  } catch (error) {
    next(error);
  }
};

export const getBookingsByEmail = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ email: req.query.email })
      .populate("expert", "name category");

    res.json({ success: true, bookings });
  } catch (error) {
    next(error);
  }
};