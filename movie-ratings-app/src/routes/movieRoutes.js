const express = require('express');
const MovieController = require('../controllers/movieController');

const setMovieRoutes = (app) => {
    const router = express.Router();
    const movieController = new MovieController();

    router.post('/movies', movieController.createMovie.bind(movieController));
    router.get('/movies', movieController.getMovies.bind(movieController));
    router.post('/movies/:id/rate', movieController.rateMovie.bind(movieController));

    app.use('/api', router);
};

module.exports = setMovieRoutes;