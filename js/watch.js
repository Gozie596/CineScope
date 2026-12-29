
const params = new URLSearchParams(window.location.search);
const movieId = params.get("id");

const watchPoster = document.querySelector("#watch-poster");
const backButton = document.querySelector("#back-btn");
const moviePlayer = document.querySelector("#movie-player");
const videoLoading = document.querySelector("#video-loading");

const watchTitle = document.querySelector("#watch-title");
const watchInfoTitle = document.querySelector("#watch-info-title");
const watchDescription = document.querySelector("#watch-description");

const API_KEY = "56b864c6c92776df1abf43a322ec9027";
const BASE_URL = "https://api.themoviedb.org/3";

// Back to Library
backButton.addEventListener("click", function() {
    window.location.href = "library.html";
});

// Video loading indicators

let bufferingTimer;

moviePlayer.addEventListener("loadstart", function() {
    videoLoading.textContent = "Loading video...";
    videoLoading.style.display = "block";
});

moviePlayer.addEventListener("waiting", function() {

    clearTimeout(bufferingTimer);

    bufferingTimer = setTimeout(function() {

        if (moviePlayer.readyState < 3 && !moviePlayer.paused) {
            videoLoading.textContent = "Buffering...";
            videoLoading.style.display = "block";
        }

    }, 1500);

});

moviePlayer.addEventListener("playing", function() {
    clearTimeout(bufferingTimer);
    videoLoading.style.display = "none";
});

moviePlayer.addEventListener("canplay", function() {
    clearTimeout(bufferingTimer);
    videoLoading.style.display = "none";
});

moviePlayer.addEventListener("seeked", function() {
    clearTimeout(bufferingTimer);
    videoLoading.style.display = "none";
});

moviePlayer.addEventListener("error", function() {
    clearTimeout(bufferingTimer);
    videoLoading.textContent = "Unable to load video. Please try again.";
    videoLoading.style.display = "block";
});

// Load movie information and library video
async function getWatchDetails() {

    try {

        if (!movieId) {
            throw new Error("No movie ID provided");
        }

        const response = await fetch(
            `${BASE_URL}/movie/${movieId}?api_key=${API_KEY}`
        );

        if (!response.ok) {
            throw new Error("Unable to fetch movie details");
        }

        const movie = await response.json();

        if (movie.poster_path) {
            watchPoster.src =
                `https://image.tmdb.org/t/p/w500${movie.poster_path}`;
        }

        watchTitle.textContent = movie.title;
        watchInfoTitle.textContent = movie.title;

        watchDescription.textContent =
            movie.overview || "No description available.";

        // Check whether ZELUNOR has this movie available
        const libraryMovie = getLibraryMovie(movieId);

        if (libraryMovie) {

            videoLoading.textContent = "Loading video...";
            moviePlayer.src = libraryMovie.videoUrl;
            moviePlayer.load();

        } else {

            moviePlayer.removeAttribute("src");
            moviePlayer.load();

            videoLoading.style.display = "block";

            videoLoading.textContent =
                "This movie is not currently available on ZELUNOR.";

        }

        console.log(movie);

    } catch (error) {

        console.error("Error loading movie:", error);

        watchTitle.textContent = "Unable to load movie.";
        videoLoading.textContent = "Unable to load movie information.";

    }

}

getWatchDetails();
