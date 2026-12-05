
const games = [
  {
    name: "2048",
    category: "Puzzle",
    url: "https://play2048.co/"
  },
  {
    name: "Cookie Clicker",
    category: "Clicker",
    url: "https://orteil.dashnet.org/cookieclicker/"
  }
];

const container = document.getElementById("games");
const search = document.getElementById("search");

function displayGames(filter = "") {
  container.innerHTML = "";

  games
    .filter(game =>
      game.name.toLowerCase().includes(filter.toLowerCase())
    )
    .forEach(game => {
      const card = document.createElement("a");
      card.className = "game";
      card.href = game.url;
      card.target = "_blank";
      card.rel = "noopener noreferrer";

      const title = document.createElement("h3");
      title.textContent = game.name;

      const category = document.createElement("p");
      category.textContent = game.category;

      card.append(title, category);
      container.appendChild(card);
    });
}

search.addEventListener("input", () => {
  displayGames(search.value);
});

displayGames();
