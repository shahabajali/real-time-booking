import express from "express";
import {
  createBooking,
  updateBookingStatus,
  getBookingsByEmail,
} from "../controllers/booking.controller.js";
import { validateBooking } from "../middleware/validate.middleware.js";

const router = express.Router();

router.post("/", validateBooking, createBooking);
router.patch("/:id/status", updateBookingStatus);
router.get("/", getBookingsByEmail);

export default router;