function createElement(tagName, classNames = [], textContent = "") {
  const element = document.createElement(tagName);

  if (classNames.length > 0) {
    element.classList.add(...classNames);
  }

  if (textContent !== "") {
    element.textContent = textContent;
  }

  return element;
}

function renderServiceCard(element, title, result, details = []) {
  const header = createElement("div", ["service-card__title"]);
  header.append(
    createElement("h3", [], title),
    createElement(
      "span",
      ["service-card__status", result.ok ? "" : "is-error"].filter(Boolean),
      result.ok ? "ok" : "fallback"
    )
  );

  const description = createElement("p", [], result.ok ? result.message : `${result.message}. ${result.error}`);

  element.replaceChildren(header, description);

  if (details.length > 0) {
    const list = createElement("ul");
    details.forEach((detail) => {
      list.appendChild(createElement("li", [], detail));
    });
    element.appendChild(list);
  }
}

export function renderDashboardPanels(elements, dashboard) {
  renderServiceCard(
    elements.catalogPanel,
    "Catalogo principal",
    dashboard.catalog,
    [
      `${dashboard.catalog.value.length} peliculas listas para renderizar.`,
      "La vista principal sigue operativa aunque los servicios secundarios fallen."
    ]
  );

  renderServiceCard(
    elements.reviewsPanel,
    "Resenas de usuarios",
    dashboard.reviews,
    dashboard.reviews.ok
      ? dashboard.reviews.value.slice(0, 3).map((review) => `${review.reviewer}: ${review.excerpt}`)
      : ["Se activa el fallback local sin bloquear el resto del sistema."]
  );

  const adDetails = dashboard.ads.ok
    ? [
        dashboard.ads.value.title,
        dashboard.ads.value.copy,
        dashboard.ads.value.cta
      ]
    : ["El anuncio fallo, pero el catalogo sigue renderizado."];

  renderServiceCard(
    elements.adsPanel,
    "Anuncios promocionales",
    dashboard.ads,
    adDetails
  );
}

function createLikeButton(movie, likedMovieIds) {
  const isLiked = likedMovieIds.has(String(movie.id));
  const button = createElement("button", ["favorite-button"], isLiked ? "♥" : "♡");

  button.type = "button";
  button.dataset.action = "like";
  button.dataset.movieId = String(movie.id);
  button.setAttribute("aria-pressed", String(isLiked));
  button.setAttribute(
    "aria-label",
    isLiked
      ? `Quitar ${movie.title} de me gustan`
      : `Agregar ${movie.title} a me gustan`
  );

  return button;
}

function createMovieCard(movie, likedMovieIds) {
  const card = createElement("article", ["movie-card"]);
  card.dataset.movieId = String(movie.id);
  card.tabIndex = 0;
  card.setAttribute("aria-label", `Ver detalles de ${movie.title}`);

  const posterWrapper = createElement("div", ["movie-card__poster-wrapper"]);
  const poster = createElement("img", ["movie-card__poster"]);
  poster.src = movie.poster;
  poster.alt = `Poster de ${movie.title}`;
  poster.loading = "lazy";
  poster.setAttribute("referrerpolicy", "no-referrer");
  poster.onerror = () => {
    poster.onerror = null;
    poster.src = "assets/posters/horizonte-rojo.svg";
  };

  const rating = createElement("span", ["movie-card__rating"], `★ ${typeof movie.rating === "number" ? movie.rating.toFixed(1) : movie.rating}`);
  const genre = createElement("span", ["movie-card__genre"], movie.genre);

  posterWrapper.append(poster, rating, genre, createLikeButton(movie, likedMovieIds));

  const content = createElement("div", ["movie-card__content"]);
  content.append(
    createElement("h3", ["movie-card__title"], movie.title),
    createElement("p", ["movie-card__meta"], `${movie.year} · ${movie.runtime}`),
    createElement("p", ["movie-card__summary"], movie.summary)
  );

  const tags = createElement("div", ["movie-card__tags"]);
  if (Array.isArray(movie.tags)) {
    movie.tags.forEach((tag) => {
      tags.appendChild(createElement("span", [], tag));
    });
  }
  content.appendChild(tags);

  card.append(posterWrapper, content);
  return card;
}

export function renderMovieGrid(elements, movies, likedMovieIds = new Set()) {
  if (movies.length === 0) {
    const empty = createElement("p", ["empty-state"], "No se encontraron peliculas para ese filtro.");
    elements.grid.replaceChildren(empty);
    elements.grid.setAttribute("aria-busy", "false");
    return;
  }

  const fragment = document.createDocumentFragment();

  movies.forEach((movie) => {
    fragment.appendChild(createMovieCard(movie, likedMovieIds));
  });

  elements.grid.replaceChildren(fragment);
  elements.grid.setAttribute("aria-busy", "false");
}

export function renderLikedMovies(elements, movies, likedMovieIds) {
  const likedMovies = movies.filter((movie) => likedMovieIds.has(String(movie.id)));
  elements.likedCount.textContent = `${likedMovies.length} peliculas`;

  if (likedMovies.length === 0) {
    elements.likedGrid.replaceChildren(
      createElement("p", ["empty-state"], "Todavia no agregaste peliculas a esta seccion.")
    );
    return;
  }

  const fragment = document.createDocumentFragment();

  likedMovies.forEach((movie) => {
    fragment.appendChild(createMovieCard(movie, likedMovieIds));
  });

  elements.likedGrid.replaceChildren(fragment);
}

export function renderMovieDialog(elements, movie) {
  const wrapper = createElement("article", ["dialog-movie"]);

  const poster = createElement("img", ["dialog-movie__poster"]);
  poster.src = movie.poster;
  poster.alt = `Poster de ${movie.title}`;
  poster.setAttribute("referrerpolicy", "no-referrer");
  poster.onerror = () => {
    poster.onerror = null;
    poster.src = "assets/posters/horizonte-rojo.svg";
  };

  const info = createElement("div", ["dialog-movie__information"]);
  info.append(
    createElement("p", ["eyebrow"], movie.genre),
    createElement("h2", [], movie.title)
  );

  const metadata = createElement("div", ["dialog-movie__metadata"]);
  const ratingText = typeof movie.rating === "number" ? movie.rating.toFixed(1) : movie.rating;
  [
    String(movie.year),
    movie.runtime,
    `★ ${ratingText}`
  ].forEach((value) => {
    metadata.appendChild(createElement("span", [], value));
  });

  info.append(
    metadata,
    createElement("p", [], movie.summary),
    createElement("p", ["dialog-movie__director"], `Direccion: ${movie.director}`)
  );

  wrapper.append(poster, info);
  elements.dialogContent.replaceChildren(wrapper);
}

export function updateStatus(elements, message) {
  elements.statusMessage.textContent = message;
}

export function updateSpinner(elements, visible, message = "Consultando los servicios cinematograficos...") {
  elements.spinner.hidden = !visible;
  elements.grid.hidden = visible;
  elements.spinnerMessage.textContent = message;
}

export function updateCacheBadge(elements, fromCache, genreLabel) {
  elements.cacheBadge.textContent = fromCache
    ? `Cache activa · ${genreLabel}`
    : `Filtro asincrono · ${genreLabel}`;
}

export function renderSearchResult(elements, movies, query, sourceLabel, likedMovieIds = new Set()) {
  const filtered = query
    ? movies.filter((movie) => movie.title.toLowerCase().includes(query.toLowerCase()))
    : movies;

  renderMovieGrid(elements, filtered, likedMovieIds);
  updateStatus(
    elements,
    query
      ? `Mostrando ${filtered.length} peliculas para "${query}" desde ${sourceLabel}.`
      : `Mostrando ${filtered.length} peliculas desde ${sourceLabel}.`
  );
}

export function renderSuggestions(elements, movies, onSelect) {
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
    const item = createElement("div", ["suggestion-item"]);
    item.tabIndex = 0;

    const img = createElement("img", ["suggestion-item__poster"]);
    img.src = movie.poster || "assets/posters/horizonte-rojo.svg";
    img.alt = movie.title;
    img.setAttribute("referrerpolicy", "no-referrer");
    img.onerror = () => {
      img.onerror = null;
      img.src = "assets/posters/horizonte-rojo.svg";
    };

    const info = createElement("div", ["suggestion-item__info"]);
    const title = createElement("p", ["suggestion-item__title"], movie.title);
    const meta = createElement("p", ["suggestion-item__meta"], `${movie.year} · ${movie.genre}`);
    info.append(title, meta);

    const badge = createElement("span", ["suggestion-item__badge"], movie.genre === "API gratuita" ? "API" : "Catalogo");

    item.append(img, info, badge);

    item.addEventListener("click", () => onSelect(movie));
    item.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        onSelect(movie);
      }
    });

    fragment.appendChild(item);
  });

  elements.suggestions.replaceChildren(fragment);
  elements.suggestions.hidden = false;
}
