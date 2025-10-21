"use strict";
const dotenv = require("dotenv");
dotenv.config();
const https = require("https");
const express = require("express");
const helmet = require("helmet");
const fs = require("fs");
const path = require("path");
const session = require("express-session");
const authController = require("./www/controllers/authController");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(helmet());

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "www", "views"));
app.use(express.static(path.join(__dirname, "www/public")));

app.use(
  session({
    secret: process.env.SESSION_SECRET || "supersecretkey",
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 2 * 60 * 60 * 1000 }, // 2 hours
  })
);

// Routes
app.use("/", require("./www/routes/authRoutes"));
app.use("/recipe", require("./www/routes/recipeRoutes"));
app.use("/review", require("./www/routes/reviewRoutes"));
app.use("/", require("./www/routes/indexRoutes"));
app.use("/admin", authController.requireAuth, require("./www/routes/adminRoutes"));

// Start HTTPS server
if (require.main === module) {
  try {
    const sslOptions = {
      key: fs.readFileSync("key.pem"),
      cert: fs.readFileSync("cert.crt"),
    };
    https.createServer(sslOptions, app).listen(3002, () => {
      console.log(`HTTPS server running on port 3002`);
    });
  } catch (error) {
    console.log(error);
  }
}

module.exports = { app };
