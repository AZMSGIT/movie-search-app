# Search Movies — Movie Search App with API Integration

Final project · Malikov Azimek · Group CSC25 · Ala-Too International University

## Project Description
A responsive web app that finds movies through the real TMDB API. Design follows the "Search Movies Page Design" Figma reference (dark navy-to-black theme, pill search bar, poster cards with rating badges).

## Main Features
Movie search with debounce · popular movies on Home · movie details modal (loaded from the API) · genre filter · favorites saved in localStorage with a counter · loading, empty ("No Movies Found") and error states with retry · placeholders for missing posters.

## Technologies Used
HTML5, CSS3, vanilla JavaScript, Fetch API, TMDB API, localStorage.

## TMDB API Information
Data and images come from [The Movie Database](https://www.themoviedb.org/) ([docs](https://developer.themoviedb.org/docs)). A free API key is required. This product uses the TMDB API but is not endorsed or certified by TMDB.

## API Endpoints
| Purpose | Endpoint |
|---|---|
| Search | `GET /search/movie?query=` |
| Popular | `GET /movie/popular` |
| Details | `GET /movie/{movie_id}` |
| Genres | `GET /genre/movie/list` |
| Genre browsing (extra) | `GET /discover/movie?with_genres=` |

## Project Structure
```
index.html · css/style.css · js/api.js (API) · js/favorites.js (localStorage) · js/script.js (UI)
config.example.js · assets/ · presentation/ · .gitignore
```

## Installation Instructions
1. Get a free key: themoviedb.org → Settings → API → "API Key (v3 auth)".
2. Copy `config.example.js` to `config.js` and paste the key.

## How to Run Locally
Open the folder in VS Code and use the Live Server extension, or run `python -m http.server 8000` and open http://localhost:8000.

## How Movie Search Works
Typing in the search box restarts a 450 ms timer (debounce). When typing stops, `api.search(query)` calls `/search/movie`; the JSON `results` array is turned into cards. An empty box shows popular movies; outdated responses are ignored.

## How API Integration Works
`api.js` has one helper, `tmdb(path, params)`, that builds the URL with the key, calls `fetch()`, checks `res.ok` and returns JSON. The UI never talks to TMDB directly. Errors are shown with a "Try again" button.

## How Favorites and localStorage Work
`favorites.js` stores a small list of movie objects under the key `movie-search-favorites`. The heart button adds or removes a movie; the list survives page reloads.

## Screenshots
_To be added after deployment._

## Deployment Information
_To be added after publishing._

## Author
Malikov Azimek, group CSC25, Ala-Too International University.
