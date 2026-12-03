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
  search: (query) => tmdb("/search/movie", { query, include_adult: false }), // GET /search/movie
  popular: () => tmdb("/movie/popular"),                                      // GET /movie/popular
  details: (id) => tmdb(`/movie/${id}`),                                      // GET /movie/{id}
  genres: () => tmdb("/genre/movie/list"),                                    // GET /genre/movie/list
  byGenre: (id) => tmdb("/discover/movie", { with_genres: id, sort_by: "popularity.desc" }) // popular movies of one genre
};
const posterUrl = (path, size = "w500") => (path ? IMG_BASE + size + path : null);
