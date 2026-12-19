import express from "express";

const app = express();
const port = 3000;

const quotes = [
  {
    quote:
      "Kids who have never seen peace and kids who have never seen war have different values!",
    author: "Donquixote Doflamingo",
  },
  {
    quote:
      "I've set myself to become the King of Pirates... and if I die trying... then at least I tried.",
    author: "Monkey D. Luffy",
  },
  {
    quote:
      "What good is owning the world's wealth without friends to share it?",
    author: "Nami",
  },
  {
    quote: "I'll do what you can't do, and you do what I can't do.",
    author: "Sanji",
  },
  {
    quote: "A man dies when he is forgotten!",
    author: "Dr. Hiriluk",
  },
  {
    quote: "Scars on the back are a swordsman's shame.",
    author: "Roronoa Zoro",
  },
  {
    quote: "If you don't take risk, you can't create a future.",
    author: "Monkey D. Luffy",
  },
  {
    quote: "No matter how deep the night, it always turns to day eventually.",
    author: "Brook",
  },
];

function pickRandomQuote() {
  const index = Math.floor(Math.random() * quotes.length);
  return quotes[index];
}

app.get("/", (req, res) => {
  console.error("Received a request for a quote");
  const quote = pickRandomQuote();
  res.send(`"${quote.quote}" -${quote.author}`);
});

app.listen(port, () => {
  console.error(`Quote server listening on port ${port}`);
});
