// routes/deckRoutes.js
// All the routes for my card game. I'm using the Deck of Cards API
// (https://deckofcardsapi.com) to actually create the deck and draw cards.
// I don't need an API key for this one which made it easy to start with.

const express = require("express");
const router = express.Router();
const axios = require("axios");
const cardValue = require("../utils/cardValue");

const API_BASE = "https://deckofcardsapi.com/api/deck";

// GET / -> just the home/start page
router.get("/", (req, res) => {
  res.render("index");
});

// GET /new-game -> asks the API for a brand new shuffled deck,
// then sends the player straight to the first draw.
router.get("/new-game", async (req, res) => {
  try {
    // this is the endpoint that gives me a new shuffled deck
    const response = await axios.get(`${API_BASE}/new/shuffle/?deck_count=1`);
    const deckId = response.data.deck_id;

    // I pass the deck_id along in the URL so I don't need a database
    // or sessions just to remember which deck we're using
    res.redirect(`/draw?deck_id=${deckId}`);
  } catch (err) {
    console.log("Error creating a new deck:", err.message);
    res.status(500).render("error", {
      message: "Couldn't start a new game right now. The card API might be down, try again in a bit.",
    });
  }
});

// GET /draw -> draws 2 cards (one for me, one for the "dealer")
// and figures out who wins this round.
router.get("/draw", async (req, res) => {
  const deckId = req.query.deck_id;

  // if there's no deck_id in the URL, something went wrong
  if (!deckId) {
    return res.status(400).render("error", {
      message: "No deck found. Please start a new game.",
    });
  }

  try {
    const drawUrl = `${API_BASE}/${deckId}/draw/?count=2`;
    const response = await axios.get(drawUrl);

    // the API sends back success: false instead of an error code
    // when something is wrong with the deck (like it ran out of cards)
    if (!response.data.success) {
      return res.status(400).render("error", {
        message: "This deck is out of cards! Start a new game to keep playing.",
      });
    }

    const [myCard, dealerCard] = response.data.cards;
    const remaining = response.data.remaining;

    // basic game logic - compare the two card values
    let result;
    if (cardValue(myCard.value) > cardValue(dealerCard.value)) {
      result = "You win this round!";
    } else if (cardValue(myCard.value) < cardValue(dealerCard.value)) {
      result = "Dealer wins this round.";
    } else {
      result = "It's a tie!";
    }

    res.render("game", {
      myCard,
      dealerCard,
      result,
      remaining,
      deckId,
    });
  } catch (err) {
    console.log("Error drawing cards:", err.message);
    res.status(500).render("error", {
      message: "Something went wrong drawing cards. Please try starting a new game.",
    });
  }
});

module.exports = router;
