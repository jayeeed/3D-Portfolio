// libs
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
require("dotenv").config();

// app init
const app = express();
const port = process.env.PORT;

// Vercel sits in front as one proxy; needed for per-visitor rate limits
app.set("trust proxy", 1);

// middleware
app.use(bodyParser.json());

// cors
app.use(
  cors({
    origin: [process.env.CLIENT],
    methods: ["GET", "POST", "DELETE", "PUT", "OPTIONS", "PATCH"],
  })
);

// routes
const emailRoutes = require("./src/routes/emailRoutes");
const welcomeRoutes = require("./src/routes/welcomeRoutes");
const chatRoute = require("./src/routes/chatRoutes");

app.use(emailRoutes);
app.use(welcomeRoutes);
app.use(chatRoute);

// listener
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
