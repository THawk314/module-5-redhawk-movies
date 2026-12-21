// API KEY = https://www.omdbapi.com/?apikey=544548ff&s=game

const movieListEl = document.querySelector(".movies");

let movies = [];

async function renderMovies(searchTerm = "game") {
  const moviesRes = await fetch(`https://www.omdbapi.com/?apikey=544548ff&s=${searchTerm}`,);
  const moviesData = await moviesRes.json();

  console.log(moviesData);

  movies = moviesData.Search;
  movieListEl.innerHTML = movies.map((movie) => moviesHTML(movie)
).join("");
}

function moviesHTML(movie) {
  return `<div class="movie">
        <img class="movie-card__img" src="${movie.Poster}" alt="${movie.Title}">
        <h2 class="movie-card__title">${movie.Title}</h2>
        <p class="movie-card__year">${movie.Year}</p>
      </div>`;
}

renderMovies();