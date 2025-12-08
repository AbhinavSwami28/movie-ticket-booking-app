const express = require("express");
const crypto = require("crypto");
const Razorpay = require("razorpay");
const Booking = require("../models/booking.model.js");
const Show = require("../models/show.model.js");
const isAuth = require("../middlewares/authMiddleware.js");
const { requireUser } = require("../middlewares/roleMiddleware.js");

const bookingRouter = express.Router();

// Initialize Razorpay instance
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Helper function to complete a booking after payment verification
async function completeBooking(booking, paymentId) {
  // Check if already completed
  if (booking.status === "completed") {
    return { success: true, message: "Booking already confirmed", booking };
  }

  // Check if seats are still available
  const show = await Show.findById(booking.show);
  if (!show) {
    booking.status = "failed";
    await booking.save();
    return { success: false, message: "Show not found", booking };
  }

  // Check if any of the selected seats are already booked
  const conflictingSeats = booking.seats.filter((seat) =>
    show.bookedSeats.includes(seat)
  );

  if (conflictingSeats.length > 0) {
    booking.status = "failed";
    await booking.save();
    return {
      success: false,
      message: `Seats ${conflictingSeats.join(", ")} are already booked`,
      booking,
    };
  }

  // Update booking
  booking.razorpayPaymentId = paymentId;
  booking.status = "completed";
  await booking.save();

  // Update show's bookedSeats array
  show.bookedSeats = [...show.bookedSeats, ...booking.seats];
  await show.save();

  return { success: true, message: "Booking confirmed", booking };
}

// Create Razorpay order (User only)
bookingRouter.post(
  "/create-order",
  isAuth,
  requireUser,
  async (req, res) => {
    try {
      const { amount, userId, showId, seats, showName } = req.body;

      // Security: Users can only create bookings for themselves
      if (userId !== req.userId) {
        return res.send({
          success: false,
          message: "Access denied. You can only create bookings for yourself.",
        });
      }

      if (!amount || amount <= 0) {
        return res.send({
          success: false,
          message: "Invalid amount",
        });
      }

      // Create a pending booking record
      const booking = new Booking({
        show: showId,
        user: userId,
        seats: seats,
        totalAmount: amount,
        status: "pending",
      });
      await booking.save();

      // Create Razorpay order
      const order = await razorpay.orders.create({
        amount: amount * 100, // Razorpay expects amount in paise
        currency: "INR",
        receipt: `booking_${booking._id}`,
        notes: {
          bookingId: booking._id.toString(),
          showId: showId,
          userId: userId,
          seats: JSON.stringify(seats),
          showName: showName || "Movie Ticket",
        },
      });

      // Update booking with Razorpay order ID
      booking.razorpayOrderId = order.id;
      await booking.save();

      res.send({
        success: true,
        message: "Order created",
        data: {
          orderId: order.id,
          bookingId: booking._id,
          amount: order.amount,
          currency: order.currency,
          keyId: process.env.RAZORPAY_KEY_ID,
        },
      });
    } catch (error) {
      console.error("Error creating Razorpay order:", error);
      res.send({
        success: false,
        message: error.message || "Failed to create order",
      });
    }
  }
);

// Verify Razorpay payment and confirm booking (User only)
bookingRouter.post("/verify-payment", isAuth, requireUser, async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      bookingId,
    } = req.body;

    // Verify the payment signature using HMAC SHA256
    const generatedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (generatedSignature !== razorpay_signature) {
      // Signature mismatch — payment may be tampered
      const booking = await Booking.findById(bookingId);
      if (booking) {
        booking.status = "failed";
        await booking.save();
      }
      return res.send({
        success: false,
        message: "Payment verification failed — invalid signature",
      });
    }

    // Signature verified — find and complete the booking
    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.send({
        success: false,
        message: "Booking not found",
      });
    }

    // Complete the booking
    const result = await completeBooking(booking, razorpay_payment_id);

    if (!result.success) {
      return res.send({
        success: false,
        message: result.message,
      });
    }

    // Populate booking data before sending response
    const populatedBooking = await Booking.findById(booking._id)
      .populate("show")
      .populate({
        path: "show",
        populate: [{ path: "movie" }, { path: "theatre" }],
      });

    res.send({
      success: true,
      message: "Payment verified and booking confirmed!",
      data: populatedBooking,
    });
  } catch (error) {
    console.error("Error verifying payment:", error);
    res.send({
      success: false,
      message: error.message || "Failed to verify payment",
    });
  }
});

// Get user bookings (Authenticated - users can see their own)
bookingRouter.post("/get-user-bookings", isAuth, async (req, res) => {
  try {
    const { userId } = req.body;
    const authenticatedUserId = req.userId;

    // Security: Users can only see their own bookings, Admins can see any
    if (req.userRole === "user" && userId !== authenticatedUserId) {
      return res.send({
        success: false,
        message: "Access denied. You can only view your own bookings.",
      });
    }

    const bookings = await Booking.find({ user: userId })
      .populate("show")
      .populate({
        path: "show",
        populate: [{ path: "movie" }, { path: "theatre" }],
      })
      .sort({ createdAt: -1 });

    res.send({
      success: true,
      message: "Bookings fetched successfully",
      data: bookings,
    });
  } catch (error) {
    console.error("Error fetching bookings:", error);
    res.send({
      success: false,
      message: error.message || "Failed to fetch bookings",
    });
  }
});

module.exports = bookingRouter;
