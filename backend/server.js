const PORT = 5000;
const app = require("./app");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config({ path: "./config.env" }); // This loads the variables from .env into process.env

const mongoose = require("mongoose");

// Database connection string
const db = process.env.DATABASE_CONNECTION_STRING.replace(
  "<password>",
  process.env.DATABASE_PASSWORD
);

// Connect to the database
mongoose
  .connect(db)
  .then(() => {
    console.log("Database connected successfully");
  })
  .catch((err) => {
    console.error("Not able to connect with database", err);
  });

// Use CORS middleware
app.use(
  cors({
    origin: "http://localhost:3000", // Allow React app's URL
    methods: ["GET", "POST", "PUT", "DELETE"], // Allow the required methods
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true, // Allow cookies to be sent with the request
  })
);

// Start the server
app.listen(PORT, () => {
  console.log(`App running on port ${PORT}`);
});
