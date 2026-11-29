// handles creating and managing the deck of cards

export function createDeck() {
  const suits = ["Hearts", "Diamonds", "Clubs", "Spades"];
  const values = [
    "Ace", "2", "3", "4", "5", "6", "7", 
    "8", "9", "10", "Jack", "Queen", "King"
  ];
  const deck = [];

  for (const suit of suits) {
    for (const value of values) {
      deck.push({ value, suit });
    }
  }
  return deck;
}

export function shuffleDeck(deck) {
    // Fisher-Yates shuffle algorithm
    const shuffledDeck = [...deck];
    for (let i = shuffledDeck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledDeck[i], shuffledDeck[j]] = [shuffledDeck[j], shuffledDeck[i]];
    }
    return shuffledDeck;
}

export function dealCard(deck) {
    return deck.pop();
}