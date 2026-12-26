/* Apartado Shorts/Reels — Radio Intensa (26/12/2026)
   Se inserta abajo del chat y arriba del reloj de hora argentina.
   Cada tarjeta enlaza a YouTube (pesa menos y suma visitas en el canal).
   Para agregar un short nuevo: sumar un objeto a RI_SHORTS con su "url"
   individual de YouTube (ej. "https://www.youtube.com/shorts/XXXX") y
   subir ?v= en index.html. Si "url" queda vacía, enlaza a la página de
   Shorts del canal. */
(function () {
  var YT_SHORTS = "https://www.youtube.com/@intensaradio/shorts";
  var BASE = "https://lhatspnvxujisxyigvbp.supabase.co/storage/v1/object/public/chat-imagenes/shorts/";
  var RI_SHORTS = [
    { titulo: "Seres de fuego sin humo", url: "", mini: BASE + "miniatura-shorts-arenas-1.jpg" },
    { titulo: "¿Realmente le pedirías tres deseos?", url: "", mini: BASE + "mini-arenas-2.jpg" },
    { titulo: "Escuchá y chateá en vivo", url: "", mini: BASE + "miniatura-shorts-promo-radio-v2.jpg" }
  ];

  var css = ""
    + ".shorts-sec{margin:18px 0 4px}"
    + ".shorts-row{display:flex;gap:12px;overflow-x:auto;padding:6px 2px 12px;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:thin}"
    + ".short-card{flex:0 0 auto;width:104px;scroll-snap-align:start;display:block;text-decoration:none;text-align:center;font-family:inherit}"
    + ".short-thumb{position:relative;display:block;width:104px;height:185px;border-radius:14px;overflow:hidden;border:2px solid var(--magenta,#ff2fd6);box-shadow:0 0 14px rgba(255,47,214,.45)}"
    + ".short-thumb img{width:100%;height:100%;object-fit:cover;display:block}"
    + ".short-play{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}"
    + ".short-play span{width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,#ff2fd6,#00e5ff);display:flex;align-items:center;justify-content:center;color:#fff;font-size:17px;padding-left:3px;box-shadow:0 0 16px rgba(0,229,255,.7)}"
    + ".short-title{display:block;margin-top:7px;font-size:12.5px;line-height:1.25;color:var(--text,#fff);font-weight:600}"
    + "@media(min-width:700px){.short-card{width:124px}.short-thumb{width:124px;height:220px}}"
    + ".shorts-yt{display:inline-block;margin:2px 0 10px;padding:8px 18px;border-radius:999px;background:linear-gradient(135deg,#ff2fd6,#00e5ff);color:#fff;font-weight:700;font-size:14px;text-decoration:none;box-shadow:0 0 14px rgba(0,229,255,.55)}";

  function init() {
    var clock = document.querySelector(".chat-sec .clock-box");
    if (!clock || document.querySelector(".shorts-sec")) return;
    var style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);

    var sec = document.createElement("div");
    sec.className = "shorts-sec";
    var cards = RI_SHORTS.map(function (s) {
      var href = s.url || YT_SHORTS;
      return '<a class="short-card" href="' + href + '" target="_blank" rel="noopener noreferrer" aria-label="Ver short en YouTube: ' + s.titulo + '">'
        + '<span class="short-thumb"><img loading="lazy" decoding="async" src="' + s.mini + '" alt="' + s.titulo + '">'
        + '<span class="short-play"><span>▶</span></span></span>'
        + '<span class="short-title">' + s.titulo + "</span></a>";
    }).join("");
    sec.innerHTML = '<h2 class="sec">🎬 NUESTROS SHORTS</h2><div class="shorts-row">' + cards + "</div>"
      + '<div style="text-align:center"><a class="shorts-yt" href="' + YT_SHORTS + '" target="_blank" rel="noopener noreferrer">▶ Ver todos en YouTube</a></div>';
    clock.parentNode.insertBefore(sec, clock);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
