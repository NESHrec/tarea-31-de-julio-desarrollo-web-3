import { delay } from "./data.js";

export function createGenreFilterCache(initialMovies = []) {
  let sourceMovies = [...initialMovies];
  const cache = Object.create(null);

  function normalizeGenre(genre) {
    return (genre || "Todos").trim().toLowerCase();
  }

  function clearCache() {
    Object.keys(cache).forEach((key) => {
      delete cache[key];
    });
  }

  return Object.freeze({
    setSource(movies = []) {
      sourceMovies = [...movies];
      clearCache();
    },

    async filterMovies(genre = "Todos") {
      const normalizedGenre = normalizeGenre(genre);

      if (Object.prototype.hasOwnProperty.call(cache, normalizedGenre)) {
        return {
          genre: normalizedGenre,
          fromCache: true,
          movies: cache[normalizedGenre]
        };
      }

      await delay(620);

      const movies = normalizedGenre === "todos"
        ? [...sourceMovies]
        : sourceMovies.filter((movie) => movie.genre.toLowerCase() === normalizedGenre);

      cache[normalizedGenre] = movies;

      return {
        genre: normalizedGenre,
        fromCache: false,
        movies
      };
    },

    reset() {
      clearCache();
    },

    has(genre = "Todos") {
      return Object.prototype.hasOwnProperty.call(cache, normalizeGenre(genre));
    }
  });
}

