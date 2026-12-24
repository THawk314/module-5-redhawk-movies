// API KEY = https://www.omdbapi.com/?apikey=544548ff&s=game

const movieListEl = document.querySelector(".movies");

document
  .getElementById("searchInput")
  .addEventListener("input", function (event) {
    const searchTerm = event.target.value.toLowerCase();
    const listItems = document.querySelectorAll(".movie");

    listItems.forEach(function (item) {
      const itemText = item.textContent.toLowerCase();
      if (itemText.includes(searchTerm)) {
        item.style.display = ".movies"; // show
      } else {
        item.style.display = "none"; // hide
      }
    });
  });

let movies = [];

async function renderMovies(event) {
  const key = event?.key;

  // SPINNER

  const spinner = document.querySelector(".movies__loading");

  if (key === "Enter" || !event) {
    const searchTerm = document
      .getElementById("searchInput")
      .value.toLowerCase();

    spinner.style.display = "flex";

    const moviesRes = await fetch(
      `https://www.omdbapi.com/?apikey=544548ff&s=${searchTerm || "fast"}`,
    );
    const moviesData = await moviesRes.json();
    movies = moviesData.Search;
    movieListEl.innerHTML = movies.map((movie) => moviesHTML(movie)).join("");

    spinner.style.display = "none";

    searchInput.value = "";
  }
}

// SORTING

function filterMovies(event) {
  const filter = event.target.value;

  if (filter === "newest") {
    movies.sort((a, b) => parseInt(b.Year) - parseInt(a.Year));
  } else if (filter === "oldest") {
    movies.sort((a, b) => parseInt(a.Year) - parseInt(b.Year));
  } else if (filter === "type") {
    const order = { movie: 1, series: 2, game: 3 };
    movies.sort((a, b) => order[a.Type] - order[b.Type]);
  }

  movieListEl.innerHTML = movies.map((movie) => moviesHTML(movie)).join("");
}

function moviesHTML(movie) {
  return `<div class="movie">
        ${
          movie.Poster === "N/A"
            ? `<div class="movie-card__poster-placeholder">
       Movie Poster Not Available
     </div>`
            : `<img class="movie-card__img" src="${movie.Poster}" alt="${movie.Title}" onerror="this.outerHTML='<div class=movie-card__poster-placeholder>Movie Poster Not Available</div>'">`
        }
        <h2 class="movie-card__title">${movie.Title}</h2>
        <p class="movie-card__year">${movie.Year}</p>
        <h4 class="movie-card__type">${movie.Type}</h4>
      </div>`;
}

renderMovies();
