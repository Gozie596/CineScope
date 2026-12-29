const movieContainer = document.querySelector(".insert");

const watchlistContainer = document.querySelector(".watchlist-container");

const searchInput = document.querySelector("#search-input");

const searchButton = document.querySelector("#search-btn");
searchButton.addEventListener("click", searchMovies);

const heroSection = document.querySelector(".hero");
const heroTitle = document.querySelector("#hero-title");
const heroDescription = document.querySelector("#hero-description");

const nextMovieButton = document.querySelector("#next-movie");
const prevMovieButton = document.querySelector("#prev-movie");
const heroCounter = document.querySelector("#hero-counter");

const heroButton = document.querySelector("#hero-button");

heroButton.addEventListener("click", function() {

    const selectedMovie = featuredMovies[currentMovieIndex];

    window.location.href = `movie.html?id=${selectedMovie.id}`;

});

const exploreButton = document.querySelector(".hero button");

const continueWatchingContainer = document.querySelector(
    ".continue-watching-container"
);

const genreContainer = document.querySelector("#genre-container");

const API_KEY = "56b864c6c92776df1abf43a322ec9027";

const BASE_URL = "https://api.themoviedb.org/3";

let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];
console.log(watchlist);

async function getTrendingMovies() {

    const response = await fetch(
        `${BASE_URL}/trending/movie/day?api_key=${API_KEY}`
    );

    const data = await response.json();

    movieContainer.innerHTML = "";

data.results.forEach(movie => {

    const poster = movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : "assets/images/no-poster.png";

    const year = movie.release_date
        ? movie.release_date.slice(0, 4)
        : "Unknown year";

    const rating = movie.vote_average
        ? movie.vote_average.toFixed(1)
        : "N/A";

    const description = movie.overview
        ? movie.overview.length > 120
            ? movie.overview.slice(0, 120) + "..."
            : movie.overview
        : "No description available.";

    movieContainer.innerHTML += `
        <div class="movie-card">

            <img
                src="${poster}"
                alt="${movie.title}"
            >

            <div class="movie-card-content">

                <h3>${movie.title}</h3>

                <div class="movie-card-meta">
                    <span>${year}</span>
                    <span>⭐ ${rating}/10</span>
                </div>

                <p>${description}</p>

                <button
                    class="explore-btn"
                    data-id="${movie.id}"
                >
                    Explore Movie
                </button>

                <button
                    class="watchlist-btn"
                    data-id="${movie.id}"
                >
                    Add to Watchlist
                </button>

            </div>

        </div>
    `;

});
    setupExploreButtons();

    setupWatchlistButtons(data.results);


    
 

    console.log(data.results[0].title);
    console.log(data.results[0].overview);
    console.log(data.results[0].poster_path);
    console.log(data.results[0].release_date);

    console.log(data);
}

let featuredMovies = [];
let currentMovieIndex = 0;

async function getFeaturedMovies() {

    const response = await fetch(
        `${BASE_URL}/trending/movie/day?api_key=${API_KEY}`
    );

    const data = await response.json();

    featuredMovies = data.results
        .filter(movie => movie.backdrop_path)
        .slice(0, 10);

    displayFeaturedMovie();

    startAutoSlide();
}

function displayFeaturedMovie() {

    const movie = featuredMovies[currentMovieIndex];

    heroTitle.textContent = movie.title;

    heroDescription.textContent =
        movie.overview || "No description available.";

    heroSection.style.backgroundImage = `
        linear-gradient(
            to right,
            rgba(11, 11, 15, 0.95),
            rgba(11, 11, 15, 0.45)
        ),
        url(https://image.tmdb.org/t/p/original${movie.backdrop_path})
    `;

    heroCounter.textContent =
        `${currentMovieIndex + 1} / ${featuredMovies.length}`;

}

nextMovieButton.addEventListener("click", function() {

    currentMovieIndex++;

    if (currentMovieIndex >= featuredMovies.length) {
        currentMovieIndex = 0;
    }

    displayFeaturedMovie();

});


prevMovieButton.addEventListener("click", function() {

    currentMovieIndex--;

    if (currentMovieIndex < 0) {
        currentMovieIndex = featuredMovies.length - 1;
    }

    displayFeaturedMovie();

});

let autoSlide;

function startAutoSlide() {

    autoSlide = setInterval(function() {

        currentMovieIndex++;

        if (currentMovieIndex >= featuredMovies.length) {
            currentMovieIndex = 0;
        }

        displayFeaturedMovie();

    }, 5000);

}

function stopAutoSlide() {
    clearInterval(autoSlide);
}

heroSection.addEventListener("mouseenter", stopAutoSlide);

heroSection.addEventListener("mouseleave", startAutoSlide);

async function searchMovies() {

    const searchTerm = searchInput.value.trim();

    if (searchTerm === "") {
        alert("Please enter a movie title!");
        return;
    }

    const response = await fetch(
        `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(searchTerm)}`
    );

    const data = await response.json();

   movieContainer.innerHTML = "";

data.results.forEach(movie => {

    const poster = movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : "assets/images/no-poster.png";

    const year = movie.release_date
        ? movie.release_date.slice(0, 4)
        : "Unknown year";

    const rating = movie.vote_average
        ? movie.vote_average.toFixed(1)
        : "N/A";

    const description = movie.overview
        ? movie.overview.length > 120
            ? movie.overview.slice(0, 120) + "..."
            : movie.overview
        : "No description available.";

    movieContainer.innerHTML += `
        <div class="movie-card">

            <img src="${poster}" alt="${movie.title}">

            <div class="movie-card-content">

                <h3>${movie.title}</h3>

                <div class="movie-card-meta">
                    <span>${year}</span>
                    <span>⭐ ${rating}/10</span>
                </div>

                <p>${description}</p>

                <button class="explore-btn" data-id="${movie.id}">
                    Explore Movie
                </button>

                <button class="watchlist-btn" data-id="${movie.id}">
                    Add to Watchlist
                </button>

            </div>

        </div>
    `;

});

  setupExploreButtons();

  setupWatchlistButtons(data.results);

const moviesHeading = document.querySelector("#movie-heading");
const moviesSection = document.querySelector("#movie-section");

moviesHeading.textContent = `Search Results for "${searchTerm}"`;

console.log(moviesSection);

moviesSection.scrollIntoView({
    behavior: "smooth",
    block: "start"
});

}

function displayWatchlist() {

    watchlistContainer.innerHTML = "";

    watchlist.forEach(movie => {

        const poster = movie.poster_path
            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            : "assets/images/no-poster.png";

        const year = movie.release_date
            ? movie.release_date.slice(0, 4)
            : "Unknown year";

        const rating = movie.vote_average
            ? movie.vote_average.toFixed(1)
            : "N/A";

        const description = movie.overview
            ? movie.overview.length > 120
                ? movie.overview.slice(0, 120) + "..."
                : movie.overview
            : "No description available.";

        watchlistContainer.innerHTML += `
            <div class="movie-card">

                <img src="${poster}" alt="${movie.title}">

                <div class="movie-card-content">

                    <h3>${movie.title}</h3>

                    <div class="movie-card-meta">
                        <span>${year}</span>
                        <span>⭐ ${rating}/10</span>
                    </div>

                    <p>${description}</p>

                    <button
                        class="explore-btn"
                        data-id="${movie.id}"
                    >
                        Explore Movie
                    </button>

                    <button
                        class="remove-btn"
                        data-id="${movie.id}"
                    >
                        Remove from Watchlist
                    </button>

                </div>

            </div>
        `;

    });

    const removeButtons = document.querySelectorAll(".remove-btn");

    removeButtons.forEach(button => {

        button.addEventListener("click", function() {

            const movieId = this.dataset.id;

            watchlist = watchlist.filter(movie => movie.id != movieId);

            localStorage.setItem("watchlist", JSON.stringify(watchlist));

            displayWatchlist();

        });

    });

    setupExploreButtons();

}
function setupWatchlistButtons(movies) {

    const watchlistButtons = document.querySelectorAll(".watchlist-btn");

    watchlistButtons.forEach(button => {

        button.addEventListener("click", function() {

            const movieId = this.dataset.id;

            const selectedMovie = movies.find(movie => movie.id == movieId);

            const alreadyAdded = watchlist.some(movie => movie.id == movieId);

            if (alreadyAdded) {
                alert("Movie is already in your watchlist!");
                return;
            }

            watchlist.push(selectedMovie);

            localStorage.setItem("watchlist", JSON.stringify(watchlist));

            displayWatchlist();

        });

    });

}

function setupExploreButtons() {
    const exploreButtons = document.querySelectorAll(".explore-btn");

    exploreButtons.forEach(button => {
        button.addEventListener("click", function() {
            const movieId = this.dataset.id;

            window.location.href = `movie.html?id=${movieId}`;
        });
    });
}


async function displayContinueWatching() {

    continueWatchingContainer.innerHTML = "";

    const progressKeys = Object.keys(localStorage).filter(key =>
        key.startsWith("progress-")
    );

    for (const key of progressKeys) {

        const progress = JSON.parse(localStorage.getItem(key));

        if (!progress || !progress.duration || progress.duration <= 0) {
            continue;
        }

        const percentage = Math.min(
            100,
            Math.floor((progress.currentTime / progress.duration) * 100)
        );

        if (percentage >= 100) {
            continue;
        }

        // Retrieve movie information from TMDB
        const response = await fetch(
            `${BASE_URL}/movie/${progress.movieId}?api_key=${API_KEY}`
        );

        const movie = await response.json();

        continueWatchingContainer.innerHTML += `
            <div class="continue-card">

                <img
                    src="https://image.tmdb.org/t/p/w500${movie.poster_path}"
                    alt="${movie.title}"
                >

                <h3>${movie.title}</h3>

                <div class="progress-bar">
                    <div class="progress-fill"
                         style="width: ${percentage}%">
                    </div>
                </div>

                <p>${percentage}% watched</p>

                <button class="continue-btn" data-id="${progress.movieId}">
                    Continue Watching
                </button>

            </div>
        `;
    }

    document.querySelectorAll(".continue-btn").forEach(button => {

        button.addEventListener("click", function() {

            const movieId = this.dataset.id;

            window.location.href = `watch.html?id=${movieId}`;

        });

    });

}
async function getGenres() {

    const response = await fetch(
        `${BASE_URL}/genre/movie/list?api_key=${API_KEY}`
    );

    const data = await response.json();

   genreContainer.innerHTML = `
    <button class="genre-btn active" id="all-movies-btn">
        All Movies
    </button>
`;

    data.genres.forEach(genre => {

        genreContainer.innerHTML += `
            <button class="genre-btn" data-id="${genre.id}">
                ${genre.name}
            </button>
        `;

    });

    document.querySelectorAll(".genre-btn").forEach(button => {

    button.addEventListener("click", function() {

        document.querySelectorAll(".genre-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        const genreId = this.dataset.id;
        const genreName = this.textContent;

        getMoviesByGenre(genreId, genreName);

    });

});

const allMoviesButton = document.querySelector("#all-movies-btn");

allMoviesButton.addEventListener("click", function() {

    document.querySelectorAll(".genre-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    this.classList.add("active");

    getTrendingMovies();

    document.querySelector("#movie-heading").textContent = "Trending Movies";

    document.querySelector("#movie-section").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});

}
async function getMoviesByGenre(genreId, genreName) {

    // Show loading message
    movieContainer.innerHTML = `
        <p class="genre-loading">Loading ${genreName} movies...</p>
    `;

    try {

        // Fetch 20 pages simultaneously
        const requests = [];

        for (let page = 1; page <= 30; page++) {

            requests.push(
                fetch(
                    `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=${genreId}&page=${page}`
                )
            );

        }

        const responses = await Promise.all(requests);

        const movieData = await Promise.all(
            responses.map(response => response.json())
        );

        // Combine all movie results
        const movies = movieData.flatMap(data => data.results);

        movieContainer.innerHTML = "";

        movies.forEach(movie => {

            const poster = movie.poster_path
                ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                : "assets/images/no-poster.png";

            const year = movie.release_date
                ? movie.release_date.slice(0, 4)
                : "Unknown year";

            const rating = movie.vote_average
                ? movie.vote_average.toFixed(1)
                : "N/A";

            const description = movie.overview
                ? movie.overview.length > 120
                    ? movie.overview.slice(0, 120) + "..."
                    : movie.overview
                : "No description available.";

            movieContainer.innerHTML += `
                <div class="movie-card">

                    <img src="${poster}" alt="${movie.title}">

                    <div class="movie-card-content">

                        <h3>${movie.title}</h3>

                        <div class="movie-card-meta">
                            <span>${year}</span>
                            <span>⭐ ${rating}/10</span>
                        </div>

                        <p>${description}</p>

                        <button class="explore-btn" data-id="${movie.id}">
                            Explore Movie
                        </button>

                        <button class="watchlist-btn" data-id="${movie.id}">
                            Add to Watchlist
                        </button>

                    </div>

                </div>
            `;

        });

        setupExploreButtons();
        setupWatchlistButtons(movies);

        const moviesHeading = document.querySelector("#movie-heading");
        const moviesSection = document.querySelector("#movie-section");

        moviesHeading.textContent = `${genreName} Movies`;

        moviesSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    } catch (error) {

        console.error("Error loading genre movies:", error);

        movieContainer.innerHTML = `
            <p>Unable to load movies. Please try again.</p>
        `;

    }

}


getTrendingMovies();

displayWatchlist();

getFeaturedMovies();

displayContinueWatching();

getGenres();