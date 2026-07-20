// index.js
// This is the starting point of my app. It sets up Express,
// tells it to use EJS for the pages, and connects my routes file.

const express = require("express");
const path = require("path");
const deckRoutes = require("./routes/deckRoutes");

const app = express();
const PORT = 3000;

// I'm using EJS so I can put JavaScript values inside my HTML
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// This lets the browser load my CSS file from the public folder
app.use(express.static(path.join(__dirname, "public")));

// All my game routes are in routes/deckRoutes.js
app.use("/", deckRoutes);

// If someone goes to a page that doesn't exist, show a simple message
app.use((req, res) => {
  res.status(404).render("error", {
    message: "That page doesn't exist.",
  });
});

app.listen(PORT, () => {
  console.log(`Deck Duel is running! Open http://localhost:${PORT} in your browser.`);
});
