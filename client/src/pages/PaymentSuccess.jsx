import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Card, Typography, Button, Space } from "antd";
import { CheckCircleOutlined, CloseCircleOutlined } from "@ant-design/icons";

const { Title, Text } = Typography;

function PaymentSuccess() {
  const location = useLocation();
  const navigate = useNavigate();
  const booking = location.state?.booking;

  return (
    <div style={{ padding: 50, maxWidth: 600, margin: "0 auto" }}>
      <Card>
        {booking ? (
          <div style={{ textAlign: "center" }}>
            <CheckCircleOutlined
              style={{ fontSize: 64, color: "#52c41a", marginBottom: 20 }}
            />
            <Title level={2} style={{ color: "#52c41a" }}>
              Payment Successful!
            </Title>
            <Text style={{ fontSize: 16, display: "block", marginBottom: 20 }}>
              Your booking has been confirmed.
            </Text>
            <div
              style={{
                textAlign: "left",
                marginBottom: 20,
                padding: 20,
                backgroundColor: "#f5f5f5",
                borderRadius: 8,
              }}
            >
              <Text strong>Seats: </Text>
              <Text>{booking.seats.sort((a, b) => a - b).join(", ")}</Text>
              <br />
              <Text strong>Total Amount: </Text>
              <Text>₹{booking.totalAmount}</Text>
            </div>
            <Space>
              <Button
                type="primary"
                size="large"
                onClick={() => navigate("/my-bookings")}
              >
                View My Bookings
              </Button>
              <Button size="large" onClick={() => navigate("/home")}>
                Go to Home
              </Button>
            </Space>
          </div>
        ) : (
          <div style={{ textAlign: "center" }}>
            <CloseCircleOutlined
              style={{ fontSize: 64, color: "#ff4d4f", marginBottom: 20 }}
            />
            <Title level={2} style={{ color: "#ff4d4f" }}>
              Something Went Wrong
            </Title>
            <Text style={{ fontSize: 16, display: "block", marginBottom: 20 }}>
              We couldn't find your booking details. Please check your bookings
              or try again.
            </Text>
            <Space>
              <Button
                type="primary"
                size="large"
                onClick={() => navigate("/my-bookings")}
              >
                Check My Bookings
              </Button>
              <Button size="large" onClick={() => navigate("/home")}>
                Go to Home
              </Button>
            </Space>
          </div>
        )}
      </Card>
    </div>
  );
}

export default PaymentSuccess;
