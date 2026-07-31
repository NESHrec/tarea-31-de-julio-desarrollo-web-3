import { delay, MOVIES, randomBetween } from "./data.js";

const FREE_MOVIE_API = Object.freeze({
  baseUrl: "https://www.omdbapi.com/",
  apiKey: "trilogy",
  limit: 12
});

function buildReviews(movies) {
  const reviewers = [
    "Lucia",
    "Rafael",
    "Marta",
    "Hector"
  ];

  const comments = [
    "La tension se sostiene muy bien y el cierre deja mucho para debatir.",
    "La fotografia y el ritmo hacen que la pelicula se sienta grande en pantalla.",
    "El conflicto central avanza con claridad y sin perder energia.",
    "Es una propuesta ideal para demostrar la carga asincrona de la interfaz."
  ];

  return movies.slice(0, 4).map((movie, index) => ({
    movieId: movie.id,
    movieTitle: movie.title,
    reviewer: reviewers[index],
    rating: Math.max(7.5, movie.rating - 0.2).toFixed(1),
    excerpt: comments[index]
  }));
}

function buildAdSpot() {
  return {
    title: "Estreno de la semana",
    copy: "Prueba la nueva cartelera sin interrupciones, incluso si un servicio secundario se cae de forma simulada.",
    cta: "Ver demo resiliente"
  };
}

async function simulateService(name, resolver, { minDelay = 280, maxDelay = 900, forceFailure = false, failureRate = 0.0 } = {}) {
  await delay(randomBetween(minDelay, maxDelay));

  if (forceFailure || Math.random() < failureRate) {
    throw new Error(`${name.toUpperCase()}_SIMULATED_FAILURE`);
  }

  return resolver();
}

function toServiceResult(result, fallbackValue, label) {
  if (result.status === "fulfilled") {
    return {
      ok: true,
      label,
      value: result.value,
      message: `${label} disponible`
    };
  }

  return {
    ok: false,
    label,
    value: fallbackValue,
    message: `${label} caido con gracia`,
    error: result.reason instanceof Error ? result.reason.message : String(result.reason || "ERROR")
  };
}

export async function loadDashboard({ forceReviewsFailure = false, forceAdsFailure = false } = {}) {
  console.group("🚀 [Promise.allSettled] Ejecutando 3 servicios en paralelo...");
  console.log("1. Catálogo Principal");
  console.log(`2. Reseñas de Usuarios (Forzar fallo: ${forceReviewsFailure ? "SÍ" : "NO"})`);
  console.log(`3. Anuncios Promocionales (Forzar fallo: ${forceAdsFailure ? "SÍ" : "NO"})`);

  const [catalogResult, reviewsResult, adsResult] = await Promise.allSettled([
    simulateService("catalog", () => MOVIES, {
      minDelay: 480,
      maxDelay: 1100,
      failureRate: 0.08
    }),
    simulateService("reviews", () => buildReviews(MOVIES), {
      minDelay: 350,
      maxDelay: 820,
      forceFailure: forceReviewsFailure,
      failureRate: 0.35
    }),
    simulateService("ads", () => buildAdSpot(), {
      minDelay: 420,
      maxDelay: 860,
      forceFailure: forceAdsFailure,
      failureRate: 0.3
    })
  ]);

  console.log("📊 [Promise.allSettled] Estado de promesas resueltas:");
  console.log("   • Catálogo:", catalogResult.status === "fulfilled" ? "✅ FULFILLED" : "❌ REJECTED (Fallback local activado)", catalogResult);

  if (reviewsResult.status === "rejected") {
    console.warn("⚠️ [Promise.allSettled] Servicio de Reseñas REJECTED (capturado con gracia):", reviewsResult.reason);
  } else {
    console.log("   • Reseñas: ✅ FULFILLED", reviewsResult.value);
  }

  if (adsResult.status === "rejected") {
    console.warn("⚠️ [Promise.allSettled] Servicio de Anuncios REJECTED (capturado con gracia):", adsResult.reason);
  } else {
    console.log("   • Anuncios: ✅ FULFILLED", adsResult.value);
  }
  console.groupEnd();

  const catalog = toServiceResult(catalogResult, MOVIES, "Catalogo principal");
  const reviews = toServiceResult(reviewsResult, [], "Resenas de usuarios");
  const ads = toServiceResult(adsResult, buildAdSpot(), "Anuncios promocionales");

  return {
    catalog,
    reviews,
    ads
  };
}

export async function loadCatalogPreview() {
  await delay(540);
  return MOVIES;
}

function normalizeApiMovie(movie, index) {
  const numericId = movie.imdbID ? movie.imdbID.replace(/\D/g, "") : String(9000 + index);
  const hasPoster = movie.Poster && movie.Poster !== "N/A" && (movie.Poster.startsWith("http://") || movie.Poster.startsWith("https://"));
  const posterUrl = hasPoster ? movie.Poster : MOVIES[index % MOVIES.length].poster;

  return Object.freeze({
    id: Number(numericId || 9000 + index),
    title: movie.Title || "Pelicula sin titulo",
    genre: "API gratuita",
    year: movie.Year || "Sin anio",
    runtime: "Consultar API",
    director: "OMDb API",
    rating: 0,
    summary: `Pelicula (${movie.Year || "Ano N/A"}) obtenida desde OMDb API.`,
    poster: posterUrl,
    tags: ["api gratuita", movie.Type || "movie", movie.imdbID || "sin id"]
  });
}

export async function searchMoviesInFreeApi(query) {
  const trimmedQuery = query.trim();

  if (trimmedQuery.length < 2) {
    return [];
  }

  const params = new URLSearchParams({
    apikey: FREE_MOVIE_API.apiKey,
    s: trimmedQuery,
    type: "movie",
    page: "1"
  });

  const response = await fetch(`${FREE_MOVIE_API.baseUrl}?${params.toString()}`, {
    headers: {
      accept: "application/json"
    }
  });

  if (!response.ok) {
    throw new Error(`OMDB_HTTP_${response.status}`);
  }

  const data = await response.json();

  if (data.Response === "False") {
    return [];
  }

  return (Array.isArray(data.Search) ? data.Search : [])
    .slice(0, FREE_MOVIE_API.limit)
    .map((movie, index) => normalizeApiMovie(movie, index));
}
