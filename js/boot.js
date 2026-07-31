(function () {
  function loadScript(source, options) {
    const script = document.createElement("script");
    script.src = source;

    if (options && options.type) {
      script.type = options.type;
    }

    document.body.appendChild(script);
  }

  if (window.location.protocol === "file:") {
    loadScript("js/file-fallback.js?v=20260801");
    return;
  }

  loadScript("js/app.js?v=20260801", { type: "module" });
}());

