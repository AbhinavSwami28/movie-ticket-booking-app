const express = require("express");
const dotEnv = require("dotenv");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const dbConfig = require("./dbConfig.js");
const rateLimit = require('express-rate-limit');

dotEnv.config();
const app = express();
dbConfig.connectDb();

const userRoutes = require("./routes/user.route.js");
const movieRoutes = require("./routes/movie.route.js");
const theatreRoutes = require("./routes/theatre.route.js");
const showRoutes = require("./routes/show.route.js");
const bookingRoutes = require("./routes/booking.route.js");


const limiter = rateLimit({
	windowMs: 15 * 60 * 1000, // 15 minutes
	limit: 100, // Limit each IP to 100 requests per `window` (here, per 15 minutes).
  message: "Too many requests, please try again later.",
})

app.use(limiter);
app.use(express.json());

// Custom NoSQL injection sanitizer (express-mongo-sanitize is incompatible with Express 5)
// Strips keys starting with '$' or containing '.' from req.body and req.params
function sanitize(obj) {
  if (obj && typeof obj === "object") {
    for (const key of Object.keys(obj)) {
      if (key.startsWith("$") || key.includes(".")) {
        delete obj[key];
      } else if (typeof obj[key] === "object") {
        sanitize(obj[key]);
      }
    }
  }
  return obj;
}

app.use((req, res, next) => {
  if (req.body) sanitize(req.body);
  if (req.params) sanitize(req.params);
  next();
});

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(cookieParser());

app.use("/api/auth", userRoutes);
app.use("/api/movie", movieRoutes);
app.use("/api/theatre", theatreRoutes);
app.use("/api/shows", showRoutes);
app.use("/api/booking", bookingRoutes);

app.listen(8001, () => {
  console.log("Server started..");
});
