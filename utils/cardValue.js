// utils/cardValue.js
// Small helper function that turns a card's "value" text (like "KING"
// or "7") into a number so I can compare two cards to see which is higher.

function cardValue(value) {
  // Face cards and Ace need to be converted to numbers manually
  if (value === "ACE") return 14; // I'm making Ace the highest card
  if (value === "KING") return 13;
  if (value === "QUEEN") return 12;
  if (value === "JACK") return 11;

  // Everything else (2-10) is already a number, just written as text
  return parseInt(value, 10);
}

module.exports = cardValue;
