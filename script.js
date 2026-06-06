async function getQuote(){

  const quoteText = document.getElementById("quote");
  const authorText = document.getElementById("author");

  try {

    quoteText.innerText = "Loading...";
    authorText.innerText = "";

    const response = await fetch("https://dummyjson.com/quotes/random");

    const data = await response.json();

    quoteText.innerText = `"${data.quote}"`;
    authorText.innerText = `- ${data.author}`;

  } catch (error) {

    quoteText.innerText = "Failed to load quote 😢";
    authorText.innerText = "";

    console.log(error);
  }
}

function copyQuote(){

  const quote = document.getElementById("quote").innerText;
  const author = document.getElementById("author").innerText;

  navigator.clipboard.writeText(quote + " " + author);

  alert("Quote copied!");
}