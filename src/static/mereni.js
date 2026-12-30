// Měření návštěvnosti (Google Analytics 4). ID předává src/build.mjs v atributu data-ga4.
// Měří jen na produkční doméně, ne lokálně ani na adrese workers.dev. Reklamní funkce jsou vypnuté.
(function () {
  var id = document.currentScript && document.currentScript.dataset.ga4;
  if (!id || location.hostname !== "zrakovyterapeut.cz") return;

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "granted",
  });
  gtag("js", new Date());
  gtag("config", id, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  var script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
  document.head.appendChild(script);
})();
