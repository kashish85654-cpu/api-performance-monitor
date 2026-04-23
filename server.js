const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// middleware
app.use(cors());
app.use(express.json());

/* =========================
   API PERFORMANCE LOGGER
========================= */
app.use((req, res, next) => {
  const start = Date.now();

  res.on("finish", () => {
    const timeTaken = Date.now() - start;
    console.log(`${req.method} ${req.url} - ${timeTaken}ms`);
  });

  next();
});

/* =========================
   ROUTES
========================= */

// home route
app.get("/", (req, res) => {
  res.send("Server chal raha hai 🚀");
});

// sample APIs
app.get("/api/users", (req, res) => {
  res.json({ message: "Users API working" });
});

app.get("/api/products", (req, res) => {
  res.json({ message: "Products API working" });
});

/* =========================
   DATABASE CONNECTION
========================= */

mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("Mongo Error:", err));

/* =========================
   SERVER START
========================= */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});