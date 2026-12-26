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

   TARJETA EL MENSAJERO (26/12/2026): al lado del último short, con su
   miniatura; al tocarla abre un modal vertical con el reel MP4
   (preload="none": no pesa hasta el toque) y debajo el botón
   "📰 Ir al Mensajero" al semanario.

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

  /* ▼▼ REEL EL MENSAJERO ▼▼ */
  var MENSAJERO = {
    titulo: "Todo lo que buscás, en un solo lugar",
    mini: "https://lhatspnvxujisxyigvbp.supabase.co/storage/v1/object/public/chat-imagenes/mensajero/miniatura-reel-mensajero-hiperrealista.jpg",
    video: "https://lhatspnvxujisxyigvbp.supabase.co/storage/v1/object/public/chat-imagenes/mensajero/reel-mensajero-hiperrealista.mp4",
    sitio: "https://el-mensajero-noticias.vercel.app/"
  };
  /* ▲▲ fin reel ▲▲ */

  var css = ""
    + ".shorts-sec{margin:18px 0 4px}"
    + ".shorts-row{display:flex;justify-content:center;align-items:flex-start;gap:14px;padding:6px 2px 12px}"
    + ".short-col{flex:0 1 auto;width:min(150px,calc((100% - 14px)/2));display:flex;flex-direction:column;align-items:center}"
    + ".short-card{flex:0 0 auto;width:100%;display:block;text-decoration:none;text-align:center;font-family:inherit;background:none;border:none;padding:0;cursor:pointer}"
    + ".short-thumb{position:relative;display:block;width:100%;aspect-ratio:9/16;border-radius:16px;overflow:hidden;border:2px solid var(--magenta,#ff2fd6);box-shadow:0 0 18px rgba(255,47,214,.5);box-sizing:border-box}"
    + ".short-thumb img{width:100%;height:100%;object-fit:cover;display:block}"
    + ".short-play{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}"
    + ".short-play span{width:52px;height:52px;border-radius:50%;background:linear-gradient(135deg,#ff2fd6,#00e5ff);display:flex;align-items:center;justify-content:center;color:#fff;font-size:21px;padding-left:4px;box-shadow:0 0 18px rgba(0,229,255,.7)}"
    + ".short-badge{position:absolute;top:9px;left:9px;background:linear-gradient(135deg,#ff2fd6,#00e5ff);color:#fff;font-size:11.5px;font-weight:800;letter-spacing:.5px;padding:4px 10px;border-radius:999px;box-shadow:0 0 10px rgba(0,229,255,.7)}"
    + ".mensajero-thumb{border-color:#ff1a1a;box-shadow:0 0 18px rgba(255,26,26,.65)}"
    + ".mensajero-badge{background:linear-gradient(135deg,#ff1a1a,#b30000);color:#fff;box-shadow:0 0 10px rgba(255,26,26,.85)}"
    + ".mensajero-play span{background:linear-gradient(135deg,#ff1a1a,#b30000);color:#fff;box-shadow:0 0 18px rgba(255,26,26,.8)}"
    + ".short-title{display:block;margin-top:9px;min-height:36px;font-size:14.5px;line-height:1.25;color:var(--text,#fff);font-weight:700}"
    + ".shorts-all{display:block;width:100%;box-sizing:border-box;margin:2px auto 14px;padding:10px 8px;border-radius:999px;background:linear-gradient(135deg,#ff2fd6,#00e5ff);color:#fff;font-weight:800;font-size:14px;text-decoration:none;text-align:center;box-shadow:0 0 18px rgba(0,229,255,.55);font-family:inherit}"
    + ".mensajero-btn{display:block;width:100%;box-sizing:border-box;margin:2px auto 14px;padding:10px 8px;border-radius:999px;background:#0b1e3a;border:2px solid #ff1a1a;color:#fff;font-weight:800;font-size:14px;text-decoration:none;text-align:center;box-shadow:0 0 18px rgba(255,26,26,.55);font-family:inherit}"
    + ".reel-overlay{position:fixed;inset:0;background:rgba(0,0,0,.88);z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box}"
    + ".reel-box{position:relative}"
    + ".reel-box video{display:block;height:min(90dvh,calc((100vw - 32px)*16/9));aspect-ratio:9/16;max-width:calc(100vw - 32px);border-radius:16px;background:#000;object-fit:contain}"
    + ".reel-close{position:absolute;top:8px;right:8px;z-index:2;width:40px;height:40px;border-radius:50%;border:2px solid #ff1a1a;background:rgba(11,30,58,.85);color:#fff;font-size:19px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}"
    + "@media(min-width:700px){.short-col{width:170px}.short-thumb{width:170px;height:302px}}"
    + "";

  function tarjeta(s, esPortada) {
    var href = YT_SHORTS; /* destino fijo: página de Shorts del canal */
    return '<a class="short-card' + (esPortada ? " short-cover" : "") + '" href="' + href + '" target="_blank" rel="noopener noreferrer" aria-label="Ver short en YouTube: ' + s.titulo + '">'
      + '<span class="short-thumb"><img loading="lazy" decoding="async" src="' + s.mini + '" alt="' + s.titulo + '">'
      + (esPortada ? '<span class="short-badge">ÚLTIMO SHORT</span>' : "")
      + '<span class="short-play"><span>▶</span></span></span>'
      + '<span class="short-title">' + s.titulo + "</span></a>";
  }

  function tarjetaMensajero() {
    return '<button type="button" class="short-card mensajero-card" aria-label="Ver reel de El Mensajero: ' + MENSAJERO.titulo + '">'
      + '<span class="short-thumb mensajero-thumb"><img loading="lazy" decoding="async" src="' + MENSAJERO.mini + '" alt="' + MENSAJERO.titulo + '">'
      + '<span class="short-badge mensajero-badge">📰 EL MENSAJERO</span>'
      + '<span class="short-play mensajero-play"><span>▶</span></span></span>'
      + '<span class="short-title">' + MENSAJERO.titulo + "</span></button>";
  }

  /* Modal vertical con el reel: se crea al tocar y se limpia al cerrar */
  function abrirReel() {
    if (document.querySelector(".reel-overlay")) return;
    var prevOverflow = document.body.style.overflow;
    var overlay = document.createElement("div");
    overlay.className = "reel-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-label", "Reel de El Mensajero");
    overlay.innerHTML = '<div class="reel-box">'
      + '<button type="button" class="reel-close" aria-label="Cerrar">✕</button>'
      + '<video controls autoplay playsinline preload="none" poster="' + MENSAJERO.mini + '" src="' + MENSAJERO.video + '"></video>'
      + "</div>";
    document.body.appendChild(overlay);
    document.body.style.overflow = "hidden";
    var video = overlay.querySelector("video");
    function cerrar() {
      document.removeEventListener("keydown", onKey);
      try { video.pause(); } catch (e) {}
      video.removeAttribute("src");
      try { video.load(); } catch (e) {}
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      document.body.style.overflow = prevOverflow;
    }
    function onKey(ev) { if (ev.key === "Escape") cerrar(); }
    document.addEventListener("keydown", onKey);
    overlay.querySelector(".reel-close").addEventListener("click", cerrar);
    overlay.addEventListener("click", function (ev) { if (ev.target === overlay) cerrar(); });
    var p = video.play();
    if (p && p.catch) p.catch(function () { /* queda el botón play nativo */ });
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
      + '<div class="short-col">' + tarjeta(ULTIMO_SHORT, true)
      + '<a class="shorts-all" href="' + YT_SHORTS + '" target="_blank" rel="noopener noreferrer">▶ Ver todos los Shorts</a></div>'
      + '<div class="short-col">' + tarjetaMensajero()
      + '<a class="mensajero-btn" href="' + MENSAJERO.sitio + '" target="_blank" rel="noopener noreferrer">📰 Ir al Mensajero</a></div>'
      + "</div>";
    clock.parentNode.insertBefore(sec, clock);
    var card = sec.querySelector(".mensajero-card");
    if (card) card.addEventListener("click", abrirReel);
    actualizarPortadaAutomatica(sec);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
