class MovieController {
    constructor(movieService) {
        this.movieService = movieService;
    }

    createMovie(req, res) {
        const { name, rating } = req.body;
        const newMovie = this.movieService.addMovie(name, rating);
        res.status(201).json(newMovie);
    }

    getMovies(req, res) {
        const movies = this.movieService.getAllMovies();
        res.status(200).json(movies);
    }

    rateMovie(req, res) {
        const { id, rating } = req.body;
        const updatedMovie = this.movieService.updateMovieRating(id, rating);
        if (updatedMovie) {
            res.status(200).json(updatedMovie);
        } else {
            res.status(404).json({ message: 'Movie not found' });
        }
    }
}

module.exports = MovieController;