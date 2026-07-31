export const MOVIES = Object.freeze([
  Object.freeze({
    id: 1,
    title: "Horizonte Rojo",
    genre: "Ciencia ficcion",
    year: 2026,
    runtime: "2 h 14 min",
    director: "Elena Vargas",
    rating: 8.7,
    summary: "Una astronauta recibe una señal imposible desde un planeta que todavia no existe en los mapas de la humanidad.",
    poster: "https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg",
    tags: ["alta tension", "viaje espacial", "misterio"]
  }),
  Object.freeze({
    id: 2,
    title: "Codigo Estelar",
    genre: "Suspenso",
    year: 2025,
    runtime: "1 h 56 min",
    director: "Mateo Rios",
    rating: 8.2,
    summary: "Un analista descubre que una serie de transmisiones espaciales esconden instrucciones capaces de cambiar el futuro.",
    poster: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_QL75_UX380_CR0,0,380,562_.jpg",
    tags: ["intriga", "señal secreta", "final abierto"]
  }),
  Object.freeze({
    id: 3,
    title: "Noche de Titanes",
    genre: "Accion",
    year: 2024,
    runtime: "2 h 06 min",
    director: "Sara Molina",
    rating: 7.9,
    summary: "Dos pilotos rivales deben colaborar durante una sola noche para impedir el colapso de una ciudad flotante.",
    poster: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_QL75_UX380_CR0,0,380,562_.jpg",
    tags: ["duelo", "ritmo alto", "vehiculos"]
  }),
  Object.freeze({
    id: 4,
    title: "Ecos del Abismo",
    genre: "Terror",
    year: 2026,
    runtime: "1 h 48 min",
    director: "Andres Leon",
    rating: 8.4,
    summary: "Una expedicion submarina despierta una presencia que imita las voces y recuerdos de cada integrante.",
    poster: "https://m.media-amazon.com/images/M/MV5BMDEzMmQwZjctZWU2My00MWNlLWE0NjItMDJlYTRlNGJiZjcyXkEyXkFqcGc@._V1_SX300.jpg",
    tags: ["terror marino", "claustrofobia", "suspenso"]
  }),
  Object.freeze({
    id: 5,
    title: "La Ultima Senal",
    genre: "Drama",
    year: 2023,
    runtime: "2 h 02 min",
    director: "Julia Ferrer",
    rating: 8.9,
    summary: "Una operadora de radio intenta reconstruir la ultima conversacion de su hermano desaparecido.",
    poster: "https://m.media-amazon.com/images/M/MV5BYzYyN2FiZmUtYWYzMy00MzViLWJkZTMtOGY1ZjgzNWMwN2YxXkEyXkFqcGc@._V1_QL75_UX380_CR0,2,380,562_.jpg",
    tags: ["memoria", "familia", "emocion"]
  }),
  Object.freeze({
    id: 6,
    title: "Ciudad de Cristal",
    genre: "Fantasia",
    year: 2025,
    runtime: "2 h 21 min",
    director: "Nicolas Velez",
    rating: 8.1,
    summary: "Una joven cartografa encuentra una ciudad invisible cuyos edificios cambian segun los recuerdos de sus visitantes.",
    poster: "https://m.media-amazon.com/images/M/MV5BN2NmN2VhMTQtMDNiOS00NDlhLTliMjgtODE2ZTY0ODQyNDRhXkEyXkFqcGc@._V1_QL75_UX380_CR0,4,380,562_.jpg",
    tags: ["magia", "mapas", "aventura"]
  }),
  Object.freeze({
    id: 7,
    title: "Ruta 87",
    genre: "Aventura",
    year: 2024,
    runtime: "1 h 52 min",
    director: "Camila Torres",
    rating: 7.8,
    summary: "Cuatro desconocidos recorren una carretera abandonada para encontrar un pueblo que desaparece al amanecer.",
    poster: "https://m.media-amazon.com/images/M/MV5BYWQ4YmNjYjEtOWE1Zi00Y2U4LWI4NTAtMTU0MjkxNWQ1ZmJiXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg",
    tags: ["viaje", "carretera", "amistad"]
  }),
  Object.freeze({
    id: 8,
    title: "Memoria Infinita",
    genre: "Misterio",
    year: 2026,
    runtime: "2 h 10 min",
    director: "Daniel Suarez",
    rating: 9.1,
    summary: "Un investigador puede entrar en recuerdos ajenos, pero queda atrapado en uno que parece pertenecerle.",
    poster: "https://m.media-amazon.com/images/M/MV5BMjM2MDgxMDg0Nl5BMl5BanBnXkFtZTgwNTM2OTM5NDE@._V1_SX300.jpg",
    tags: ["investigacion", "identidad", "secreto"]
  })
]);

export const GENRES = Object.freeze([
  "Todos",
  ...new Set(MOVIES.map((movie) => movie.genre))
]);

export function delay(milliseconds) {
  return new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });
}

export function randomBetween(minimum, maximum) {
  return Math.floor(minimum + Math.random() * (maximum - minimum + 1));
}
