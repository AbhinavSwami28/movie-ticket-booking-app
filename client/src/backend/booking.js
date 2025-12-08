import axios from "axios";
import { API_BASE_URL } from "./config.js";

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

// Create Razorpay order
export const createOrder = async (orderData) => {
  try {
    const response = await api.post("/api/booking/create-order", orderData);
    return response.data;
  } catch (error) {
    console.error("Error creating order:", error);
    return {
      success: false,
      message:
        error.response?.data?.message ||
        error.message ||
        "Failed to create order",
    };
  }
};

// Verify Razorpay payment
export const verifyPayment = async (paymentData) => {
  try {
    const response = await api.post(
      "/api/booking/verify-payment",
      paymentData
    );
    return response.data;
  } catch (error) {
    console.error("Error verifying payment:", error);
    return {
      success: false,
      message:
        error.response?.data?.message ||
        error.message ||
        "Failed to verify payment",
    };
  }
};

// Get user bookings
export const getUserBookings = async (userId) => {
  try {
    const response = await api.post("/api/booking/get-user-bookings", {
      userId,
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching bookings:", error);
    return {
      success: false,
      message:
        error.response?.data?.message ||
        error.message ||
        "Failed to fetch bookings",
      data: [],
    };
  }
};
