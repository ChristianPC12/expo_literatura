/* ============================================================
   Revista Literaria — flipbook (StPageFlip)
   Vanilla JS, sin build, rutas relativas, sin storage.
   ============================================================ */
(function () {
  "use strict";

  var intro    = document.getElementById("intro");
  var stage    = document.getElementById("stage");
  var btnPres  = document.getElementById("btnPresentar");
  var firstBook = document.getElementById("book");
  var bookWrap  = firstBook.parentNode;   // contenedor ESTABLE (.book-wrap)

  var pageFlip = null;
  var presenting = false;   // estamos en modo presentación
  var building = false;     // hay una construcción en curso (evita choques)

  // Copia del HTML original de las páginas. IMPORTANTE: StPageFlip.destroy()
  // ELIMINA el elemento #book del DOM, así que en cada construcción creamos
  // un #book nuevo dentro de .book-wrap en vez de reutilizar el anterior.
  var pagesTemplate = firstBook.innerHTML;

  /* -------- Dimensiones del libro según la ventana -------- */
  function computeSize() {
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var availW = vw - 40;
    var availH = vh - 40;

    var ratio = 0.70;             // ancho/alto de UNA página (retrato)
    var single = vw < 760;        // móvil: una sola página
    var across = single ? 1 : 2;  // páginas visibles a lo ancho

    var pageH = availH;
    var pageW = pageH * ratio;
    if (pageW * across > availW) {
      pageW = availW / across;
      pageH = pageW / ratio;
    }
    return {
      w: Math.max(240, Math.round(pageW)),
      h: Math.max(340, Math.round(pageH)),
      single: single
    };
  }

  /* -------- Construir el libro (una sola instancia a la vez) -------- */
  function buildBook() {
    if (building) return;
    building = true;

    teardownBook();               // quita instancia previa y limpia .book-wrap

    // #book NUEVO cada vez (el anterior lo eliminó destroy()).
    var book = document.createElement("div");
    book.id = "book";
    book.className = "book";
    book.innerHTML = pagesTemplate;
    bookWrap.appendChild(book);

    var s = computeSize();
    book.style.width  = (s.single ? s.w : s.w * 2) + "px";
    book.style.height = s.h + "px";

    try {
      pageFlip = new St.PageFlip(book, {
        width: s.w,
        height: s.h,
        size: "fixed",
        showCover: true,
        usePortrait: s.single,   // false en desktop => siempre 2 páginas
        autoSize: false,
        mobileScrollSupport: false,
        maxShadowOpacity: 0.5,
        drawShadow: true,
        flippingTime: 800,
        swipeDistance: 30,
        clickEventForward: true,
        useMouseEvents: true
      });
      pageFlip.loadFromHTML(book.querySelectorAll(".page"));
    } catch (e) {
      pageFlip = null;
    }
    building = false;
  }

  /* -------- Destruir la instancia y limpiar el contenedor -------- */
  function teardownBook() {
    if (pageFlip) {
      try { pageFlip.destroy(); } catch (e) {}   // esto ya remueve el #book
      pageFlip = null;
    }
    if (bookWrap) { bookWrap.innerHTML = ""; }     // por si quedó algún resto
  }

  /* -------- Entrar en presentación -------- */
  function presentar() {
    if (presenting) return;
    presenting = true;
    intro.hidden = true;
    stage.hidden = false;

    var el = document.documentElement;
    var req = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;

    // Construimos DESPUÉS de que el fullscreen se estabilice, para medir
    // con las dimensiones finales y no chocar con los "resize" de transición.
    if (req) {
      var p;
      try { p = req.call(el); } catch (e) { p = null; }
      if (p && typeof p.then === "function") {
        p.then(function () { requestAnimationFrame(buildBook); })
         .catch(function () { requestAnimationFrame(buildBook); });
      } else {
        requestAnimationFrame(buildBook);
      }
    } else {
      requestAnimationFrame(buildBook);
    }
    // Salvavidas: si por lo que sea no se construyó, forzamos a los 600ms.
    setTimeout(function () { if (presenting && !pageFlip) buildBook(); }, 600);
  }

  /* -------- Salir de presentación -------- */
  function salir() {
    if (!presenting) return;
    presenting = false;
    teardownBook();
    stage.hidden = true;
    intro.hidden = false;
    if (document.fullscreenElement || document.webkitFullscreenElement) {
      var exit = document.exitFullscreen || document.webkitExitFullscreen || document.msExitFullscreen;
      if (exit) { try { exit.call(document); } catch (e) {} }
    }
  }

  /* -------- Navegación -------- */
  function next() { if (pageFlip) pageFlip.flipNext(); }
  function prev() { if (pageFlip) pageFlip.flipPrev(); }

  /* ===================== Eventos ===================== */
  btnPres.addEventListener("click", presentar);

  document.addEventListener("keydown", function (e) {
    if (!presenting) return;
    if (e.key === "ArrowRight") { next(); }
    else if (e.key === "ArrowLeft") { prev(); }
    else if (e.key === "Escape") { salir(); }
  });

  // Esc en pantalla completa: el navegador sale de fullscreen por su cuenta;
  // detectamos ese cambio y volvemos a la portada de forma fiable.
  function onFsChange() {
    var fs = document.fullscreenElement || document.webkitFullscreenElement;
    if (!fs && presenting) { salir(); }
  }
  document.addEventListener("fullscreenchange", onFsChange);
  document.addEventListener("webkitfullscreenchange", onFsChange);

  // Redimensionar la ventana DURANTE la presentación (no la transición de
  // fullscreen): reconstruimos el libro, con buen margen para no solaparnos.
  var resizeTimer = null;
  window.addEventListener("resize", function () {
    if (!presenting) return;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      if (!presenting) return;
      var idx = pageFlip ? pageFlip.getCurrentPageIndex() : 0;
      buildBook();
      if (idx > 0 && pageFlip) { try { pageFlip.turnToPage(idx); } catch (e) {} }
    }, 400);
  });

})();
