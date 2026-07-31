(function () {
  const MOVIES = [
    {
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
    },
    {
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
    },
    {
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
    },
    {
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
    },
    {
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
    },
    {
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
    },
    {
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
    },
    {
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
    }
  ];

  const elements = {
    grid: document.querySelector("#movie-grid"),
    spinner: document.querySelector("#loading-spinner"),
    status: document.querySelector("#status-message"),
    cacheBadge: document.querySelector("#cache-badge"),
    genreFilter: document.querySelector("#genre-filter"),
    searchInput: document.querySelector("#search-input"),
    searchForm: document.querySelector("#search-form"),
    suggestions: document.querySelector("#search-suggestions"),
    repeatGenre: document.querySelector("#repeat-genre"),
    clearSearch: document.querySelector("#clear-search"),
    refreshDashboard: document.querySelector("#refresh-dashboard"),
    toggleReviewsFailure: document.querySelector("#toggle-reviews-failure"),
    toggleAdsFailure: document.querySelector("#toggle-ads-failure"),
    catalogPanel: document.querySelector("#catalog-panel"),
    reviewsPanel: document.querySelector("#reviews-panel"),
    adsPanel: document.querySelector("#ads-panel"),
    likedGrid: document.querySelector("#liked-grid"),
    likedCount: document.querySelector("#liked-count")
  };

  function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) {
      element.className = className;
    }
    if (text) {
      element.textContent = text;
    }
    return element;
  }

  function createCache(sourceMovies) {
    const cache = Object.create(null);

    return {
      filter(genre) {
        const key = (genre || "Todos").toLowerCase();
        if (cache[key]) {
          return { movies: cache[key], fromCache: true };
        }

        const movies = key === "todos"
          ? sourceMovies.slice()
          : sourceMovies.filter((movie) => movie.genre.toLowerCase() === key);

        cache[key] = movies;
        return { movies, fromCache: false };
      }
    };
  }

  const cache = createCache(MOVIES);
  let visibleMovies = MOVIES.slice();
  const likedMovieIds = new Set();
  const knownMovies = new Map(MOVIES.map((movie) => [String(movie.id), movie]));

  function renderPanel(element, title, status, details) {
    element.innerHTML = "";
    const header = createElement("div", "service-card__title");
    header.append(
      createElement("h3", "", title),
      createElement("span", "service-card__status", status)
    );

    element.append(header, createElement("p", "", details));
  }

  function renderLikedMovies() {
    const likedMovies = [...knownMovies.values()].filter((movie) => likedMovieIds.has(String(movie.id)));
    elements.likedCount.textContent = likedMovies.length + " peliculas";

    if (likedMovies.length === 0) {
      elements.likedGrid.replaceChildren(createElement("p", "empty-state", "Todavia no agregaste peliculas a esta seccion."));
      return;
    }

    elements.likedGrid.replaceChildren(...likedMovies.map(createCard));
  }

  function createCard(movie) {
    const card = createElement("article", "movie-card");
    card.dataset.movieId = String(movie.id);
    card.tabIndex = 0;

    const posterWrapper = createElement("div", "movie-card__poster-wrapper");
    const poster = createElement("img", "movie-card__poster");
    poster.src = movie.poster;
    poster.alt = "Poster de " + movie.title;
    poster.setAttribute("referrerpolicy", "no-referrer");
    poster.onerror = function () {
      poster.onerror = null;
      poster.src = "assets/posters/horizonte-rojo.svg";
    };

    const likeButton = createElement("button", "favorite-button", likedMovieIds.has(String(movie.id)) ? "♥" : "♡");
    likeButton.type = "button";
    likeButton.dataset.action = "like";
    likeButton.dataset.movieId = String(movie.id);
    likeButton.setAttribute("aria-pressed", String(likedMovieIds.has(String(movie.id))));

    posterWrapper.append(
      poster,
      createElement("span", "movie-card__rating", "★ " + (typeof movie.rating === "number" ? movie.rating.toFixed(1) : movie.rating)),
      createElement("span", "movie-card__genre", movie.genre),
      likeButton
    );

    const content = createElement("div", "movie-card__content");
    content.append(
      createElement("h3", "movie-card__title", movie.title),
      createElement("p", "movie-card__meta", movie.year + " · " + movie.runtime),
      createElement("p", "movie-card__summary", movie.summary)
    );

    card.append(posterWrapper, content);
    return card;
  }

  function renderMovies(movies) {
    const query = (elements.searchInput.value || "").trim().toLowerCase();
    const filtered = query
      ? movies.filter((movie) => movie.title.toLowerCase().includes(query))
      : movies;

    elements.grid.replaceChildren(...filtered.map(createCard));
    elements.grid.hidden = false;
    elements.grid.setAttribute("aria-busy", "false");
    elements.status.textContent = "Catalogo cargado en modo compatible con " + filtered.length + " peliculas.";
    renderLikedMovies();
  }

  function renderFallbackSuggestions(movies, onSelect) {
    if (!elements.suggestions) {
      return;
    }

    if (!movies || movies.length === 0) {
      elements.suggestions.hidden = true;
      elements.suggestions.replaceChildren();
      return;
    }

    const fragment = document.createDocumentFragment();

    movies.slice(0, 7).forEach((movie) => {
      const item = createElement("div", "suggestion-item");
      item.tabIndex = 0;

      const img = createElement("img", "suggestion-item__poster");
      img.src = movie.poster || "assets/posters/horizonte-rojo.svg";
      img.alt = movie.title;
      img.setAttribute("referrerpolicy", "no-referrer");
      img.onerror = function () {
        img.onerror = null;
        img.src = "assets/posters/horizonte-rojo.svg";
      };

      const info = createElement("div", "suggestion-item__info");
      const title = createElement("p", "suggestion-item__title", movie.title);
      const meta = createElement("p", "suggestion-item__meta", movie.year + " · " + movie.genre);
      info.append(title, meta);

      const badge = createElement("span", "suggestion-item__badge", movie.genre === "API gratuita" ? "API" : "Catalogo");

      item.append(img, info, badge);

      item.addEventListener("click", function () {
        onSelect(movie);
      });

      item.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(movie);
        }
      });

      fragment.appendChild(item);
    });

    elements.suggestions.replaceChildren(fragment);
    elements.suggestions.hidden = false;
  }

  function applyGenre() {
    const genre = elements.genreFilter.value || "Todos";
    const result = cache.filter(genre);
    visibleMovies = result.movies;
    elements.cacheBadge.textContent = result.fromCache
      ? "Cache activa · " + genre
      : "Filtro compatible · " + genre;
    renderMovies(visibleMovies);
  }

  function normalizeApiMovie(movie, index) {
    const numericId = movie.imdbID ? movie.imdbID.replace(/\D/g, "") : String(9000 + index);
    const hasPoster = movie.Poster && movie.Poster !== "N/A" && (movie.Poster.startsWith("http://") || movie.Poster.startsWith("https://"));
    const posterUrl = hasPoster ? movie.Poster : MOVIES[index % MOVIES.length].poster;

    return {
      id: Number(numericId || 9000 + index),
      title: movie.Title || "Pelicula sin titulo",
      genre: "API gratuita",
      year: movie.Year || "Sin anio",
      runtime: "Consultar API",
      director: "OMDb API",
      rating: 0,
      summary: "Resultado obtenido desde OMDb, una API gratuita usada para busquedas de peliculas.",
      poster: posterUrl,
      tags: ["api gratuita", movie.Type || "movie", movie.imdbID || "sin id"]
    };
  }

  async function searchFreeApi(query) {
    const params = new URLSearchParams({
      apikey: "trilogy",
      s: query,
      type: "movie",
      page: "1"
    });
    const response = await fetch("https://www.omdbapi.com/?" + params.toString());
    const data = await response.json();
    return data.Response === "False" ? [] : data.Search.slice(0, 12).map(normalizeApiMovie);
  }

  function toggleLike(movieId) {
    const id = String(movieId);

    if (likedMovieIds.has(id)) {
      likedMovieIds.delete(id);
    } else {
      likedMovieIds.add(id);
    }

    renderMovies(visibleMovies);
  }

  function handleMovieClick(event) {
    const button = event.target.closest("[data-action='like']");
    const card = event.target.closest(".movie-card");

    if (!button || !card) {
      return;
    }

    toggleLike(card.dataset.movieId);
  }

  let fallbackLiveTimer = null;

  function hideFallbackSuggestions() {
    if (elements.suggestions) {
      elements.suggestions.hidden = true;
    }
  }

  const demoFailures = { reviews: false, ads: false };

  function syncFailureButtons() {
    if (elements.toggleReviewsFailure) {
      elements.toggleReviewsFailure.textContent = demoFailures.reviews
        ? "Resenas en fallo"
        : "Fallar reseñas";
    }
    if (elements.toggleAdsFailure) {
      elements.toggleAdsFailure.textContent = demoFailures.ads
        ? "Anuncios en fallo"
        : "Fallar anuncios";
    }
  }

  async function reloadFallbackDashboard() {
    console.group("🚀 [Promise.allSettled] Ejecutando 3 servicios en paralelo (Modo Compatible)...");
    console.log("1. Catálogo Principal");
    console.log("2. Reseñas de Usuarios (Forzar fallo: " + (demoFailures.reviews ? "SÍ" : "NO") + ")");
    console.log("3. Anuncios Promocionales (Forzar fallo: " + (demoFailures.ads ? "SÍ" : "NO") + ")");

    const [catRes, revRes, adsRes] = await Promise.allSettled([
      new Promise(function (resolve) {
        setTimeout(function () { resolve(MOVIES); }, 400);
      }),
      new Promise(function (resolve, reject) {
        setTimeout(function () {
          if (demoFailures.reviews) {
            reject(new Error("REVIEWS_SIMULATED_FAILURE"));
          } else {
            resolve([
              "Lucia: Tension alta y gran fotografia.",
              "Rafael: Ritmo excelente en pantalla."
            ]);
          }
        }, 350);
      }),
      new Promise(function (resolve, reject) {
        setTimeout(function () {
          if (demoFailures.ads) {
            reject(new Error("ADS_SIMULATED_FAILURE"));
          } else {
            resolve("Estreno de la semana: Demo resiliente activa.");
          }
        }, 450);
      })
    ]);

    console.log("📊 [Promise.allSettled] Estado de promesas resueltas:");
    console.log("   • Catálogo: ✅ FULFILLED", catRes);

    if (revRes.status === "rejected") {
      console.warn("⚠️ [Promise.allSettled] Servicio de Reseñas REJECTED (capturado con gracia):", revRes.reason);
      renderPanel(elements.reviewsPanel, "Resenas de usuarios", "fallback", "Resenas caídas con gracia (fallo simulado). El catálogo sigue disponible.");
    } else {
      console.log("   • Reseñas: ✅ FULFILLED", revRes.value);
      renderPanel(elements.reviewsPanel, "Resenas de usuarios", "ok", revRes.value.join(" | "));
    }

    if (adsRes.status === "rejected") {
      console.warn("⚠️ [Promise.allSettled] Servicio de Anuncios REJECTED (capturado con gracia):", adsRes.reason);
      renderPanel(elements.adsPanel, "Anuncios promocionales", "fallback", "Anuncio no disponible (fallo simulado). El catálogo sigue disponible.");
    } else {
      console.log("   • Anuncios: ✅ FULFILLED", adsRes.value);
      renderPanel(elements.adsPanel, "Anuncios promocionales", "ok", adsRes.value);
    }
    console.groupEnd();

    renderPanel(elements.catalogPanel, "Catalogo principal", "ok", MOVIES.length + " peliculas listas para renderizar.");
    applyGenre();
  }

  function bootFallback() {
    if (window.__cineverseEsmStarted) {
      return;
    }

    syncFailureButtons();
    elements.spinner.hidden = true;

    if (elements.toggleReviewsFailure) {
      elements.toggleReviewsFailure.addEventListener("click", async function () {
        demoFailures.reviews = !demoFailures.reviews;
        console.log("⚡ [Demo UI] Botón 'Fallar reseñas' pulsado. (Forzar error reseñas: " + demoFailures.reviews + ")");
        syncFailureButtons();
        await reloadFallbackDashboard();
      });
    }

    if (elements.toggleAdsFailure) {
      elements.toggleAdsFailure.addEventListener("click", async function () {
        demoFailures.ads = !demoFailures.ads;
        console.log("⚡ [Demo UI] Botón 'Fallar anuncios' pulsado. (Forzar error anuncios: " + demoFailures.ads + ")");
        syncFailureButtons();
        await reloadFallbackDashboard();
      });
    }

    if (elements.refreshDashboard) {
      elements.refreshDashboard.addEventListener("click", async function () {
        console.log("🔄 [Demo UI] Botón 'Recargar servicios' pulsado.");
        await reloadFallbackDashboard();
      });
    }

    elements.searchForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      hideFallbackSuggestions();
      clearTimeout(fallbackLiveTimer);

      const query = elements.searchInput.value.trim();

      if (query.length < 2) {
        renderMovies(visibleMovies);
        return;
      }

      elements.status.textContent = "Buscando \"" + query + "\" en la API gratuita OMDb...";
      const apiMovies = await searchFreeApi(query);
      apiMovies.forEach((movie) => knownMovies.set(String(movie.id), movie));
      visibleMovies = apiMovies;
      elements.genreFilter.value = "Todos";
      renderMovies(visibleMovies);
      elements.status.textContent = "La API gratuita devolvio " + apiMovies.length + " peliculas para \"" + query + "\".";
    });

    elements.searchInput.addEventListener("input", function () {
      const query = elements.searchInput.value.trim();

      if (!query) {
        hideFallbackSuggestions();
        renderMovies(visibleMovies);
        return;
      }

      const localMatches = MOVIES.filter(function (m) {
        return m.title.toLowerCase().includes(query.toLowerCase());
      });

      if (localMatches.length > 0) {
        visibleMovies = localMatches;
        renderMovies(visibleMovies);
        renderFallbackSuggestions(localMatches, function (movie) {
          elements.searchInput.value = movie.title;
          hideFallbackSuggestions();
          renderMovies([movie]);
        });
      }

      if (query.length < 2) {
        if (localMatches.length === 0) {
          hideFallbackSuggestions();
        }
        return;
      }

      clearTimeout(fallbackLiveTimer);
      fallbackLiveTimer = setTimeout(async function () {
        try {
          elements.status.textContent = "Buscando en vivo \"" + query + "\" en OMDb...";
          const apiMovies = await searchFreeApi(query);

          if (elements.searchInput.value.trim() !== query) {
            return;
          }

          apiMovies.forEach((m) => knownMovies.set(String(m.id), m));

          const combined = [...localMatches];
          const titlesSeen = new Set(localMatches.map((m) => m.title.toLowerCase()));

          apiMovies.forEach((m) => {
            if (!titlesSeen.has(m.title.toLowerCase())) {
              titlesSeen.add(m.title.toLowerCase());
              combined.push(m);
            }
          });

          visibleMovies = combined;
          renderMovies(combined);
          renderFallbackSuggestions(combined, function (movie) {
            elements.searchInput.value = movie.title;
            hideFallbackSuggestions();
            renderMovies([movie]);
          });
          elements.status.textContent = "Filtrado en vivo: " + combined.length + " peliculas para \"" + query + "\".";
        } catch (e) {
          console.error(e);
        }
      }, 300);
    });

    document.addEventListener("click", function (event) {
      if (elements.searchForm && !elements.searchForm.contains(event.target)) {
        hideFallbackSuggestions();
      }
    });

    elements.genreFilter.addEventListener("change", applyGenre);
    elements.repeatGenre.addEventListener("click", applyGenre);
    elements.clearSearch.addEventListener("click", () => {
      elements.searchInput.value = "";
      hideFallbackSuggestions();
      renderMovies(visibleMovies);
    });
    elements.grid.addEventListener("click", handleMovieClick);
    elements.likedGrid.addEventListener("click", handleMovieClick);

    reloadFallbackDashboard();
  }

  function scheduleBoot() {
    setTimeout(bootFallback, 1200);
  }

  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", scheduleBoot);
  } else {
    scheduleBoot();
  }
}());
