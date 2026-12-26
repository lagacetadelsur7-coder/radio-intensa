/* Apartado Shorts/Reels — Radio Intensa (26/12/2026)
   Se inserta abajo del chat y arriba del reloj de hora argentina.
   Cada tarjeta enlaza a YouTube (pesa menos y suma visitas en el canal).

   PORTADA = ÚLTIMO SHORT SUBIDO:
   La primera tarjeta es la portada y debe ser el short más reciente.
   Hoy se actualiza a mano en ULTIMO_SHORT (un solo lugar: titulo y mini)
   cuando se sube un short nuevo; después subir ?v= en index.html.
   DESTINO FIJO pedido por Cé: al tocar cualquier miniatura/portada se va
   directo a https://www.youtube.com/@intensaradio/shorts (tal cual).

   AUTOMÁTICO (listo para activar): si se completa YT_CHANNEL_ID con el ID
   del canal (empieza con "UC", se ve en YouTube Studio > Configuración >
   Canal > Configuración avanzada), la portada intenta actualizarse sola
   desde el RSS público de la lista de Shorts del canal (playlist UUSH…),
   vía un lector RSS público porque YouTube no permite leer su RSS directo
   desde el navegador (CORS). Si esa lectura falla, queda la portada
   configurada en ULTIMO_SHORT. Sin el channel ID, NO se actualiza solo. */
(function () {
  var YT_SHORTS = "https://www.youtube.com/@intensaradio/shorts";
  var YT_CHANNEL_ID = ""; /* ej. "UCxxxxxxxxxxxxxxxxxxxxxx" */
  var BASE = "https://lhatspnvxujisxyigvbp.supabase.co/storage/v1/object/public/chat-imagenes/shorts/";

  /* ▼▼ PORTADA: último short subido a YouTube (actualizar acá) ▼▼ */
  var ULTIMO_SHORT = {
    titulo: "Seres de fuego sin humo",
    mini: BASE + "miniatura-shorts-arenas-1.jpg"
  };
  /* ▲▲ fin portada ▲▲ */

  var RI_SHORTS = [
    { titulo: "¿Realmente le pedirías tres deseos?", mini: BASE + "mini-arenas-2.jpg" },
    { titulo: "Escuchá y chateá en vivo", mini: BASE + "miniatura-shorts-promo-radio-v2.jpg" }
  ];

  var css = ""
    + ".shorts-sec{margin:18px 0 4px}"
    + ".shorts-row{display:flex;gap:12px;overflow-x:auto;padding:6px 2px 12px;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:thin}"
    + ".short-card{flex:0 0 auto;width:104px;scroll-snap-align:start;display:block;text-decoration:none;text-align:center;font-family:inherit}"
    + ".short-thumb{position:relative;display:block;width:104px;height:185px;border-radius:14px;overflow:hidden;border:2px solid var(--magenta,#ff2fd6);box-shadow:0 0 14px rgba(255,47,214,.45)}"
    + ".short-thumb img{width:100%;height:100%;object-fit:cover;display:block}"
    + ".short-play{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}"
    + ".short-play span{width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,#ff2fd6,#00e5ff);display:flex;align-items:center;justify-content:center;color:#fff;font-size:17px;padding-left:3px;box-shadow:0 0 16px rgba(0,229,255,.7)}"
    + ".short-badge{position:absolute;top:7px;left:7px;background:linear-gradient(135deg,#ff2fd6,#00e5ff);color:#fff;font-size:10px;font-weight:800;letter-spacing:.5px;padding:3px 8px;border-radius:999px;box-shadow:0 0 10px rgba(0,229,255,.7)}"
    + ".short-title{display:block;margin-top:7px;font-size:12.5px;line-height:1.25;color:var(--text,#fff);font-weight:600}"
    + "@media(min-width:700px){.short-card{width:124px}.short-thumb{width:124px;height:220px}}"
    + ".shorts-yt{display:inline-block;margin:2px 0 10px;padding:8px 18px;border-radius:999px;background:linear-gradient(135deg,#ff2fd6,#00e5ff);color:#fff;font-weight:700;font-size:14px;text-decoration:none;box-shadow:0 0 14px rgba(0,229,255,.55)}";

  function tarjeta(s, esPortada) {
    var href = YT_SHORTS; /* destino fijo: página de Shorts del canal */
    return '<a class="short-card' + (esPortada ? " short-cover" : "") + '" href="' + href + '" target="_blank" rel="noopener noreferrer" aria-label="Ver short en YouTube: ' + s.titulo + '">'
      + '<span class="short-thumb"><img loading="lazy" decoding="async" src="' + s.mini + '" alt="' + s.titulo + '">'
      + (esPortada ? '<span class="short-badge">ÚLTIMO SHORT</span>' : "")
      + '<span class="short-play"><span>▶</span></span></span>'
      + '<span class="short-title">' + s.titulo + "</span></a>";
  }

  /* Intento automático de portada: RSS de la lista de Shorts del canal.
     Solo corre si YT_CHANNEL_ID está completo. Ante cualquier falla,
     no toca nada y queda la portada configurada a mano. */
  function actualizarPortadaAutomatica(sec) {
    if (!YT_CHANNEL_ID || YT_CHANNEL_ID.indexOf("UC") !== 0 || !window.fetch) return;
    var playlist = "UUSH" + YT_CHANNEL_ID.slice(2);
    var rss = "https://www.youtube.com/feeds/videos.xml?playlist_id=" + playlist;
    var lector = "https://api.rss2json.com/v1/api.json?rss_url=" + encodeURIComponent(rss);
    fetch(lector).then(function (r) { return r.json(); }).then(function (data) {
      if (!data || !data.items || !data.items.length) return;
      var item = data.items[0];
      var m = /[?&]v=([\w-]{6,})/.exec(item.link || "") || /shorts\/([\w-]{6,})/.exec(item.link || "");
      if (!m) return;
      var cover = sec.querySelector(".short-cover");
      if (!cover) return;
      /* el destino NO cambia: sigue yendo a la página de Shorts del canal */
      var img = cover.querySelector("img");
      if (img) img.src = "https://i.ytimg.com/vi/" + m[1] + "/hqdefault.jpg";
      var tit = cover.querySelector(".short-title");
      if (tit && item.title) tit.textContent = item.title;
    }).catch(function () { /* queda la portada manual */ });
  }

  function init() {
    var clock = document.querySelector(".chat-sec .clock-box");
    if (!clock || document.querySelector(".shorts-sec")) return;
    var style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);

    var sec = document.createElement("div");
    sec.className = "shorts-sec";
    var cards = tarjeta(ULTIMO_SHORT, true)
      + RI_SHORTS.map(function (s) { return tarjeta(s, false); }).join("");
    sec.innerHTML = '<h2 class="sec">🎬 NUESTROS SHORTS</h2><div class="shorts-row">' + cards + "</div>"
      + '<div style="text-align:center"><a class="shorts-yt" href="' + YT_SHORTS + '" target="_blank" rel="noopener noreferrer">▶ Ver todos en YouTube</a></div>';
    clock.parentNode.insertBefore(sec, clock);
    actualizarPortadaAutomatica(sec);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
