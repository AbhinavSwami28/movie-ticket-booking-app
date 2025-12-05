import React from "react";
import MovieList from "./MovieList";
import TheatreList from "./TheatreList";
import { Tabs, Alert } from "antd";
import Navbar from "../../components/Navbar";

const Admin = () => {
  const items = [
    {
      key: "1",
      label: "Movies",
      children: <MovieList />,
    },
    {
      key: "2",
      label: "Theatres",
      children: <TheatreList />,
    },
  ];
  return (
    <div>
      <Navbar />
      <div style={{ padding: "24px" }}>
        <Alert
          message="Welcome, Admin"
          description={
            <>
              <strong>Movies tab:</strong> Add, edit, or remove movies from the platform catalog.
              <br />
              <strong>Theatres tab:</strong> Review and approve partner theatre registrations.
              <br />
              <br />
              <em>
                After adding a movie, ask your theatre partner to create showtimes for it.
                Partners manage shows from their dashboard (link a movie to their theatre
                with date, time, pricing, and seat count). Demo partner login:{" "}
                <strong>partner@movie.com / partner123</strong>
              </em>
            </>
          }
          type="info"
          showIcon
          closable
          style={{ marginBottom: 16 }}
        />
        <Tabs defaultActiveKey="1" items={items} />
      </div>
    </div>
  );
};

export default Admin;
