const params = new URLSearchParams(window.location.search);

const movieId = params.get("id");

console.log(movieId);

const movieTitle = document.querySelector("#movie-title");
const movieOverview = document.querySelector("#movie-overview");
const movieRelease = document.querySelector("#movie-release");
const movieRating = document.querySelector("#movie-rating");
const movieRuntime = document.querySelector("#movie-runtime");
const movieHero = document.querySelector(".movie-hero");
const movieGenres = document.querySelector("#movie-genres");
const moviePoster = document.querySelector("#movie-poster");

const streamMovieButton = document.querySelector("#stream-movie-btn");

streamMovieButton.addEventListener("click", function() {
    window.location.href = `watch.html?id=${movieId}`;
});

const API_KEY = "56b864c6c92776df1abf43a322ec9027";
const BASE_URL = "https://api.themoviedb.org/3";

async function getMovieDetails() {

    const response = await fetch(
        `${BASE_URL}/movie/${movieId}?api_key=${API_KEY}`
    );

    const movie = await response.json();

    if (movie.poster_path) {
    moviePoster.src = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;
} else {
    moviePoster.alt = "Poster unavailable";
}

    movieGenres.innerHTML = "";

movie.genres.forEach(function(genre) {

    movieGenres.innerHTML += `
        <span class="genre-tag">${genre.name}</span>
    `;

});

  const videoResponse = await fetch(
    `${BASE_URL}/movie/${movieId}/videos?api_key=${API_KEY}`
);

const videoData = await videoResponse.json();

const trailer = videoData.results.find(function(video) {
    return video.site === "YouTube" &&
           video.type === "Trailer" &&
           video.official === true;
});

const movieTrailer = document.querySelector("#movie-trailer");

if (trailer) {

    movieTrailer.innerHTML = `
       <iframe
    src="https://www.youtube.com/embed/${trailer.key}?origin=${window.location.origin}"
    title="Movie Trailer"
    referrerpolicy="strict-origin-when-cross-origin"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowfullscreen>
</iframe>
    `;

} else {

    movieTrailer.textContent = "No official trailer available.";

}

    movieTitle.textContent = movie.title;

movieOverview.textContent = movie.overview || "No overview available.";

movieRelease.textContent = `Release Date: ${movie.release_date}`;

movieRating.textContent = `Rating: ${movie.vote_average.toFixed(1)}/10`;

movieRuntime.textContent = `Runtime: ${movie.runtime} minutes`;

movieHero.style.backgroundImage = `
    linear-gradient(
        to right,
        rgba(11, 11, 15, 0.95),
        rgba(11, 11, 15, 0.45)
    ),
    url(https://image.tmdb.org/t/p/original${movie.backdrop_path})
`;

    console.log(movie);
}

getMovieDetails();