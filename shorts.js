/* Apartado Shorts/Reels — Radio Intensa (26/12/2026)
   Se inserta abajo del chat y arriba del reloj de hora argentina.
   Cada tarjeta enlaza a YouTube (pesa menos y suma visitas en el canal).

   PORTADA = ÚLTIMO SHORT SUBIDO:
   SOLO queda la portada "ÚLTIMO SHORT" (pedido de Cé 26/12/2026):
   una sola tarjeta centrada, donde siempre va cargado el último short.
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

  var css = ""
    + ".shorts-sec{margin:18px 0 4px}"
    + ".shorts-row{display:flex;justify-content:center;padding:6px 2px 12px}"
    + ".short-card{flex:0 0 auto;width:150px;display:block;text-decoration:none;text-align:center;font-family:inherit}"
    + ".short-thumb{position:relative;display:block;width:150px;height:267px;border-radius:16px;overflow:hidden;border:2px solid var(--magenta,#ff2fd6);box-shadow:0 0 18px rgba(255,47,214,.5)}"
    + ".short-thumb img{width:100%;height:100%;object-fit:cover;display:block}"
    + ".short-play{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}"
    + ".short-play span{width:52px;height:52px;border-radius:50%;background:linear-gradient(135deg,#ff2fd6,#00e5ff);display:flex;align-items:center;justify-content:center;color:#fff;font-size:21px;padding-left:4px;box-shadow:0 0 18px rgba(0,229,255,.7)}"
    + ".short-badge{position:absolute;top:9px;left:9px;background:linear-gradient(135deg,#ff2fd6,#00e5ff);color:#fff;font-size:11.5px;font-weight:800;letter-spacing:.5px;padding:4px 10px;border-radius:999px;box-shadow:0 0 10px rgba(0,229,255,.7)}"
    + ".short-title{display:block;margin-top:9px;font-size:14.5px;line-height:1.25;color:var(--text,#fff);font-weight:700}"
    + ".shorts-all{display:block;width:max-content;max-width:90%;margin:2px auto 14px;padding:10px 22px;border-radius:999px;background:linear-gradient(135deg,#ff2fd6,#00e5ff);color:#fff;font-weight:800;font-size:15px;text-decoration:none;text-align:center;box-shadow:0 0 18px rgba(0,229,255,.55);font-family:inherit}"
    + "@media(min-width:700px){.short-card{width:170px}.short-thumb{width:170px;height:302px}}"
    + "";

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
    sec.innerHTML = '<h2 class="sec">🎬 NUESTROS SHORTS</h2><div class="shorts-row">'
      + tarjeta(ULTIMO_SHORT, true) + "</div>"
      + '<a class="shorts-all" href="' + YT_SHORTS + '" target="_blank" rel="noopener noreferrer">▶ Ver todos los Shorts</a>';
    clock.parentNode.insertBefore(sec, clock);
    actualizarPortadaAutomatica(sec);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
