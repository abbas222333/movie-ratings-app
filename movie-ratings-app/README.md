# Movie Ratings App

This is a simple Node.js web application for managing movie ratings. The application allows users to create movies, retrieve a list of movies, and rate them.

## Features

- Create a new movie with a name and rating.
- Retrieve a list of all movies.
- Rate an existing movie.

## Project Structure

```
movie-ratings-app
├── src
│   ├── app.js                # Entry point of the application
│   ├── controllers           # Contains the movie controller
│   │   └── movieController.js
│   ├── models                # Contains the movie model
│   │   └── movie.js
│   ├── routes                # Contains the movie routes
│   │   └── movieRoutes.js
│   └── services              # Contains the movie service
│       └── movieService.js
├── package.json              # NPM configuration file
├── .env                      # Environment variables
└── README.md                 # Project documentation
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd movie-ratings-app
   ```
3. Install the dependencies:
   ```
   npm install
   ```

## Usage

1. Start the application:
   ```
   npm start
   ```
2. Use a tool like Postman or curl to interact with the API endpoints.

## API Endpoints

- `POST /movies` - Create a new movie
- `GET /movies` - Retrieve all movies
- `POST /movies/:id/rate` - Rate an existing movie

## License

This project is licensed under the MIT License.