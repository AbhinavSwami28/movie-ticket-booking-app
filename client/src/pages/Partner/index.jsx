import React from "react";
import { Tabs, Alert } from "antd";
import TheatreListPartner from "./TheatreListPartner";
import Navbar from "../../components/Navbar";

const Partner = () => {
  const items = [
    {
      key: "1",
      label: "My Theatres",
      children: <TheatreListPartner />,
    },
  ];
  return (
    <div>
      <Navbar />
      <div style={{ padding: "24px" }}>
        <Alert
          message="Partner Dashboard"
          description={
            <>
              <strong>Step 1:</strong> Register your theatre using the "Add theatre" button below.
              <br />
              <strong>Step 2:</strong> Wait for admin approval — new theatres start as{" "}
              <em>"Pending / Blocked"</em> and need to be verified by the platform admin.
              This may take some time as the admin reviews your details.
              <br />
              <strong>Step 3:</strong> Once approved (status shows "Approved"), click the{" "}
              <strong>+ Shows</strong> button to create showtimes — select a movie, date, time,
              ticket price, and seat count.
              <br />
              <br />
              <em>
                Customers will see your shows when they browse movies. Demo admin login
                to approve theatres: <strong>admin@movie.com / admin123</strong>
              </em>
            </>
          }
          type="info"
          showIcon
          closable
          style={{ marginBottom: 16 }}
        />
        <Tabs items={items} />
      </div>
    </div>
  );
};

export default Partner;
