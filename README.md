# 🃏 Deck Duel

A simple High Card game I built as my capstone project, using **Express**, **Axios**, and **EJS**, with card data pulled live from the [Deck of Cards API](https://deckofcardsapi.com/) (free, no API key needed).

## How it works
1. Click "Start New Game" — this calls the API to shuffle a brand new deck.
2. The app draws one card for you and one for the dealer.
3. Whoever has the higher card wins the round (Ace is the highest card).
4. Keep clicking "Draw Again" to keep going until the deck runs out of cards, then start a new deck.

## Tech Stack
- Node.js + Express
- Axios (to call the Deck of Cards API)
- EJS (to display the pages)
- Plain CSS (no frameworks)

## Project Structure
```
deckduel/
├── index.js                 # starts the server
├── routes/
│   └── deckRoutes.js        # all my routes + API calls live here
├── utils/
│   └── cardValue.js         # turns card values like "KING" into numbers
├── views/
│   ├── index.ejs            # home / start page
│   ├── game.ejs             # shows the two cards + result
│   └── error.ejs            # shown when something goes wrong
└── public/
    └── css/
        └── style.css
```

## How to run it
1. Install the dependencies:
```
npm i
```
2. Start the server:
```
nodemon index.js
```
(or `node index.js` if you don't have nodemon)

3. Open your browser to:
```
http://localhost:3000
```

## What I learned
- How to call an external API with Axios from inside an Express route
- Passing data between routes without a database (I just pass the `deck_id` through the URL)
- Basic error handling — checking `success: false` from the API and showing a friendly message instead of crashing
- Comparing card values by converting face cards (JACK, QUEEN, KING, ACE) into numbers

## Possible improvements
- Keep score across multiple rounds
- Let the player draw more than 1 card (like Blackjack)
- Add a shuffle button that doesn't start a whole new deck
