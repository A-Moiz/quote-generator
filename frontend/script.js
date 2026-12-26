const nextBtn = document.getElementById("next_btn");
const quote = document.getElementById("quote");
const author = document.getElementById("author");

let currentQuote = "";

async function getQuote() {
  let data;
  try {
    do {
      const response = await fetch(
        "https://umlajoq76eevactsherqq6on.trainees.hosting.cyf.academy",
      );
      data = await response.json();
    } while (data.quote === currentQuote);

    currentQuote = data.quote;
    quote.textContent = data.quote;
    author.textContent = `- ${data.author}`;
  } catch {
    quote.textContent = `Unable to load quote`;
    author.textContent = `Unable to load author`;
  }
}

getQuote();
nextBtn.addEventListener("click", getQuote);
