const bcrypt = require("bcryptjs");
const User = require("./models/user.model.js");
const Movie = require("./models/movie.model.js");
const Theatre = require("./models/theatre.model.js");
const Show = require("./models/show.model.js");

const DEFAULT_USERS = [
  {
    name: "Admin User",
    email: "admin@movie.com",
    password: "admin123",
    role: "admin",
  },
  {
    name: "Test User",
    email: "user@movie.com",
    password: "user123",
    role: "user",
  },
  {
    name: "Theatre Partner",
    email: "partner@movie.com",
    password: "partner123",
    role: "partner",
  },
];

const DEFAULT_MOVIES = [
  {
    title: "Dhurandhar",
    genre: "Action, Thriller",
    duration: 145,
    rating: 7.5,
    description:
      "A hilarious comedy-drama that follows the misadventures of a small-town con artist who finds himself entangled in a web of deception, love, and unexpected friendships.",
    posterPath:
      "https://placehold.co/300x450/1a1a2e/e94560?font=raleway&text=DHURANDHAR%0A%E2%AD%90+7.5%0AAction+%7C+Thriller",
    language: "Hindi",
    releaseDate: new Date("2025-11-14"),
  },
  {
    title: "Pushpa 2: The Rule",
    genre: "Action, Thriller",
    duration: 200,
    rating: 7.2,
    description:
      "Pushpa Raj returns to continue his reign in the red sandalwood smuggling syndicate, facing fiercer enemies and higher stakes in this action-packed sequel.",
    posterPath:
      "https://placehold.co/300x450/2d132c/f5a623?font=raleway&text=PUSHPA+2%0AThe+Rule%0A%E2%AD%90+7.2",
    language: "Telugu",
    releaseDate: new Date("2024-12-05"),
  },
  {
    title: "Stree 2",
    genre: "Horror, Comedy",
    duration: 150,
    rating: 7.8,
    description:
      "The residents of Chanderi face a new supernatural threat as the legend of Stree returns, blending spine-chilling horror with laugh-out-loud comedy.",
    posterPath:
      "https://placehold.co/300x450/0d1b2a/52c41a?font=raleway&text=STREE+2%0A%E2%AD%90+7.8%0AHorror+%7C+Comedy",
    language: "Hindi",
    releaseDate: new Date("2024-08-15"),
  },
  {
    title: "Singham Again",
    genre: "Action, Drama",
    duration: 144,
    rating: 6.5,
    description:
      "Bajirao Singham embarks on a new mission that takes him across borders, fighting corruption and injustice with his signature style and unwavering determination.",
    posterPath:
      "https://placehold.co/300x450/1b1b3a/ff6b35?font=raleway&text=SINGHAM%0AAGAIN%0A%E2%AD%90+6.5",
    language: "Hindi",
    releaseDate: new Date("2024-11-01"),
  },
  {
    title: "Bhool Bhulaiyaa 3",
    genre: "Horror, Comedy",
    duration: 158,
    rating: 6.0,
    description:
      "Rooh Baba returns with more ghostly encounters, tangled mysteries, and hilarious chaos in this spooky threequel that ups the ante on both scares and laughs.",
    posterPath:
      "https://placehold.co/300x450/2a0944/f5c518?font=raleway&text=BHOOL%0ABHULAIYAA+3%0A%E2%AD%90+6.0",
    language: "Hindi",
    releaseDate: new Date("2024-11-01"),
  },
];

const DEFAULT_THEATRE = {
  name: "Vega City Mall Cinemas",
  address: "Vega City Mall, Bannerghatta Road, Bangalore, Karnataka 560076",
  email: "partner@movie.com",
  phone: "9876543210",
  isActive: true, // Pre-approved by admin
};

// Shows will be created for today and the next 3 days
function getUpcomingDates(count) {
  const dates = [];
  const today = new Date();
  for (let i = 0; i < count; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() + i);
    d.setHours(0, 0, 0, 0);
    dates.push(d);
  }
  return dates;
}

const SHOW_TIMES = ["10:00", "14:00", "18:00", "21:30"];

async function seedDefaultUsers() {
  try {
    // --- Seed Users ---
    const createdUsers = {};
    for (const userData of DEFAULT_USERS) {
      let user = await User.findOne({ email: userData.email });
      if (!user) {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = bcrypt.hashSync(userData.password, salt);
        user = await User.create({
          name: userData.name,
          email: userData.email,
          password: hashedPassword,
          role: userData.role,
        });
        console.log(`  Created default ${userData.role}: ${userData.email}`);
      }
      createdUsers[userData.role] = user;
    }

    // --- Seed Movies ---
    const movieCount = await Movie.countDocuments();
    let movies = [];
    if (movieCount === 0) {
      movies = await Movie.insertMany(DEFAULT_MOVIES);
      console.log(`  Created ${movies.length} default movies`);
    } else {
      movies = await Movie.find();
    }

    // --- Seed Theatre ---
    let theatre = await Theatre.findOne({ name: DEFAULT_THEATRE.name });
    if (!theatre && createdUsers["partner"]) {
      theatre = await Theatre.create({
        ...DEFAULT_THEATRE,
        owner: createdUsers["partner"]._id,
      });
      console.log(`  Created default theatre: ${theatre.name}`);
    }

    // --- Seed Shows (for each movie, each date, 2 showtimes) ---
    if (theatre) {
      const showCount = await Show.countDocuments();
      if (showCount === 0) {
        const dates = getUpcomingDates(4); // today + 3 days
        const showsToCreate = [];

        for (const movie of movies) {
          for (const date of dates) {
            // Pick 2 random show times per movie per day
            const times = SHOW_TIMES.sort(() => 0.5 - Math.random()).slice(0, 2);
            for (const time of times) {
              showsToCreate.push({
                name: `${movie.title} - ${time}`,
                date: date,
                time: time,
                totalSeats: 60,
                bookedSeats: [],
                ticketPrice: 250,
                movie: movie._id,
                theatre: theatre._id,
              });
            }
          }
        }

        await Show.insertMany(showsToCreate);
        console.log(`  Created ${showsToCreate.length} default shows across ${dates.length} days`);
      }
    }
  } catch (error) {
    console.error("Error seeding default data:", error.message);
  }
}

module.exports = seedDefaultUsers;
