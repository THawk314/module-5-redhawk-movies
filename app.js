// API KEY = https://www.omdbapi.com/?apikey=544548ff&s=game

const movieListEl = document.querySelector(".movies");


document.getElementById('searchInput').addEventListener('input', function (event) {
  const searchTerm = event.target.value.toLowerCase();
  const listItems = document.querySelector('#movies');

  listItems.forEach(function (item) {
    const itemText = item.textContent.toLowerCase();
    if (itemText.includes(searchTerm)) {
      item.style.display = '.movies'; // show
    } else {
      item.style.display = 'none'; // hide
    }
  });
});


let movies = [];

async function renderMovies(searchTerm = "game") {
  const moviesRes = await fetch(`https://www.omdbapi.com/?apikey=544548ff&s=${searchTerm}`,);
  const moviesData = await moviesRes.json();
  movies = moviesData.Search;
  movieListEl.innerHTML = movies.map((movie) => moviesHTML(movie)).join("");
}

function moviesHTML(movie) {
  return `<div class="movie">
        <img class="movie-card__img" src="${movie.Poster}" alt="${movie.Title}">
        <h2 class="movie-card__title">${movie.Title}</h2>
        <p class="movie-card__year">${movie.Year}</p>
      </div>`;
}

renderMovies();