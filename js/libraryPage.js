
const API_KEY = "56b864c6c92776df1abf43a322ec9027";
const BASE_URL = "https://api.themoviedb.org/3";

const libraryContainer = document.querySelector("#library-container");
const librarySearch = document.querySelector("#library-search");

let availableMovies = [];

async function loadLibrary() {

    libraryContainer.innerHTML = "<p>Loading movies...</p>";

    try {

        const movieRequests = movieLibrary.map(async function(item) {

            const response = await fetch(
                `${BASE_URL}/movie/${item.id}?api_key=${API_KEY}`
            );

            if (!response.ok) {
                throw new Error("Unable to fetch movie details");
            }

            return await response.json();

        });

        const fetchedMovies = await Promise.all(movieRequests);

availableMovies = fetchedMovies.filter(function(movie) {

    return getLibraryMovie(movie.id);

});

displayLibraryMovies(availableMovies);
    } catch (error) {

        console.error("Library loading error:", error);

        libraryContainer.innerHTML =
            "<p>Unable to load the media library. Please try again.</p>";

    }

}

function displayLibraryMovies(movies) {

    libraryContainer.innerHTML = "";

    if (movies.length === 0) {

        libraryContainer.innerHTML =
            "<p>No movies found in the library.</p>";

        return;

    }

    movies.forEach(function(movie) {

        const poster = movie.poster_path
            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            : "assets/images/no-poster.png";

        const rating = movie.vote_average
            ? movie.vote_average.toFixed(1)
            : "N/A";

        const description = movie.overview
            ? movie.overview
            : "No description available.";

        const movieCard = document.createElement("div");

        movieCard.classList.add("library-card");

        movieCard.innerHTML = `
            <img src="${poster}" alt="${movie.title}">

            <div class="library-card-info">

                <h3>${movie.title}</h3>

                <p class="library-rating">★ ${rating}</p>

                <p class="library-description">
                    ${description}
                </p>

               <button class="library-watch-btn">
    Stream Now
</button>

            </div>
        `;

        const watchButton = movieCard.querySelector(".library-watch-btn");

        watchButton.addEventListener("click", function() {

            window.location.href = `watch.html?id=${movie.id}`;

        });

        libraryContainer.appendChild(movieCard);

    });

}

// Search through available movies
librarySearch.addEventListener("input", function() {

    const searchTerm = librarySearch.value.toLowerCase();

    const filteredMovies = availableMovies.filter(function(movie) {

        return movie.title.toLowerCase().includes(searchTerm);

    });

    displayLibraryMovies(filteredMovies);

});

loadLibrary();
