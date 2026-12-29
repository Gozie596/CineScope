const movieLibrary = [
   

    // 
    

    

];

function getLibraryMovie(movieId) {

    return movieLibrary.find(function(movie) {
        return movie.id === Number(movieId);
    });

}