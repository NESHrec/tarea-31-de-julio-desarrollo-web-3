import { GENRES, MOVIES } from "./data.js";
import { createGenreFilterCache } from "./cache.js";
import { loadDashboard, searchMoviesInFreeApi } from "./services.js";
import {
  renderDashboardPanels,
  renderLikedMovies,
  renderMovieDialog,
  renderSearchResult,
  renderSuggestions,
  updateCacheBadge,
  updateSpinner,
  updateStatus
} from "./render.js";

window.__cineverseEsmStarted = true;

const elements = {
  grid: document.querySelector("#movie-grid"),
  spinner: document.querySelector("#loading-spinner"),
  spinnerMessage: document.querySelector("#spinner-message"),
  statusMessage: document.querySelector("#status-message"),
  cacheBadge: document.querySelector("#cache-badge"),
  searchForm: document.querySelector("#search-form"),
  searchInput: document.querySelector("#search-input"),
  suggestions: document.querySelector("#search-suggestions"),
  genreFilter: document.querySelector("#genre-filter"),
  repeatGenre: document.querySelector("#repeat-genre"),
  clearSearch: document.querySelector("#clear-search"),
  refreshDashboard: document.querySelector("#refresh-dashboard"),
  toggleReviewsFailure: document.querySelector("#toggle-reviews-failure"),
  toggleAdsFailure: document.querySelector("#toggle-ads-failure"),
  catalogPanel: document.querySelector("#catalog-panel"),
  reviewsPanel: document.querySelector("#reviews-panel"),
  adsPanel: document.querySelector("#ads-panel"),
  likedGrid: document.querySelector("#liked-grid"),
  likedCount: document.querySelector("#liked-count"),
  movieDialog: document.querySelector("#movie-dialog"),
  dialogContent: document.querySelector("#dialog-content"),
  closeDialog: document.querySelector("#close-dialog")
};

const state = {
  catalogMovies: [],
  visibleGenreMovies: [],
  activeGenre: "Todos",
  searchQuery: "",
  lastGenreSource: "servicio asincrono",
  likedMovieIds: new Set(),
  knownMovies: new Map(),
  demoFailures: {
    reviews: false,
    ads: false
  }
};

const genreCache = createGenreFilterCache();

function rememberMovies(movies) {
  movies.forEach((movie) => {
    state.knownMovies.set(String(movie.id), movie);
  });
}

function syncFailureButtons() {
  elements.toggleReviewsFailure.textContent = state.demoFailures.reviews
    ? "Resenas en fallo"
    : "Fallar reseñas";

  elements.toggleAdsFailure.textContent = state.demoFailures.ads
    ? "Anuncios en fallo"
    : "Fallar anuncios";
}

function syncGenreOptions() {
  const currentOptions = new Set([...elements.genreFilter.options].map((option) => option.value));

  GENRES.forEach((genre) => {
    if (!currentOptions.has(genre)) {
      const option = document.createElement("option");
      option.value = genre;
      option.textContent = genre;
      elements.genreFilter.appendChild(option);
    }
  });
}

function renderVisibleMovies() {
  renderSearchResult(
    elements,
    state.visibleGenreMovies,
    state.searchQuery,
    state.lastGenreSource,
    state.likedMovieIds
  );
  renderLikedMovies(elements, [...state.knownMovies.values()], state.likedMovieIds);
}

async function applyGenreFilter(genre) {
  state.activeGenre = genre;

  const isCached = genreCache.has(genre);
  if (isCached) {
    console.log(`⚡ [Clausura Caché] Obteniendo género "${genre}" desde la CACHÉ PRIVADA en memoria (0ms, sin promesa).`);
    updateStatus(elements, `El genero "${genre}" salio de la cache privada.`);
  } else {
    console.log(`⏳ [Clausura Caché] Filtrando "${genre}" mediante la promesa asíncrona simulada...`);
    updateStatus(elements, `Filtrando "${genre}" con la promesa asincrona de la clausura...`);
  }

  const result = await genreCache.filterMovies(genre);
  state.visibleGenreMovies = result.movies;
  state.lastGenreSource = result.fromCache ? "cache privada" : "servicio asincrono";

  console.log(`✅ [Clausura Caché] Resultado para "${genre}": ${result.movies.length} película(s). (fromCache: ${result.fromCache})`);

  updateCacheBadge(elements, result.fromCache, genre);
  renderVisibleMovies();
}

async function reloadDashboard() {
  state.searchQuery = "";
  elements.searchInput.value = "";
  updateSpinner(elements, true, "Consultando catalogo, reseñas y anuncios en paralelo...");
  updateStatus(elements, "Esperando la respuesta de los tres servicios ficticios...");

  try {
    const dashboard = await loadDashboard({
      forceReviewsFailure: state.demoFailures.reviews,
      forceAdsFailure: state.demoFailures.ads
    });

    state.catalogMovies = dashboard.catalog.value;
    rememberMovies(state.catalogMovies);
    genreCache.setSource(state.catalogMovies);
    syncGenreOptions();
    renderDashboardPanels(elements, dashboard);

    await applyGenreFilter(elements.genreFilter.value || "Todos");
    updateStatus(
      elements,
      dashboard.catalog.ok
        ? `Catalogo listo con ${dashboard.catalog.value.length} peliculas.`
        : `Catalogo recuperado desde respaldo local con ${dashboard.catalog.value.length} peliculas.`
    );
  } catch (error) {
    console.error("No fue posible cargar el dashboard:", error);
    state.catalogMovies = [...MOVIES];
    rememberMovies(state.catalogMovies);
    genreCache.setSource(state.catalogMovies);
    state.visibleGenreMovies = [...MOVIES];
    state.lastGenreSource = "respaldo local";
    renderDashboardPanels(elements, {
      catalog: {
        ok: false,
        value: MOVIES,
        message: "Catalogo recuperado desde respaldo local",
        error: error instanceof Error ? error.message : String(error)
      },
      reviews: {
        ok: false,
        value: [],
        message: "Resenas no disponibles",
        error: "Fallo inesperado"
      },
      ads: {
        ok: false,
        value: {
          title: "Publicidad no disponible",
          copy: "La plataforma siguio funcionando con el catalogo local.",
          cta: "Continuar"
        },
        message: "Anuncios no disponibles",
        error: "Fallo inesperado"
      }
    });
    renderVisibleMovies();
    updateCacheBadge(elements, false, elements.genreFilter.value || "Todos");
    updateStatus(elements, "Se activo el respaldo local. El catalogo sigue disponible.");
  } finally {
    updateSpinner(elements, false);
  }
}

function openMovieDialog(movie) {
  renderMovieDialog(elements, movie);
  elements.movieDialog.showModal();
}

function findMovie(movieId) {
  return state.knownMovies.get(String(movieId));
}

function toggleLikedMovie(movie) {
  const id = String(movie.id);

  if (state.likedMovieIds.has(id)) {
    state.likedMovieIds.delete(id);
  } else {
    state.likedMovieIds.add(id);
  }

  renderVisibleMovies();
}

function onGridActivate(event) {
  const likeButton = event.target.closest("[data-action='like']");
  const card = event.target.closest(".movie-card");

  if (!card) {
    return;
  }

  const movie = findMovie(card.dataset.movieId);

  if (!movie) {
    return;
  }

  if (likeButton) {
    toggleLikedMovie(movie);
    return;
  }

  if (movie) {
    openMovieDialog(movie);
  }
}

function onGridKeydown(event) {
  if (event.key !== "Enter" && event.key !== " ") {
    return;
  }

  const card = event.target.closest(".movie-card");

  if (!card || event.target.closest("button")) {
    return;
  }

  event.preventDefault();
  const movie = findMovie(card.dataset.movieId);

  if (movie) {
    openMovieDialog(movie);
  }
}

let liveSearchTimer = null;

function hideSuggestions() {
  if (elements.suggestions) {
    elements.suggestions.hidden = true;
  }
}

function handleSelectSuggestion(movie) {
  hideSuggestions();
  elements.searchInput.value = movie.title;
  state.searchQuery = movie.title;
  state.visibleGenreMovies = [movie];
  state.lastGenreSource = movie.genre === "API gratuita" ? "API OMDb" : "catalogo local";
  rememberMovies([movie]);
  renderVisibleMovies();
  openMovieDialog(movie);
}

function triggerLiveSearch() {
  const query = elements.searchInput.value.trim();
  state.searchQuery = query;

  if (!query) {
    hideSuggestions();
    renderVisibleMovies();
    return;
  }

  const localMatches = state.catalogMovies.filter((movie) =>
    movie.title.toLowerCase().includes(query.toLowerCase())
  );

  if (localMatches.length > 0) {
    state.visibleGenreMovies = localMatches;
    state.lastGenreSource = "filtro local en vivo";
    renderVisibleMovies();
    renderSuggestions(elements, localMatches, handleSelectSuggestion);
  }

  if (query.length < 2) {
    if (localMatches.length === 0) {
      hideSuggestions();
    }
    return;
  }

  clearTimeout(liveSearchTimer);
  liveSearchTimer = setTimeout(async () => {
    try {
      updateStatus(elements, `Buscando en vivo "${query}" en la API OMDb...`);
      const apiMovies = await searchMoviesInFreeApi(query);

      if (elements.searchInput.value.trim() !== query) {
        return;
      }

      rememberMovies(apiMovies);

      const combined = [...localMatches];
      const titlesSeen = new Set(localMatches.map((m) => m.title.toLowerCase()));

      apiMovies.forEach((apiMovie) => {
        if (!titlesSeen.has(apiMovie.title.toLowerCase())) {
          titlesSeen.add(apiMovie.title.toLowerCase());
          combined.push(apiMovie);
        }
      });

      if (combined.length > 0) {
        state.visibleGenreMovies = combined;
        state.lastGenreSource = "API OMDb (en vivo)";
        renderVisibleMovies();
        renderSuggestions(elements, combined, handleSelectSuggestion);
        updateStatus(elements, `Filtrado en vivo: ${combined.length} pelicula(s) para "${query}".`);
      } else {
        state.visibleGenreMovies = [];
        renderVisibleMovies();
        hideSuggestions();
        updateStatus(elements, `No se encontraron peliculas para "${query}".`);
      }
    } catch (err) {
      console.error("Error en busqueda en vivo:", err);
    }
  }, 300);
}

elements.searchForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  hideSuggestions();
  clearTimeout(liveSearchTimer);

  state.searchQuery = elements.searchInput.value.trim();

  if (state.searchQuery.length < 2) {
    renderVisibleMovies();
    return;
  }

  updateSpinner(elements, true, `Buscando "${state.searchQuery}" en la API gratuita OMDb...`);
  updateStatus(elements, `Consultando API gratuita para "${state.searchQuery}"...`);

  try {
    const movies = await searchMoviesInFreeApi(state.searchQuery);
    state.catalogMovies = movies;
    state.visibleGenreMovies = movies;
    state.lastGenreSource = "API gratuita OMDb";
    elements.genreFilter.value = "Todos";
    genreCache.setSource(movies);
    rememberMovies(movies);
    renderVisibleMovies();
    updateStatus(elements, movies.length > 0
      ? `La API gratuita devolvio ${movies.length} peliculas para "${state.searchQuery}".`
      : `La API gratuita no encontro resultados para "${state.searchQuery}".`);
  } catch (error) {
    console.error("Error al consultar la API gratuita:", error);
    updateStatus(elements, "La API gratuita no respondio. Se mantiene el catalogo actual.");
    renderVisibleMovies();
  } finally {
    updateSpinner(elements, false);
  }
});

elements.searchInput.addEventListener("input", triggerLiveSearch);

document.addEventListener("click", (event) => {
  if (elements.searchForm && !elements.searchForm.contains(event.target)) {
    hideSuggestions();
  }
});

elements.clearSearch.addEventListener("click", () => {
  state.searchQuery = "";
  elements.searchInput.value = "";
  hideSuggestions();
  renderVisibleMovies();
  updateStatus(elements, `Busqueda limpia. Mostrando ${state.visibleGenreMovies.length} peliculas.`);
});

elements.repeatGenre.addEventListener("click", async () => {
  await applyGenreFilter(elements.genreFilter.value || "Todos");
});

elements.genreFilter.addEventListener("change", async () => {
  await applyGenreFilter(elements.genreFilter.value);
});

elements.refreshDashboard.addEventListener("click", async () => {
  console.log("🔄 [Demo UI] Botón 'Recargar servicios' pulsado.");
  await reloadDashboard();
});

elements.toggleReviewsFailure.addEventListener("click", async () => {
  state.demoFailures.reviews = !state.demoFailures.reviews;
  console.log(`⚡ [Demo UI] Botón 'Fallar reseñas' pulsado. (Forzar error reseñas: ${state.demoFailures.reviews})`);
  syncFailureButtons();
  await reloadDashboard();
});

elements.toggleAdsFailure.addEventListener("click", async () => {
  state.demoFailures.ads = !state.demoFailures.ads;
  console.log(`⚡ [Demo UI] Botón 'Fallar anuncios' pulsado. (Forzar error anuncios: ${state.demoFailures.ads})`);
  syncFailureButtons();
  await reloadDashboard();
});

elements.grid.addEventListener("click", onGridActivate);
elements.grid.addEventListener("keydown", onGridKeydown);
elements.likedGrid.addEventListener("click", onGridActivate);
elements.likedGrid.addEventListener("keydown", onGridKeydown);

elements.closeDialog.addEventListener("click", () => {
  elements.movieDialog.close();
});

elements.movieDialog.addEventListener("click", (event) => {
  if (event.target === elements.movieDialog) {
    elements.movieDialog.close();
  }
});

syncFailureButtons();
updateCacheBadge(elements, false, "Todos");
updateSpinner(elements, true, "Consultando catalogo, reseñas y anuncios en paralelo...");
void reloadDashboard();
