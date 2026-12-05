
const games = [
  {
    name: "2048",
    category: "Puzzle",
    icon: "🔢",
    description: "Combine tiles and reach 2048.",
    url: "https://play2048.co/"
  },
  {
    name: "Cookie Clicker",
    category: "Clicker",
    icon: "🍪",
    description: "Bake cookies and build an empire.",
    url: "https://orteil.dashnet.org/cookieclicker/"
  }
];

const container = document.getElementById("game-list");
const search = document.getElementById("search");
const count = document.getElementById("game-count");
const categoryButtons = document.querySelectorAll(".category");

let selectedCategory = "All";

function displayGames() {
  const query = search.value.toLowerCase();

  const filtered = games.filter(game => {
    const matchesSearch =
      game.name.toLowerCase().includes(query) ||
      game.category.toLowerCase().includes(query);

    const matchesCategory =
      selectedCategory === "All" ||
      game.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  container.innerHTML = "";
  count.textContent = `${filtered.length} GAMES`;

  if (filtered.length === 0) {
    container.innerHTML =
      '<p class="empty">No games found. Try another search!</p>';
    return;
  }

  filtered.forEach(game => {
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

    const category = document.createElement("p");
    category.textContent = game.category;

    const play = document.createElement("span");
    play.className = "play-label";
    play.textContent = "PLAY NOW →";

    card.append(icon, title, description, category, play);
    container.appendChild(card);
  });
}

search.addEventListener("input", displayGames);

categoryButtons.forEach(button => {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.category;

    categoryButtons.forEach(item =>
      item.classList.remove("active")
    );

    button.classList.add("active");
    displayGames();
  });
});

displayGames();
