const grid = document.getElementById("moviesGrid");
const search = document.getElementById("searchInput");
const buttons = document.querySelectorAll(".filter-btn");
const sort = document.getElementById("sortSelect");
const modal = document.getElementById("modalBackdrop");
const modalContent = document.getElementById("modalContent");
const closeBtn = document.getElementById("modalClose");
const toast = document.getElementById("toast");

let currentGenre = "All";

function render(list) {
  grid.innerHTML = "";

  list.forEach(m => {
    const card = document.createElement("div");
    card.className = "movie-card";

    card.innerHTML = `
      <img src="${m.img}">
      <h3>${m.title}</h3>
      <p>${m.genre} | ${m.year}</p>
      <p>⭐ ${m.rating}</p>
    `;

    card.onclick = () => openModal(m);

    grid.appendChild(card);
  });

  document.getElementById("resultsCount").innerText = `(${list.length})`;
}

function openModal(movie) {
  modal.style.display = "flex";

  modalContent.innerHTML = `
    <h2>${movie.title}</h2>
    <img src="${movie.img}" width="100%">
    <p>${movie.genre} | ${movie.year}</p>
    <p>Rating: ⭐ ${movie.rating}</p>
    <button onclick="rateMovie()">Rate ⭐</button>
  `;
}

closeBtn.onclick = () => modal.style.display = "none";

function rateMovie() {
  toast.innerText = "Rating submitted!";
  toast.style.display = "block";

  setTimeout(() => {
    toast.style.display = "none";
  }, 2000);
}

search.addEventListener("input", filterMovies);

buttons.forEach(btn => {
  btn.onclick = () => {
    document.querySelector(".active").classList.remove("active");
    btn.classList.add("active");
    currentGenre = btn.dataset.genre;
    filterMovies();
  };
});

sort.addEventListener("change", filterMovies);

function filterMovies() {
  let list = movies.filter(m =>
    m.title.toLowerCase().includes(search.value.toLowerCase())
  );

  if (currentGenre !== "All") {
    list = list.filter(m => m.genre === currentGenre);
  }

  if (sort.value === "rating") {
    list.sort((a,b)=>b.rating-a.rating);
  }

  render(list);
}

render(movies);