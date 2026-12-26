/* Apartado Shorts/Reels — Radio Intensa (26/12/2026)
   Se inserta abajo del chat y arriba del reloj de hora argentina.
   Para agregar un short nuevo: sumar un objeto a RI_SHORTS y subir ?v= en index.html. */
(function () {
  var BASE = "https://lhatspnvxujisxyigvbp.supabase.co/storage/v1/object/public/chat-imagenes/shorts/";
  var RI_SHORTS = [
    { titulo: "Seres de fuego sin humo", video: BASE + "reel-arenas-1.mp4", mini: BASE + "miniatura-shorts-arenas-1.jpg" },
    { titulo: "¿Realmente le pedirías tres deseos?", video: BASE + "reel-arenas-2.mp4", mini: BASE + "mini-arenas-2.jpg" },
    { titulo: "Escuchá y chateá en vivo", video: BASE + "reel-promo-radio-intensa-v2.mp4", mini: BASE + "miniatura-shorts-promo-radio-v2.jpg" }
  ];

  var css = ""
    + ".shorts-sec{margin:18px 0 4px}"
    + ".shorts-row{display:flex;gap:12px;overflow-x:auto;padding:6px 2px 12px;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:thin}"
    + ".short-card{flex:0 0 auto;width:104px;scroll-snap-align:start;background:none;border:none;padding:0;cursor:pointer;text-align:center;font-family:inherit}"
    + ".short-thumb{position:relative;width:104px;height:185px;border-radius:14px;overflow:hidden;border:2px solid var(--magenta,#ff2fd6);box-shadow:0 0 14px rgba(255,47,214,.45)}"
    + ".short-thumb img{width:100%;height:100%;object-fit:cover;display:block}"
    + ".short-play{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}"
    + ".short-play span{width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,#ff2fd6,#00e5ff);display:flex;align-items:center;justify-content:center;color:#fff;font-size:17px;padding-left:3px;box-shadow:0 0 16px rgba(0,229,255,.7)}"
    + ".short-title{display:block;margin-top:7px;font-size:12.5px;line-height:1.25;color:var(--text,#fff);font-weight:600}"
    + "@media(min-width:700px){.short-card{width:124px}.short-thumb{width:124px;height:220px}}"
    + ".shorts-modal{position:fixed;inset:0;z-index:9999;background:rgba(0,0,10,.92);display:none;align-items:center;justify-content:center}"
    + ".shorts-modal.open{display:flex}"
    + ".shorts-modal video{height:min(92dvh,760px);aspect-ratio:9/16;max-width:94vw;border-radius:16px;border:2px solid var(--cyan,#00e5ff);box-shadow:0 0 30px rgba(0,229,255,.55);background:#000}"
    + ".shorts-close{position:absolute;top:14px;right:16px;width:44px;height:44px;border-radius:50%;border:2px solid var(--magenta,#ff2fd6);background:rgba(0,0,20,.7);color:#fff;font-size:20px;cursor:pointer}";

  function init() {
    var clock = document.querySelector(".chat-sec .clock-box");
    if (!clock || document.querySelector(".shorts-sec")) return;
    var style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);

    var sec = document.createElement("div");
    sec.className = "shorts-sec";
    var cards = RI_SHORTS.map(function (s, i) {
      return '<button type="button" class="short-card" data-short="' + i + '" aria-label="Ver short: ' + s.titulo + '">'
        + '<span class="short-thumb"><img loading="lazy" decoding="async" src="' + s.mini + '" alt="' + s.titulo + '">'
        + '<span class="short-play"><span>▶</span></span></span>'
        + '<span class="short-title">' + s.titulo + "</span></button>";
    }).join("");
    sec.innerHTML = '<h2 class="sec">🎬 NUESTROS SHORTS</h2><div class="shorts-row">' + cards + "</div>";
    clock.parentNode.insertBefore(sec, clock);

    var modal = document.createElement("div");
    modal.className = "shorts-modal";
    modal.innerHTML = '<button type="button" class="shorts-close" aria-label="Cerrar">✕</button>'
      + '<video controls playsinline preload="none"></video>';
    document.body.appendChild(modal);
    var video = modal.querySelector("video");

    function cerrar() {
      modal.classList.remove("open");
      try { video.pause(); } catch (e) {}
      video.removeAttribute("src");
      video.load();
    }
    sec.addEventListener("click", function (ev) {
      var btn = ev.target.closest("[data-short]");
      if (!btn) return;
      var s = RI_SHORTS[Number(btn.getAttribute("data-short"))];
      video.poster = s.mini;
      video.src = s.video;
      modal.classList.add("open");
      var p = video.play();
      if (p && p.catch) p.catch(function () {});
    });
    modal.querySelector(".shorts-close").addEventListener("click", cerrar);
    modal.addEventListener("click", function (ev) { if (ev.target === modal) cerrar(); });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && modal.classList.contains("open")) cerrar();
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
