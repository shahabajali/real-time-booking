import { body, validationResult } from "express-validator";

export const validateBooking = [
  body("expert").notEmpty(),
  body("name").notEmpty(),
  body("email").isEmail(),
  body("phone").isLength({ min: 10 }),
  body("date").notEmpty(),
  body("timeSlot").notEmpty(),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    next();
  },
];