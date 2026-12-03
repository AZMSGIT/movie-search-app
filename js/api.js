// api.js - ALL communication with TMDB lives here (no DOM code).
const API_BASE = "https://api.themoviedb.org/3";
const IMG_BASE = "https://image.tmdb.org/t/p/";

// Generic helper: builds the URL, calls fetch(), checks the HTTP status, returns parsed JSON.
async function tmdb(path, params = {}) {
  const url = new URL(API_BASE + path);
  url.searchParams.set("api_key", CONFIG.TMDB_API_KEY);
  url.searchParams.set("language", "en-US");
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  const res = await fetch(url);
  if (!res.ok) throw new Error(res.status === 401 ? "Invalid TMDB API key. Check config.js." : `Server error (${res.status}).`);
  return res.json();
}

const api = {
  search: (query, page = 1, year = "") => tmdb("/search/movie", { query, include_adult: false, page, ...(year && { year }) }), // GET /search/movie
  popular: (page = 1) => tmdb("/movie/popular", { page }),                                      // GET /movie/popular
  details: (id) => tmdb(`/movie/${id}`),                                      // GET /movie/{id}
  genres: () => tmdb("/genre/movie/list"),                                    // GET /genre/movie/list
  // Browse by genre and/or release year (popular movies first)
  discover: (genre, year, page = 1) => tmdb("/discover/movie", { sort_by: "popularity.desc", page, ...(genre && { with_genres: genre }), ...(year && { primary_release_year: year }) }) // popular movies of one genre
};
const posterUrl = (path, size = "w500") => (path ? IMG_BASE + size + path : null);
