const animeList = [
  {
    name: "Naruto",
    desc: "Ninja story"
  },
  {
    name: "One Piece",
    desc: "Pirate adventure"
  }
];

const container = document.getElementById("anime-container");

if (container) {
  animeList.forEach(anime => {
    const card = document.createElement("div");
    card.innerHTML = `
      <h2>${anime.name}</h2>
      <p>${anime.desc}</p>
    `;
    container.appendChild(card);
  });
}const search = document.getElementById("search");

if (search) {
  search.addEventListener("input", () => {
    const value = search.value.toLowerCase();
    container.innerHTML = "";

    animeList
      .filter(a => a.name.toLowerCase().includes(value))
      .forEach(anime => {
        const card = document.createElement("div");
        card.innerHTML = `
          <h2>${anime.name}</h2>
          <p>${anime.desc}</p>
        `;
        container.appendChild(card);
      });
  });
}
function getRandomAnime() {
  const random = animeList[Math.floor(Math.random() * animeList.length)];
  alert(random.name);
}