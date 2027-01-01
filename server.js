require("dotenv").config();

const express = require("express");
const pool = require("./config/db");
const profileRoutes = require("./routes/profileRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/api/profiles", profileRoutes);

// If a route does not exist
app.use((req, res, next) => {
  const error = new Error("Route not found");
  error.status = 404;
  next(error);
});

// Central error handler must be last
app.use(errorHandler);

async function startServer() {
  try {
    const result = await pool.query(
      "SELECT current_database() AS db"
    );

    if (result.rows[0].db !== "portfolio_db") {
      throw new Error("Wrong database selected");
    }

    console.log("Connected to portfolio_db");
    app.listen(PORT, () => {
      console.log(`Server is running: http://localhost:${PORT}`);
    });
  } catch (error) {
    console.log("Database connection failed. Check your .env settings.");
    process.exit(1);
  }
}

startServer();