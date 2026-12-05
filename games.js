
/* =========================
   GN GAMES - GAME LIBRARY
========================= */

const games = [
  {
    name: "2048",
    category: "Puzzle",
    icon: "🔢",
    description: "Combine numbers and reach 2048!",
    url: "https://play2048.co/"
  },

  {
    name: "Cookie Clicker",
    category: "Clicker",
    icon: "🍪",
    description: "Bake cookies and build your empire!",
    url: "https://orteil.dashnet.org/cookieclicker/"
  }
];

/* =========================
   PAGE ELEMENTS
========================= */

const container = document.getElementById("gamesList");
const search = document.getElementById("search");
const categoryFilter = document.getElementById("categoryFilter");
const gameCount = document.getElementById("gameCount");
const noResults = document.getElementById("noResults");

/* =========================
   DISPLAY GAMES
========================= */

function displayGames() {
  const searchValue = search.value.toLowerCase().trim();
  const selectedCategory = categoryFilter.value;

  container.innerHTML = "";

  const filteredGames = games.filter(game => {
    const matchesSearch =
      game.name.toLowerCase().includes(searchValue) ||
      game.category.toLowerCase().includes(searchValue);

    const matchesCategory =
      selectedCategory === "All" ||
      game.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  gameCount.textContent =
    filteredGames.length +
    (filteredGames.length === 1 ? " Game" : " Games");

  noResults.hidden = filteredGames.length !== 0;

  filteredGames.forEach(game => {
    const card = document.createElement("a");

    card.className = "game";
    card.href = game.url;
    card.target = "_blank";
    card.rel = "noopener noreferrer";

    const icon = document.createElement("div");
    icon.className = "game-icon";
    icon.textContent = game.icon;

    const title = document.createElement("h3");
    title.textContent = game.name;

    const description = document.createElement("p");
    description.textContent = game.description;

    const bottom = document.createElement("div");
    bottom.className = "game-bottom";

    const category = document.createElement("span");
    category.className = "game-category";
    category.textContent = game.category;

    const play = document.createElement("span");
    play.className = "play-label";
    play.textContent = "PLAY →";

    bottom.append(category, play);

    card.append(icon, title, description, bottom);

    container.appendChild(card);
  });
}

/* =========================
   SEARCH AND FILTERS
========================= */

search.addEventListener("input", displayGames);

categoryFilter.addEventListener("change", displayGames);

/* =========================
   INITIALIZE
========================= */

displayGames();
