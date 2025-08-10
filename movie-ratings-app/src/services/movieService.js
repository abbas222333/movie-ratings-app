class MovieService {
    constructor() {
        this.movies = [];
        this.currentId = 1;
    }

    addMovie(name, rating) {
        const movie = { id: this.currentId++, name, rating };
        this.movies.push(movie);
        return movie;
    }

    getMovies() {
        return this.movies;
    }

    rateMovie(id, rating) {
        const movie = this.movies.find(movie => movie.id === id);
        if (movie) {
            movie.rating = rating;
            return movie;
        }
        return null;
    }
}

module.exports = MovieService;