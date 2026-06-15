const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const authMiddleware = require("./middleware/authMiddleware");

dotenv.config();

const app = express();

app.use(express.json());

// routes
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

const postRoutes = require("./routes/postRoutes");
app.use("/api/posts", postRoutes);
app.get("/", (req, res) => {
  res.send("Social Media Backend is Running 🚀");
});


app.get("/api/profile", authMiddleware, (req, res) => {
  res.json({
    message: "You are logged in!",
    user: req.user
  });
});

const userRoutes = require("./routes/userRoutes");

app.use("/api/users", userRoutes);

// DB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

  app.get("/api/profile", authMiddleware, (req, res) => {
  res.json({
    message: "You are logged in!",
    user: req.user
  });
});



// server start
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});