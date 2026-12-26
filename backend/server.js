import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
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

function randomQuote() {
  const index = Math.floor(Math.random() * quotes.length);
  return quotes[index];
}

app.get("/", (req, res) => {
  const quote = randomQuote();
  res.send(quote);
});

app.post("/", (req, res) => {
  const bodyBytes = [];
  req.on("data", (chunk) => bodyBytes.push(...chunk));
  req.on("end", () => {
    const bodyString = String.fromCharCode(...bodyBytes);
    let body;
    try {
      body = JSON.parse(bodyString);
    } catch (error) {
      console.error(`Failed to parse body ${bodyString} as JSON: ${error}`);
      res.status(400).send("Expected body to be JSON.");
      return;
    }
    if (typeof body != "object" || !("quote" in body) || !("author" in body)) {
      console.error(
        `Failed to extract quote and author from post body: ${bodyString}`,
      );
      res
        .status(400)
        .send(
          "Expected body to be a JSON object containing keys quote and author.",
        );
      return;
    }
    quotes.push({
      quote: body.quote,
      author: body.author,
    });
    res.send("ok");
  });
});

app.listen(port, () => {
  console.error(`Quote server listening on port ${port}`);
});
