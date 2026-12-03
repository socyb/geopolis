/* ==========================================================================
   Geopolítica Internacional · FCA UNAM · Grupo 1541 · Semestre 2027-1
   ========================================================================== */
(() => {
  "use strict";

  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  /* ── Tema claro / oscuro ────────────────────────────────────────────── */
  const root = document.documentElement;
  const themeBtn = $("#themeToggle");
  const stored = localStorage.getItem("geopolis27-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    if (themeBtn) {
      themeBtn.textContent = theme === "dark" ? "☀️" : "🌙";
      themeBtn.setAttribute("aria-label", theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
    }
  };
  applyTheme(stored || (prefersDark ? "dark" : "light"));

  themeBtn?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    localStorage.setItem("geopolis27-theme", next);
    applyTheme(next);
  });

  $("#printBtn")?.addEventListener("click", () => window.print());

  /* ── Aviso flotante ─────────────────────────────────────────────────── */
  const toast = $("#toast");
  let toastTimer;
  const say = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-on"), 2600);
  };

  /* ── Imprimir solo una tarjeta ──────────────────────────────────────── */
  // Se imprime una copia de la tarjeta, sola en la hoja. El resto de la página
  // sale de la impresión en lugar de solo ocultarse, así no deja hojas en blanco.
  const printOnly = (card) => {
    if (!card) return;
    const sheet = document.createElement("div");
    sheet.className = "print-sheet";
    const copy = card.cloneNode(true);
    [copy, ...copy.querySelectorAll("[id]")].forEach(el => el.removeAttribute("id"));
    copy.removeAttribute("aria-live");
    sheet.appendChild(copy);
    document.body.appendChild(sheet);
    root.classList.add("print-sheet-on");
    const clean = () => {
      root.classList.remove("print-sheet-on");
      sheet.remove();
      window.removeEventListener("afterprint", clean);
    };
    window.addEventListener("afterprint", clean);
    window.print();
  };

  /* ── Código QR de la página ─────────────────────────────────────────── */
  const qrModal = $("#qrModal");
  if (qrModal) {
    $("#qrBtn")?.addEventListener("click", () => qrModal.showModal());

    // Un clic fuera del recuadro también cierra el marco emergente.
    qrModal.addEventListener("click", (e) => {
      const box = qrModal.getBoundingClientRect();
      const outside =
        e.clientX < box.left || e.clientX > box.right ||
        e.clientY < box.top  || e.clientY > box.bottom;
      if (outside) qrModal.close();
    });

    // El aviso flotante queda debajo del <dialog>, así que confirmamos en el propio botón.
    const copyBtn = $("#qrCopyBtn");
    let copyTimer;
    copyBtn?.addEventListener("click", async () => {
      const url = $("#qrUrl")?.textContent.trim() || location.href;
      let message;
      try {
        await navigator.clipboard.writeText(url);
        message = "Liga copiada ✓";
      } catch {
        message = "No se pudo copiar";
      }
      copyBtn.textContent = message;
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => { copyBtn.textContent = "Copiar liga"; }, 2000);
    });
  }

  /* ── Calendario del curso ───────────────────────────────────────────── */
  // Martes en A-004; jueves en F-101 hasta el 1 de octubre y en A-101 desde el 15.
  // Sin clase el 25 de agosto, el 15 de septiembre (asueto) ni el 22 de octubre: 29 sesiones.
  // «La era del imperio» ocupó dos sesiones (04 y 05) y «La época de la guerra
  // total» otras dos (06 y 07), y «La globalización del peligro» (Dodds) otras dos
  // (08 y 09): la unidad II cierra el 22 de septiembre y la III empieza el 24
  // con Farrell y Newman
  // y las dos últimas sesiones del semestre se juntan el 3 de diciembre.
  // La 29 (3 de diciembre) cierra el curso con las últimas entrevistas y la galería
  // de trabajos finales (recursos/trabajos.html); se muestra desde la tarde del 2.
  // Vive en la portada (versión data-sesion="29"): sesiones/s29.html solo redirige aquí.
  // El Canal de Panamá dejó de ser sesión propia; se ve el 13 de octubre.
  // El 1 de octubre solo hubo primer parcial, y el 6 la unidad III se alarga una
  // sesión con la guerra de los chips (Rodríguez Urbina, actividad 7), en el lugar
  // que tenía Nord Stream: la unidad IV empieza el 8 de octubre.
  // El 8 de octubre no hay clase en el salón: vamos a la conferencia del COMEXI en
  // la Semana Académica. Apple, China y poder estructural (actividad 8) pasa al 13 y
  // cuellos de botella marítimos queda pendiente, igual que Nord Stream.
  // El 15 de octubre es el taller que arranca el trabajo final (del tema a la
  // pregunta de investigación), y minerales críticos pasa al 22.
  // El 20 de octubre llega por fin Nord Stream (Virág y Tancsa, actividad 9), que
  // cierra la unidad IV; IA y cadenas de suministro sale del calendario.
  // El 22 de octubre no hubo clase: las sesiones siguientes conservan su fecha y se
  // renumeran. El 27 se leyó la Franja y la Ruta (OBOR/BRI), sin versión propia, y
  // el 29 es el taller del estado del arte. El 3 de noviembre, estrategias de
  // empresas multinacionales con el caso 7-Eleven (Yahagi y Kar, actividad 11).
  // El 29 de septiembre se leyó a Wade, la nueva guerra fría (dos alumnos presentaron
  // ahí el primer parcial por adelantado). El 5 de noviembre se vio el video de
  // Veritasium sobre teoría de juegos. El 10 se trabaja la actividad 12: capítulos 1 y 2 de Global Value Chains and Geopolitical
  // Uncertainty, como base para decidir ante un riesgo.
  // De la 23 a la 29 solo están fijos la lectura del 17 de noviembre (actividad 13,
  // Fornes y Mendez), el segundo parcial del 19, el Foro de Vinculación y
  // Emprendimiento del 24 (en el Centro de Exposiciones y Congresos UNAM, en lugar de
  // la clase) y la entrega del trabajo final, que pasó del 26 de noviembre al 1 de
  // diciembre, al correo semsocan2019@gmail.com. Lo demás queda sin título hasta que se dé.
  // Las sesiones se siguen por fecha: ninguna versión fija la portada.
  // Todas las sesiones tienen página propia en sesiones/.
  // El séptimo campo, cuando existe, es la versión de la página que dejó esa sesión.
  // El octavo, la hora a la que se abre una versión preparada con anticipación.
  // El noveno, el momento (AAAA-MM-DDTHH:MM, hora de Ciudad de México) desde el que
  // una sesión ya se muestra como la actual, antes de su fecha: la víspera, por ejemplo.
  const sessions = [
    [ 1,"2026-08-18","A-004","Mesa de brújulas","Nos conocemos · desde dónde miramos el mundo","I","sesiones/s01-mesa-de-brujulas.html"],
    [ 2,"2026-08-20","F-101","Geopolítica clásica y crítica","Escalas · posición · representación","I","sesiones/s02-geopolitica-critica.html"],
    [ 3,"2026-08-27","F-101","Geopolítica crítica y el poder de los mapas","Marcos · proyecciones · contracartografía","I","sesiones/s03-poder-de-los-mapas.html"],
    [ 4,"2026-09-01","A-004","La era del imperio","Hobsbawm · orden territorial · comercio","II","sesiones/s04-la-era-del-imperio.html"],
    [ 5,"2026-09-03","F-101","La era del imperio (II)","Documental · conquista formal e imperio informal","II","sesiones/s05-la-era-del-imperio-ii.html"],
    [ 6,"2026-09-08","A-004","La época de la guerra total","Movilización · industria · frontera","II","sesiones/s06-la-epoca-de-la-guerra-total.html"],
    [ 7,"2026-09-10","F-101","La época de la guerra total (II)","Documental · de la guerra total a la guerra fría","II","sesiones/s07-la-epoca-de-la-guerra-total-ii.html"],
    [ 8,"2026-09-17","F-101","La globalización del peligro","Dodds · quién dibuja las líneas · quién nombra la amenaza","II","sesiones/s08-la-globalizacion-del-peligro.html"],
    [ 9,"2026-09-22","A-004","La globalización del peligro (II)","Carrera nuclear · teoría de juegos · apartheid global","II","sesiones/s09-la-globalizacion-del-peligro-ii.html"],
    [10,"2026-09-24","F-101","La economía convertida en arma","Farrell y Newman · cuellos de botella · coerción económica","III","sesiones/s10-la-economia-convertida-en-arma.html"],
    [11,"2026-09-29","A-004","La nueva guerra fría","Wade · Estados Unidos, China y Rusia · cuatro frentes","III","sesiones/s11-la-nueva-guerra-fria.html"],
    [12,"2026-10-01","F-101","Primer parcial","Ensayo argumentado · Dodds, Hobsbawm, Farrell y Newman, Wade","III","sesiones/s12-primer-parcial.html"],
    [13,"2026-10-06","A-004","La armamentización de los chips","Rodríguez Urbina · litografía · Taiwán · 2023 contra 2026","III","sesiones/s13-la-armamentizacion-de-los-chips.html"],
    [14,"2026-10-08","Auditorio Pérez del Toro","Semana Académica: conferencia del COMEXI","Vanessa Zárate · Consejo Mexicano de Asuntos Internacionales","IV","sesiones/s14-conferencia-comexi.html"],
    [15,"2026-10-13","A-004","Apple, China y poder estructural","McGee · cadenas globales de valor · actividad 8","IV","sesiones/s15-apple-china-y-poder-estructural.html"],
    [16,"2026-10-15","A-101","Del tema a la pregunta","Taller · equipos · pregunta de investigación","IV","sesiones/s16-del-tema-a-la-pregunta.html"],
    [17,"2026-10-20","A-004","Nord Stream","Virág y Tancsa · gas · actividad 9","IV","sesiones/s17-nord-stream.html"],
    [18,"2026-10-27","A-004","La Franja y la Ruta","Lectura de OBOR/BRI · infraestructura · financiamiento","V","sesiones/s18-la-franja-y-la-ruta.html"],
    [19,"2026-10-29","A-101","Taller: el estado del arte","Fuentes · verificación · APA 7, Chicago o MLA","V","sesiones/s19-el-estado-del-arte.html"],
    [20,"2026-11-03","A-004","7-Eleven: copiar, adaptar o reinventar","Yahagi y Kar · modelo de negocio · actividad 11","V","sesiones/s20-7-eleven.html"],
    [21,"2026-11-05","A-101","Teoría de juegos: por qué cooperar","Veritasium · dilema del prisionero · toma y daca","V","sesiones/s21-teoria-de-juegos.html"],
    [22,"2026-11-10","A-004","Cadenas globales de valor e incertidumbre geopolítica","Capítulos 1 y 2 · riesgos y decisiones · actividad 12","V","sesiones/s22-cadenas-globales-de-valor.html"],
    [23,"2026-11-12","A-101","","","V","sesiones/s23.html",null,"2026-11-11T20:00"],
    [24,"2026-11-17","A-004","China y América Latina","Fornes y Mendez · un país de la región · actividad 13","V","sesiones/s24-china-y-america-latina.html"],
    [25,"2026-11-19","A-101","Segundo examen parcial","","VI","sesiones/s25-segundo-parcial.html"],
    [26,"2026-11-24","Centro de Exposiciones y Congresos UNAM","Foro de Vinculación y Emprendimiento","Inauguración · 09:00 · transporte de la Facultad a las 08:30","VI","sesiones/s26-foro-de-vinculacion.html"],
    [27,"2026-11-26","A-101","Geopolítica de la construcción de poder","Dallanegra Pedraza · integración latinoamericana · actividad 14","VI","sesiones/s27.html",null,"2026-11-25T20:00"],
    [28,"2026-12-01","A-004","Entrega del trabajo final","Por correo · un PDF con su planteamiento, pregunta, estado del arte y referencias","VI","sesiones/s28-entrega-del-trabajo-final.html"],
    [29,"2026-12-03","A-101","Entrevistas y cierre del curso","Cinco entrevistas · la galería de trabajos finales","VI","#sesion-actual",null,"2026-12-02T18:00"]
  ].map(([number, date, room, title, subtitle, unit, href, opens, from]) => ({ number, date, room, title, subtitle, unit, href, opens, from }));

  const MONTHS = { "01":"ene","02":"feb","03":"mar","04":"abr","05":"may","06":"jun",
                   "07":"jul","08":"ago","09":"sep","10":"oct","11":"nov","12":"dic" };

  // ?fecha=AAAA-MM-DD fuerza un día (a mediodía); ?fecha=AAAA-MM-DDTHH:MM, también la hora.
  const queryDate = new URLSearchParams(location.search).get("fecha");
  const clockNow = Object.fromEntries(new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Mexico_City", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23"
  }).formatToParts(new Date()).map(p => [p.type, p.value]));
  const localNow = `${clockNow.year}-${clockNow.month}-${clockNow.day}T${clockNow.hour}:${clockNow.minute}`;

  // La fecha de consulta usa el día real de Ciudad de México, incluso en una vista previa.
  const citationAccessDate = $("#citationAccessDate");
  if (citationAccessDate) {
    citationAccessDate.dateTime = localNow.slice(0, 10);
    citationAccessDate.textContent = new Intl.DateTimeFormat("es-MX", {
      timeZone: "America/Mexico_City", day: "numeric", month: "long", year: "numeric"
    }).format(new Date(`${localNow}:00-06:00`));
  }
  const queryHour = new URLSearchParams(location.search).get("hora");
  const validHour = /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(queryHour || "") ? queryHour : "12:00";
  const requestedNow = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(queryDate || "") ? queryDate
                     : /^\d{4}-\d{2}-\d{2}$/.test(queryDate || "") ? `${queryDate}T${validHour}` : null;
  // Ciudad de México usa UTC−06:00 durante este semestre. La vista previa usa
  // esa misma zona, aunque el dispositivo esté en otro país.
  const previewTime = requestedNow ? Date.parse(`${requestedNow}:00-06:00`) : NaN;
  const isPreview = Number.isFinite(previewTime)
    && new Date(previewTime - 6 * 3600e3).toISOString().slice(0, 16) === requestedNow;
  const now = isPreview ? requestedNow : localNow;
  const today = now.slice(0, 10);
  const cursor = today < sessions[0].date ? sessions[0].date : today;

  // La portada lleva la versión de una sesión concreta, y se publica la víspera:
  // esa sesión es la vigente aunque su fecha todavía no llegue. Con ?fecha= manda
  // el calendario, para poder recorrer el semestre día por día.
  let published = sessions.find(s => s.href === "#sesion-actual");

  // Una versión preparada con anticipación puede llevar hora de apertura (el
  // octavo campo). Hasta esa hora de su día sigue al frente la versión anterior,
  // que mientras tanto vuelve a ser el ancla de la portada.
  if (published?.opens && now < `${published.date}T${published.opens}`) {
    // Conserva segundos y milisegundos: una pestaña abierta desde el lunes
    // también cambia a las 07:00 del jueves. Al volver de suspensión se revisa
    // de nuevo, porque el navegador puede haber detenido sus temporizadores.
    if (!isPreview) {
      const opensAt = Date.parse(`${published.date}T${published.opens}:00-06:00`);
      let releaseTimer;
      const checkRelease = () => {
        clearTimeout(releaseTimer);
        const wait = opensAt - Date.now();
        if (wait <= 0) { location.reload(); return; }
        releaseTimer = setTimeout(checkRelease, Math.min(wait, 2147483647));
      };
      checkRelease();
      window.addEventListener("focus", checkRelease);
      window.addEventListener("pageshow", checkRelease);
      document.addEventListener("visibilitychange", () => {
        if (!document.hidden) checkRelease();
      });
    }
    const before = sessions.filter(s => s.number < published.number && s.href).pop();
    if (before) {
      published.href = undefined;
      before.href = "#sesion-actual";
      published = before;
    }
  }
  const released = s => (s.from && now >= s.from) || (s.date <= cursor && (!s.opens || now >= `${s.date}T${s.opens}`));
  const byDate = sessions.filter(released);
  const current = (!isPreview && published) || byDate[byDate.length - 1] || sessions[0];
  const unlocked  = sessions.filter(s => (s.date <= cursor || released(s) || s.number === current.number) && s.number <= current.number);

  /* ── Versiones de la portada ────────────────────────────────────────── */
  // Mientras una versión espera su hora, la portada lleva dos, cada una en un
  // .s-version con data-sesion. Se ve la de la sesión actual (o la última antes
  // de ella), y lo demás marcado con data-sesion —ligas del menú, botón de la
  // portada, «Trae contigo», fecha del pie— la sigue. El ancla #sesion-actual
  // pasa a la sección [data-ancla] de la versión que se ve.
  const tagged = $$("[data-sesion]");
  if (tagged.length) {
    const nums  = [...new Set(tagged.map(el => Number(el.dataset.sesion)))].sort((a, b) => a - b);
    const shown = nums.filter(n => n <= current.number).pop() ?? nums[0];
    tagged.forEach(el => { el.hidden = Number(el.dataset.sesion) !== shown; });
    $$(".s-version").forEach(v => {
      const anchor = $("[data-ancla]", v);
      if (anchor) anchor.id = Number(v.dataset.sesion) === shown ? "sesion-actual" : `sesion-${v.dataset.sesion}`;
    });
    if (location.hash === "#sesion-actual") $("#sesion-actual")?.scrollIntoView();
  }
  const [y, m, d] = cursor.split("-");
  const pad = n => String(n).padStart(2, "0");

  const dateEl = $("#todayDate");
  if (dateEl) dateEl.textContent = `${Number(d)} ${MONTHS[m]} ${y}`;

  const activeEl = $("#activeSession");
  if (activeEl) activeEl.textContent = current.title ? `${pad(current.number)} · ${current.title}` : pad(current.number);

  const countEl = $("#sessionCount");
  if (countEl) countEl.textContent = `${pad(unlocked.length)} / ${sessions.length}`;

  // Una sesión se abre igual desde la portada que desde una versión archivada.
  // Al recorrer una vista previa, se conserva su fecha y hora en las ligas.
  const inArchive = location.pathname.includes("/sesiones/");
  const withPreview = href => {
    if (!isPreview || href.startsWith("#")) return href;
    const url = new URL(href, location.href);
    url.searchParams.set("fecha", queryDate);
    const hour = new URLSearchParams(location.search).get("hora");
    if (hour) url.searchParams.set("hora", hour);
    const relativePath = href.split(/[?#]/)[0];
    return relativePath + url.search + url.hash;
  };
  const hrefFor = s => !s.href ? null : withPreview(
    s.href.startsWith("#") ? (inArchive ? "../index27.html" + s.href : s.href)
    : (inArchive ? "../" : "") + s.href);

  /* ── Bitácora: las paradas del curso, como en sem3 ───────────────────── */
  // Geopolis conserva una página independiente por sesión. Las paradas son
  // enlaces de navegación, no pestañas: Enter abre la sesión; las flechas
  // recorren las ligas sin cambiar de página. Las fechas de apertura se
  // siguen resolviendo arriba, antes de dibujar las tarjetas.
  const track = $("#tlTrack");
  const line = $("#timeline");

  if (track && line) {
    const hereNumber = Number(track.dataset.here) || 0;
    const stops = [];
    const shortDate = date => `${Number(date.slice(8))} ${MONTHS[date.slice(5, 7)]}`;

    track.replaceChildren(...unlocked.map(s => {
      const isCurrent = s.number === current.number;
      const isHere = s.number === hereNumber;
      const isSelected = hereNumber ? isHere : isCurrent;
      const link = isHere ? null : hrefFor(s);
      const stop = document.createElement(link ? "a" : "span");
      stop.className = "tl-stop"
        + (isCurrent ? " is-live" : "")
        + (isSelected ? " is-selected" : "")
        + (!s.href && !isHere ? " is-locked" : "");
      stop.dataset.session = String(s.number);
      if (link) {
        stop.href = link;
        stops.push(stop);
      }
      if (isSelected) stop.setAttribute("aria-current", isHere ? "page" : "true");
      if (!s.href && !isHere) stop.setAttribute("aria-disabled", "true");

      const mark = document.createElement("span");
      mark.className = "tl-mark";
      mark.setAttribute("aria-hidden", "true");
      const card = document.createElement("span");
      card.className = "tl-card";
      const num = document.createElement("span");
      num.className = "tl-num";
      num.textContent = `Sesión ${pad(s.number)}`;
      const when = document.createElement("time");
      when.dateTime = s.date;
      when.textContent = `${shortDate(s.date)} · ${s.room}`;
      const title = document.createElement("strong");
      title.textContent = s.title;
      const subtitle = document.createElement("small");
      subtitle.textContent = s.subtitle;
      const tag = document.createElement("span");
      tag.className = "tl-tag";
      tag.textContent = isHere ? "Estás aquí" : isCurrent ? "Sesión actual" : `Unidad ${s.unit}`;
      card.append(num, when, title, subtitle, tag);
      // En la tarjeta de la sesión actual, un letrero que diga que se abre con un clic.
      if (isCurrent && link) {
        const go = document.createElement("span");
        go.className = "tl-go";
        // En la portada, la sesión actual está en esta misma página: se señala hacia abajo.
        go.innerHTML = s.href.startsWith("#") && !inArchive
          ? 'Está aquí abajo <span aria-hidden="true">↓</span>'
          : 'Da clic aquí para entrar <span aria-hidden="true">→</span>';
        card.appendChild(go);
      }
      stop.append(mark, card);
      return stop;
    }));

    const remaining = sessions.length - unlocked.length;
    if (remaining > 0) {
      const rest = document.createElement("span");
      rest.className = "tl-stop is-locked";
      const mark = document.createElement("span");
      mark.className = "tl-mark";
      mark.setAttribute("aria-hidden", "true");
      const card = document.createElement("span");
      card.className = "tl-card";
      const label = document.createElement("span");
      label.className = "tl-num";
      label.textContent = "Por recorrer";
      const when = document.createElement("time");
      when.dateTime = sessions[sessions.length - 1].date;
      when.textContent = `Hasta el ${shortDate(when.dateTime)}`;
      const title = document.createElement("strong");
      title.textContent = `${remaining} ${remaining === 1 ? "sesión" : "sesiones"}`;
      card.append(label, when, title);
      rest.append(mark, card);
      track.appendChild(rest);
    }

    // El centrado solo desplaza el riel; nunca mueve la página verticalmente.
    const center = stop => {
      if (!stop) return;
      const offset = stop.getBoundingClientRect().left - line.getBoundingClientRect().left;
      line.scrollLeft += offset - (line.clientWidth - stop.offsetWidth) / 2;
    };
    const arrows = $$("[data-tl-scroll]");
    const controls = $(".tl-controls");
    const updateControls = () => {
      const max = line.scrollWidth - line.clientWidth;
      if (controls) controls.hidden = max <= 1;
      arrows.forEach(button => {
        button.disabled = Number(button.dataset.tlScroll) < 0
          ? line.scrollLeft <= 1 : line.scrollLeft >= max - 1;
      });
    };
    arrows.forEach(button => button.addEventListener("click", () => {
      const amount = Math.max(200, line.clientWidth * .8) * Number(button.dataset.tlScroll);
      line.scrollBy({ left: amount,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }));
    line.addEventListener("scroll", updateControls, { passive: true });
    window.addEventListener("resize", updateControls);
    const centerSelected = () => { center($(".is-selected", track)); updateControls(); };
    requestAnimationFrame(centerSelected);
    document.fonts?.ready.then(centerSelected);

    track.addEventListener("keydown", e => {
      const index = stops.indexOf(document.activeElement);
      if (index < 0) return;
      let next;
      if (e.key === "ArrowRight") next = Math.min(stops.length - 1, index + 1);
      if (e.key === "ArrowLeft") next = Math.max(0, index - 1);
      if (e.key === "Home") next = 0;
      if (e.key === "End") next = stops.length - 1;
      if (next === undefined) return;
      e.preventDefault();
      stops[next].focus({ preventScroll: true });
      center(stops[next]);
      updateControls();
    });
    // Los enlaces de regreso desde el archivo también conservan la vista previa.
    $$('a[href="../index27.html#sesiones"], a[href="../index27.html#sesion-actual"]').forEach(a => {
      a.setAttribute("href", withPreview(a.getAttribute("href")));
    });
  }

  /* ── Brújula interactiva ────────────────────────────────────────────── */
  const POINTS = {
    n: {
      label: "Norte · Identidad", accent: "var(--guinda)", tint: "var(--tint-red)",
      question: "¿Cómo te llamas y qué estudias?",
      hint: "Tu nombre, tu carrera y el semestre en el que vas. Si ya trabajas o haces prácticas, cuéntalo: eso también orienta tu mirada.",
      examples: ["nombre", "carrera", "semestre", "trabajo o prácticas"]
    },
    e: {
      label: "Este · Interés", accent: "var(--cobalt)", tint: "var(--tint-blue)",
      question: "¿Qué tema geopolítico te interesa hoy y por qué?",
      hint: "Elige uno solo, el que de verdad te da curiosidad, coraje o preocupación. El «por qué» importa más que el tema.",
      examples: ["aranceles", "migración", "chips", "energía", "agua", "IA", "crimen organizado", "minerales críticos"]
    },
    s: {
      label: "Sur · Territorio", accent: "var(--teal)", tint: "var(--tint-teal)",
      question: "¿Qué región o país sigues más?",
      hint: "Puede ser por familia, por trabajo, por un viaje o por pura fascinación. Vale también una región de México.",
      examples: ["China", "Estados Unidos", "Unión Europea", "Medio Oriente", "Sudamérica", "África", "el sur de México"]
    },
    w: {
      label: "Oeste · Mirada", accent: "var(--amber)", tint: "var(--tint-amber)",
      question: "¿De dónde sacas lo que sabes del mundo?",
      hint: "Tus fuentes y también tu tiempo libre: series, libros, música, deportes, videojuegos. Todo eso arma el lente con el que miras.",
      examples: ["TikTok", "YouTube", "pódcast", "prensa", "X", "clases", "familia", "videojuegos"]
    },
    c: {
      label: "Centro · Rumbo", accent: "var(--plum)", tint: "var(--tint-plum)",
      question: "¿Qué te gustaría poder hacer mejor al final del curso?",
      hint: "Una habilidad concreta. Es la que vamos a entrenar contigo durante el semestre, así que vale la pena pensarla bien.",
      examples: ["argumentar", "escribir un memo", "leer noticias con criterio", "detectar sesgos", "sustentar una decisión"]
    }
  };

  const buttons  = $$(".compass-pt, .compass-hub");
  const detail   = $("#compassDetail");
  const cdKicker = $("#cdKicker");
  const cdQ      = $("#cdQuestion");
  const cdHint   = $("#cdHint");
  const cdEg     = $("#cdExamples");

  const showPoint = (key) => {
    const data = POINTS[key];
    if (!data || !detail) return;

    buttons.forEach(btn => {
      const on = btn.dataset.point === key;
      btn.setAttribute("aria-pressed", String(on));
      btn.style.setProperty("--accent", POINTS[btn.dataset.point]?.accent || "");
      btn.style.setProperty("--accent-tint", POINTS[btn.dataset.point]?.tint || "");
    });

    detail.style.setProperty("--accent", data.accent);
    cdKicker.textContent = data.label;
    cdKicker.style.color = data.accent;
    cdQ.textContent = data.question;
    cdHint.textContent = data.hint;
    cdEg.replaceChildren(...data.examples.map(text => {
      const li = document.createElement("li");
      li.textContent = text;
      return li;
    }));
  };

  buttons.forEach(btn => btn.addEventListener("click", () => showPoint(btn.dataset.point)));
  if (buttons.length) showPoint("n");

  /* ── Constructor de brújula ─────────────────────────────────────────── */
  const FIELDS = [
    { input: "#fName",     out: "#bcName",     key: "name",     copy: "Nombre" },
    { input: "#fInterest", out: "#bcInterest", key: "interest", copy: "Interés (E)" },
    { input: "#fRegion",   out: "#bcRegion",   key: "region",   copy: "Territorio (S)" },
    { input: "#fLens",     out: "#bcLens",     key: "lens",     copy: "Mirada (O)" },
    { input: "#fGoal",     out: "#bcGoal",     key: "goal",     copy: "Rumbo (centro)" },
    { input: "#fNews",     out: "#bcNews",     key: "news",     copy: "Noticia" }
  ];
  const STORE = "geopolis27-brujula";
  const form = $("#builderForm");

  if (form) {
    const render = () => {
      const saved = {};
      FIELDS.forEach(f => {
        const input = $(f.input);
        const out = $(f.out);
        const value = (input?.value || "").trim();
        saved[f.key] = value;
        if (out) out.textContent = value;
      });
      localStorage.setItem(STORE, JSON.stringify(saved));
    };

    try {
      const saved = JSON.parse(localStorage.getItem(STORE) || "{}");
      FIELDS.forEach(f => { const el = $(f.input); if (el && saved[f.key]) el.value = saved[f.key]; });
    } catch { /* almacenamiento no disponible */ }
    render();

    form.addEventListener("input", render);
    form.addEventListener("submit", e => e.preventDefault());

    $("#copyBtn")?.addEventListener("click", async () => {
      const lines = ["MI BRÚJULA GEOPOLÍTICA", "Geopolítica Internacional · FCA UNAM · Grupo 1541 · 2027-1", ""];
      FIELDS.forEach(f => {
        const value = ($(f.input)?.value || "").trim();
        if (value) lines.push(`${f.copy}: ${value}`);
      });

      if (lines.length === 3) { say("Escribe algo primero 🧭"); return; }

      const text = lines.join("\n");
      try {
        await navigator.clipboard.writeText(text);
        say("Brújula copiada ✓");
      } catch {
        const helper = document.createElement("textarea");
        helper.value = text;
        helper.setAttribute("readonly", "");
        helper.style.cssText = "position:fixed;top:-1000px";
        document.body.appendChild(helper);
        helper.select();
        try { document.execCommand("copy"); say("Brújula copiada ✓"); }
        catch { say("No se pudo copiar en este navegador"); }
        helper.remove();
      }
    });

    $("#printCardBtn")?.addEventListener("click", () => printOnly($("#bcard")));

    $("#clearBtn")?.addEventListener("click", () => {
      FIELDS.forEach(f => { const el = $(f.input); if (el) el.value = ""; });
      render();
      say("Brújula en blanco");
      $("#fName")?.focus();
    });
  }
  /* ── Diapositivas (citas de Hobsbawm) ───────────────────────────────── */
  const deck = $("#deck");
  if (deck) {
    const slides = $$(".slide", deck);
    const prev   = $("#deckPrev");
    const next   = $("#deckNext");
    const full   = $("#deckFull");
    const count  = $("#deckCount");
    const bar    = $("#deckBar");
    const jump   = $("#deckJump");
    const total  = slides.length;
    let at = 0;

    const pips = slides.map((_, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "deck-pip";
      b.setAttribute("aria-label", `Ir a la diapositiva ${i + 1} de ${total}`);
      b.addEventListener("click", () => go(i));
      jump?.appendChild(b);
      return b;
    });

    function go(i) {
      at = Math.max(0, Math.min(total - 1, i));
      slides.forEach((s, k) => {
        s.classList.toggle("is-on", k === at);
        s.setAttribute("aria-hidden", String(k !== at));
      });
      pips.forEach((p, k) => p.classList.toggle("is-on", k === at));
      if (count) count.textContent = `${pad(at + 1)} / ${pad(total)}`;
      if (bar) bar.style.width = `${((at + 1) / total) * 100}%`;
      if (prev) prev.disabled = at === 0;
      if (next) next.disabled = at === total - 1;
    }

    prev?.addEventListener("click", () => go(at - 1));
    next?.addEventListener("click", () => go(at + 1));

    full?.addEventListener("click", () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else deck.requestFullscreen?.().catch(() => say("Tu navegador no dejó abrir pantalla completa"));
    });
    document.addEventListener("fullscreenchange", () => {
      if (full) full.textContent = document.fullscreenElement ? "⤡ Salir" : "⤢ Pantalla completa";
    });

    // Las flechas solo mueven la presentación cuando el foco está en ella.
    deck.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); go(at + 1); }
      else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); go(at - 1); }
      else if (e.key === "Home") { e.preventDefault(); go(0); }
      else if (e.key === "End") { e.preventDefault(); go(total - 1); }
      else if (e.key.toLowerCase() === "f") { e.preventDefault(); full?.click(); }
    });

    // Deslizar con el dedo en el celular.
    let x0 = null;
    deck.addEventListener("touchstart", (e) => { x0 = e.changedTouches[0].clientX; }, { passive: true });
    deck.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 55) go(dx < 0 ? at + 1 : at - 1);
      x0 = null;
    }, { passive: true });

    deck.setAttribute("tabindex", "0");
    go(0);
  }

  /* ── Hilos de la lectura: tarjetas que se voltean ───────────────────────── */
  const hilos = $$(".flip");
  if (hilos.length) {
    const fished = new Set();
    const counter = $("#hiloCount");
    // Cada sesión nombra sus tarjetas: hilos en la sesión 08, frases en la 10.
    const noun = $(".flipgrid")?.dataset.noun || "hilos";

    const tell = () => {
      if (!counter) return;
      const left = hilos.length - fished.size;
      counter.textContent = left === 0
        ? `Ya salieron ${hilos.length} de ${hilos.length} ${noun}`
        : `${left} de ${hilos.length} ${noun} sin salir`;
    };

    hilos.forEach(card => {
      card.addEventListener("click", () => {
        const open = card.classList.toggle("is-flipped");
        card.setAttribute("aria-pressed", String(open));
      });
    });

    $("#hiloPick")?.addEventListener("click", () => {
      const pool = hilos.filter(c => !fished.has(c));
      if (!pool.length) { say(`Ya no quedan ${noun} por salir`); return; }
      const pick = pool[Math.floor(Math.random() * pool.length)];
      fished.add(pick);
      hilos.forEach(c => c.classList.remove("is-picked"));
      pick.classList.add("is-picked");
      pick.scrollIntoView({ behavior: "smooth", block: "center" });
      pick.focus({ preventScroll: true });
      tell();
    });

    $("#hiloReset")?.addEventListener("click", () => {
      fished.clear();
      hilos.forEach(c => {
        c.classList.remove("is-picked", "is-flipped");
        c.setAttribute("aria-pressed", "false");
      });
      tell();
    });

    tell();
  }

  /* ── Clasificador: cada pieza a su paso de la cadena ────────────────── */
  // Cada .sort-item lleva data-answer; cada botón, data-pick. Se cuenta lo que
  // sale bien al primer intento, y la explicación aparece al acertar.
  $$("[data-sorter]").forEach(sorter => {
    const items = $$(".sort-item", sorter);
    const score = $(".sorter-score", sorter);
    const tally = () => {
      if (!score) return;
      const done  = items.filter(i => i.classList.contains("is-done")).length;
      const first = items.filter(i => i.dataset.first === "1").length;
      score.textContent = done === items.length
        ? `Listo: ${first} de ${items.length} al primer intento`
        : `${done} de ${items.length} colocadas · ${first} al primer intento`;
    };

    items.forEach(item => {
      const why = $(".sort-why", item);
      $$("[data-pick]", item).forEach(btn => btn.addEventListener("click", () => {
        if (item.classList.contains("is-done")) return;
        const right = btn.dataset.pick === item.dataset.answer;
        if (!item.dataset.tries) item.dataset.tries = "0";
        item.dataset.tries = String(Number(item.dataset.tries) + 1);
        btn.classList.add(right ? "is-right" : "is-wrong");
        btn.setAttribute("aria-pressed", "true");
        if (right) {
          item.classList.add("is-done");
          if (item.dataset.tries === "1") item.dataset.first = "1";
          $$("[data-pick]", item).forEach(b => { b.disabled = b !== btn; });
          if (why) why.hidden = false;
        } else {
          btn.disabled = true;
        }
        tally();
      }));
    });

    $("[data-sorter-reset]", sorter)?.addEventListener("click", () => {
      items.forEach(item => {
        item.classList.remove("is-done");
        delete item.dataset.tries;
        delete item.dataset.first;
        $$("[data-pick]", item).forEach(b => {
          b.disabled = false;
          b.classList.remove("is-right", "is-wrong");
          b.setAttribute("aria-pressed", "false");
        });
        const why = $(".sort-why", item);
        if (why) why.hidden = true;
      });
      tally();
    });

    tally();
  });

  /* ── Abrir o cerrar de un golpe todos los desplegables de una sección ── */
  $$("[data-open-all]").forEach(btn => {
    const scope = $(btn.dataset.openAll);
    if (!scope) return;
    // Las tablas de datos de las gráficas se quedan como estén.
    const boxes = $$("details", scope).filter(d => !d.classList.contains("chart-table"));
    const label = () => {
      const allOpen = boxes.every(d => d.open);
      btn.textContent = allOpen ? "Cerrar todas las respuestas" : "Abrir todas las respuestas";
    };
    btn.addEventListener("click", () => {
      const open = !boxes.every(d => d.open);
      boxes.forEach(d => { d.open = open; });
      label();
    });
    boxes.forEach(d => d.addEventListener("toggle", label));
    label();
  });

  /* ── Capítulos de un video: saltar al minuto en el reproductor ──────── */
  $$("[data-chapters]").forEach(box => {
    const frame = $("iframe", box);
    const base  = frame?.dataset.base;
    if (!frame || !base) return;
    const chaps = $$(".chap", box);
    chaps.forEach(btn => btn.addEventListener("click", () => {
      frame.src = `${base}?start=${btn.dataset.start}&autoplay=1`;
      chaps.forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
    }));
  });

  /* ── Gráficas: etiqueta flotante al pasar o enfocar un punto ────────── */
  $$("[data-chart]").forEach(chart => {
    const tip = $(".chart-tip", chart);
    if (!tip) return;
    const show = (pt) => {
      tip.innerHTML = "";
      const [head, ...rest] = pt.dataset.tip.split("|");
      const b = document.createElement("b");
      b.textContent = head;
      tip.appendChild(b);
      rest.forEach(line => {
        const span = document.createElement("span");
        span.textContent = line;
        tip.appendChild(span);
      });
      const box = chart.getBoundingClientRect();
      const dot = pt.getBoundingClientRect();
      const x = dot.left + dot.width / 2 - box.left;
      const y = dot.top - box.top;
      tip.style.left = `${Math.min(Math.max(x, 90), box.width - 90)}px`;
      tip.style.top  = `${y}px`;
      tip.classList.add("is-on");
      $$("[data-tip]", chart).forEach(p => p.classList.toggle("is-hot", p === pt));
    };
    const hide = () => {
      tip.classList.remove("is-on");
      $$("[data-tip]", chart).forEach(p => p.classList.remove("is-hot"));
    };
    $$("[data-tip]", chart).forEach(pt => {
      pt.addEventListener("pointerenter", () => show(pt));
      pt.addEventListener("focus", () => show(pt));
      pt.addEventListener("pointerleave", hide);
      pt.addEventListener("blur", hide);
    });
  });

  /* ── Cronología: ver solo un lado ───────────────────────────────────── */
  $$("[data-crono]").forEach(crono => {
    const items = $$(".crono-item", crono);
    const btns  = $$("[data-filter]", crono);
    btns.forEach(btn => btn.addEventListener("click", () => {
      const side = btn.dataset.filter;
      // data-side puede traer dos lados ("eu cn"); la marca del artículo se queda siempre.
      items.forEach(it => {
        const sides = (it.dataset.side || "").split(" ");
        it.hidden = side !== "todo" && !sides.includes(side) && !it.classList.contains("crono-mark");
      });
      btns.forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
    }));
  });

  /* ── Red de actores: ver un tramo y la ficha de cada actor ──────────── */
  // Cada nodo y cada conexión traen data-t con los tramos en los que aparecen
  // (0 el aviso, 1 adiós a las fábricas, 2 del iPod al iPhone, 3 la trampa).
  $$("[data-net]").forEach(net => {
    net.classList.add("net--js");
    const nodes = $$(".nd", net);
    const edges = $$(".ed", net);
    const cards = $$(".actor", net);
    const intro = $(".net-intro", net);
    const clear = $(".net-clear", net);
    const cap   = $(".net-cap", net);
    const btns  = $$("[data-tramo]", net);
    const byId  = Object.fromEntries(nodes.map(n => [n.dataset.id, n]));
    let tramo = "todo";
    let sel = null;

    const inT = el => tramo === "todo" || (el?.dataset.t || "").split(" ").includes(tramo);
    const touches = e => e.dataset.a === sel || e.dataset.b === sel;

    const paint = () => {
      const near = new Set(sel ? [sel] : []);
      edges.forEach(e => {
        const on = inT(e) && inT(byId[e.dataset.a]) && inT(byId[e.dataset.b]);
        e.classList.toggle("is-out", !on);
        e.classList.toggle("is-dim", !!sel && !touches(e));
        e.classList.toggle("is-hot", !!sel && on && touches(e));
        if (sel && on && touches(e)) { near.add(e.dataset.a); near.add(e.dataset.b); }
      });
      nodes.forEach(n => {
        const id = n.dataset.id;
        n.classList.toggle("is-out", !inT(n));
        n.classList.toggle("is-dim", !!sel && !near.has(id));
        n.classList.toggle("is-sel", id === sel);
        n.setAttribute("aria-pressed", String(id === sel));
      });
      cards.forEach(c => c.classList.toggle("is-on", c.dataset.id === sel));
      if (intro) intro.hidden = !!sel;
      if (clear) clear.hidden = !sel;
    };

    const pick = (id) => {
      sel = (id && id !== sel) ? id : null;
      if (sel && !inT(byId[sel])) {
        tramo = "todo";
        btns.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.tramo === "todo")));
        if (cap) cap.textContent = cap.dataset.capTodo;
      }
      paint();
    };

    nodes.forEach(n => {
      n.addEventListener("click", () => pick(n.dataset.id));
      n.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(n.dataset.id); }
      });
    });
    $$(".actor-go", net).forEach(b => b.addEventListener("click", () => {
      pick(b.dataset.go);
      byId[b.dataset.go]?.focus({ preventScroll: true });
    }));
    clear?.addEventListener("click", () => pick(null));

    btns.forEach(btn => btn.addEventListener("click", () => {
      tramo = btn.dataset.tramo;
      btns.forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
      const key = "cap" + (tramo === "todo" ? "Todo" : tramo);
      if (cap && cap.dataset[key]) cap.textContent = cap.dataset[key];
      if (sel && !inT(byId[sel])) sel = null;
      paint();
    }));

    paint();
  });

  /* ── ¿Quién tiene el poder aquí? Clasificar diez episodios ──────────── */
  // Cada .pz trae la lectura posible en data-tipo y data-estr. No hay respuesta
  // única: se marca si coincide, y la tarjeta resume lo que escogió cada quien.
  const poder = $("[data-poder]");
  if (poder) {
    const STORE_P = "geopolis27-poder";
    const items = $$(".pz", poder);
    const scoreP = $("[data-poder-score]", poder);
    const LBL = { rel: "relacional", est: "estructural", seg: "seguridad", prod: "producción", fin: "finanzas", con: "conocimiento" };
    let st = { picks: {}, name: "", dis: "", why: "", actor: "", arg: "" };
    try { st = Object.assign(st, JSON.parse(localStorage.getItem(STORE_P) || "{}")); } catch { /* sin almacenamiento */ }
    const keep = () => { try { localStorage.setItem(STORE_P, JSON.stringify(st)); } catch { /* sin almacenamiento */ } };

    const done = n => !!(st.picks[n]?.tipo && st.picks[n]?.estr);
    const match = (item) => {
      const p = st.picks[item.dataset.n] || {};
      return p.tipo === item.dataset.tipo && p.estr === item.dataset.estr;
    };

    const paintItem = (item) => {
      const n = item.dataset.n;
      const p = st.picks[n] || {};
      const fin = done(n);
      $$("[data-k]", item).forEach(b => {
        const on = p[b.dataset.k] === b.dataset.v;
        const key = item.dataset[b.dataset.k] === b.dataset.v;
        b.setAttribute("aria-pressed", String(on));
        b.classList.toggle("is-match", fin && on && key);
        b.classList.toggle("is-diff", fin && on && !key);
        b.classList.toggle("is-key", fin && !on && key);
      });
      const why = $(".sort-why", item);
      if (why) why.hidden = !fin;
      item.classList.toggle("is-done", fin);
    };

    const fields = {
      name: $("#pName"), dis: $("#pDisagree"), why: $("#pWhy"), arg: $("#pArg")
    };
    const radios = $$('input[name="pActor"]', poder);
    const set = (id, text) => { const el = $(id); if (el) el.textContent = text; };

    const render = () => {
      items.forEach(paintItem);
      const total = items.length;
      const listos = items.filter(i => done(i.dataset.n));
      const coinc = listos.filter(match).length;
      if (scoreP) {
        scoreP.textContent = listos.length === total
          ? `Listo: coincides con la lectura posible en ${coinc} de ${total}`
          : `${listos.length} de ${total} episodios clasificados · coincides en ${coinc}`;
      }
      const count = (k, v) => items.filter(i => st.picks[i.dataset.n]?.[k] === v).length;
      set("#pcName", st.name || "Tu nombre");
      set("#pcRel", count("tipo", "rel"));
      set("#pcEst", count("tipo", "est"));
      set("#pcSeg", count("estr", "seg"));
      set("#pcProd", count("estr", "prod"));
      set("#pcFin", count("estr", "fin"));
      set("#pcCon", count("estr", "con"));
      set("#pcMatch", listos.length === total
        ? `Coincido con la lectura posible en ${coinc} de ${total} episodios.`
        : `Llevo ${listos.length} de ${total} episodios clasificados.`);
      const opt = fields.dis?.selectedOptions?.[0];
      set("#pcDis", st.dis
        ? `No estoy de acuerdo con «${opt ? opt.textContent.replace(/^\d+\.\s*/, "") : ""}»${st.why ? `: ${st.why}` : "."}`
        : "");
      set("#pcActor", st.actor || "—");
      set("#pcArg", st.arg);
      return { total, listos: listos.length, coinc };
    };

    items.forEach(item => {
      $$("[data-k]", item).forEach(btn => btn.addEventListener("click", () => {
        const n = item.dataset.n;
        st.picks[n] = Object.assign({}, st.picks[n], { [btn.dataset.k]: btn.dataset.v });
        keep();
        render();
      }));
    });

    // Cargar lo guardado en el formulario
    Object.entries(fields).forEach(([k, el]) => { if (el && st[k]) el.value = st[k]; });
    radios.forEach(r => { r.checked = r.value === st.actor; });

    $("#poderForm")?.addEventListener("input", () => {
      Object.entries(fields).forEach(([k, el]) => { if (el) st[k] = el.value.trim(); });
      st.actor = radios.find(r => r.checked)?.value || "";
      keep();
      render();
    });
    $("#poderForm")?.addEventListener("submit", e => e.preventDefault());

    $("[data-poder-reset]", poder)?.addEventListener("click", () => {
      st.picks = {};
      keep();
      render();
      say("Episodios en blanco");
    });

    $("#pClear")?.addEventListener("click", () => {
      Object.values(fields).forEach(el => { if (el) el.value = ""; });
      radios.forEach(r => { r.checked = false; });
      Object.assign(st, { name: "", dis: "", why: "", actor: "", arg: "" });
      keep();
      render();
      say("Tarjeta en blanco");
    });

    $("#pCopy")?.addEventListener("click", async () => {
      const r = render();
      const count = (k, v) => items.filter(i => st.picks[i.dataset.n]?.[k] === v).length;
      const lines = [
        "MI MAPA DEL PODER · McGee (2025), Apple in China",
        "Geopolítica Internacional · FCA UNAM · Grupo 1541 · 13 de octubre de 2026", "",
        `Nombre: ${st.name || "—"}`,
        `Episodios clasificados: ${r.listos} de ${r.total} · coincido con la lectura posible en ${r.coinc}`,
        `Relacional: ${count("tipo", "rel")} · Estructural: ${count("tipo", "est")}`,
        `Seguridad: ${count("estr", "seg")} · Producción: ${count("estr", "prod")} · Finanzas: ${count("estr", "fin")} · Conocimiento: ${count("estr", "con")}`
      ];
      items.forEach(i => {
        const p = st.picks[i.dataset.n];
        if (p?.tipo && p?.estr) lines.push(`  ${$(".sort-q b", i)?.textContent}: ${LBL[p.tipo]}, ${LBL[p.estr]}`);
      });
      const dis = $("#pcDis")?.textContent;
      if (dis) lines.push("", dis);
      lines.push("", `¿Puede Apple ser entendido como un actor geopolítico en sí mismo? ${st.actor || "—"}`);
      if (st.arg) lines.push(st.arg);
      const text = lines.join("\n");
      try {
        await navigator.clipboard.writeText(text);
        say("Tarjeta copiada ✓");
      } catch {
        const helper = document.createElement("textarea");
        helper.value = text;
        helper.setAttribute("readonly", "");
        helper.style.cssText = "position:fixed;top:-1000px";
        document.body.appendChild(helper);
        helper.select();
        try { document.execCommand("copy"); say("Tarjeta copiada ✓"); }
        catch { say("No se pudo copiar en este navegador"); }
        helper.remove();
      }
    });

    $("#pPrint")?.addEventListener("click", () => printOnly($("#pcard")));

    render();
  }

  /* ── Aviso sonoro: tres pitidos cuando se acaba el tiempo ───────────── */
  const beep = () => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      [0, .32, .64].forEach(at => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.value = 880;
        gain.gain.setValueAtTime(.0001, ctx.currentTime + at);
        gain.gain.exponentialRampToValueAtTime(.25, ctx.currentTime + at + .02);
        gain.gain.exponentialRampToValueAtTime(.0001, ctx.currentTime + at + .25);
        osc.connect(gain).connect(ctx.destination);
        osc.start(ctx.currentTime + at);
        osc.stop(ctx.currentTime + at + .27);
      });
    } catch { /* sin audio */ }
  };

  /* ── Taller: reloj de estaciones ────────────────────────────────────── */
  // Un botón por estación con su tiempo; el conteo se calcula contra el reloj
  // del sistema para no desfasarse si la pestaña se queda en segundo plano.
  const clock = $("#reloj");
  if (clock) {
    const stBtns = $$(".clock-st", clock);
    const STATIONS = stBtns.map(b => ({
      name: $("strong", b).textContent.trim(),
      min: parseInt($("small", b).textContent, 10)
    }));
    const tTime  = $("#clockTime");
    const tName  = $("#clockName");
    const tLabel = $("#clockLabel");
    const tBar   = $("#clockBar");
    const tAlert = $("#clockAlert");
    const goBtn  = $("#clockGo");
    const baseTitle = document.title;
    let station = 0, total = 0, left = 0, endAt = 0, timer = null;

    const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
    const paint = () => {
      const secs = Math.max(0, Math.ceil(left));
      tTime.textContent = fmt(secs);
      tBar.style.width = `${total ? (1 - left / total) * 100 : 0}%`;
      document.title = timer ? `${fmt(secs)} · ${STATIONS[station].name}` : baseTitle;
    };
    const stop = () => {
      clearInterval(timer);
      timer = null;
      goBtn.textContent = left > 0 && left < total ? "▶ Seguir" : "▶ Iniciar";
      paint();
    };
    const tick = () => {
      left = (endAt - Date.now()) / 1000;
      if (left > 0) { paint(); return; }
      left = 0;
      stop();
      clock.classList.add("is-done");
      tLabel.textContent = "Tiempo";
      tAlert.textContent = `Se acabó el tiempo de «${STATIONS[station].name}».`;
      beep();
    };
    const start = () => {
      if (left <= 0) left = total;
      clock.classList.remove("is-done");
      tLabel.textContent = `Estación ${station + 1} de ${STATIONS.length}`;
      endAt = Date.now() + left * 1000;
      clearInterval(timer);
      timer = setInterval(tick, 250);
      goBtn.textContent = "❚❚ Pausar";
      paint();
    };
    const pick = (i) => {
      clearInterval(timer);
      timer = null;
      station = i;
      total = left = STATIONS[i].min * 60;
      clock.classList.remove("is-done");
      tName.textContent = STATIONS[i].name;
      tLabel.textContent = `Estación ${i + 1} de ${STATIONS.length}`;
      stBtns.forEach((b, j) => b.setAttribute("aria-pressed", String(j === i)));
      goBtn.textContent = "▶ Iniciar";
      paint();
    };

    stBtns.forEach((b, i) => b.addEventListener("click", () => pick(i)));
    goBtn.addEventListener("click", () => (timer ? stop() : start()));
    $("#clockReset").addEventListener("click", () => pick(station));
    $("#clockNext").addEventListener("click", () => pick((station + 1) % STATIONS.length));
    const fullBtn = $("#clockFull");
    if (!clock.requestFullscreen) fullBtn.hidden = true;
    fullBtn.addEventListener("click", () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else clock.requestFullscreen().catch(() => say("No se pudo abrir en pantalla completa"));
    });
    document.addEventListener("fullscreenchange", () => {
      fullBtn.textContent = document.fullscreenElement ? "✕ Salir" : "⛶ Pantalla completa";
    });
    pick(0);
  }

  /* ── Taller: tu brújula de la sesión 01 ─────────────────────────────── */
  // Si en este navegador quedó la brújula de la primera sesión, se recuerda al
  // armar equipo: el Este parecido, el Oeste distinto.
  const myCompass = $("#myCompass");
  if (myCompass) {
    try {
      const b = JSON.parse(localStorage.getItem("geopolis27-brujula") || "{}");
      const show = (id, value) => {
        if (!value) return false;
        $(`#${id}Text`).textContent = value;
        $(`#${id}`).hidden = false;
        return true;
      };
      const any = [show("myCompassE", b.interest), show("myCompassS", b.region), show("myCompassW", b.lens)].some(Boolean);
      if (any) myCompass.hidden = false;
    } catch { /* sin brújula guardada */ }
  }

  /* ── Taller: la ficha del equipo ────────────────────────────────────── */
  // Se guarda en el navegador, se copia como texto para el foro de Moodle y se
  // imprime sola. Los territorios la llenan desde su botón «Lo elegimos».
  const ficha = $("#fichaForm");
  if (ficha) {
    const STORE = "geopolis27-ficha-pregunta";
    const F = {
      team: "#fTeam", crew: "#fCrew", terr: "#fTerr", actor: "#fActor", place: "#fPlace",
      when: "#fWhen", tension: "#fTension", decision: "#fDecision", q1: "#fQ1", q2: "#fQ2",
      lens: "#fLens", sources: "#fSources", unknown: "#fUnknown"
    };
    const checks = $$('.checks input[type="checkbox"]', ficha);
    const val = (k) => ($(F[k]).value || "").trim();
    const terrCards = $$(".terr");

    const markTerr = (name) => terrCards.forEach(card => {
      const on = card.dataset.terr === name;
      card.classList.toggle("is-picked", on);
      const btn = $(".terr-pick", card);
      btn.setAttribute("aria-pressed", String(on));
      btn.textContent = on ? "✓ Elegido" : "Lo elegimos";
    });

    const render = () => {
      const data = {};
      Object.keys(F).forEach(k => { data[k] = val(k); });
      data.tests = checks.filter(c => c.checked).map(c => c.value);
      try { localStorage.setItem(STORE, JSON.stringify(data)); } catch { /* sin almacenamiento */ }

      $("#bTeam").textContent = data.team;
      const bQ = $("#bQ");
      bQ.textContent = data.q2 || data.q1;
      bQ.classList.toggle("is-v1", !data.q2 && !!data.q1);
      $("#bQTag").textContent = data.q2 ? "Pregunta · borrador 2" : data.q1 ? "Pregunta · borrador 1" : "Pregunta · sin escribir";
      $("#bTerr").textContent = data.terr;
      $("#bCase").textContent = [data.actor, data.place, data.when].filter(Boolean).join(" · ");
      $("#bTension").textContent = data.tension;
      $("#bDecision").textContent = data.decision;
      $("#bLens").textContent = data.lens;
      $("#bSources").textContent = data.sources;
      $("#bUnknown").textContent = data.unknown;
      $("#bCrew").textContent = data.crew;
      $("#bTests").replaceChildren(...checks.map(c => {
        const s = document.createElement("span");
        s.textContent = (c.checked ? "✓ " : "") + c.value;
        if (c.checked) s.className = "is-on";
        return s;
      }));
      markTerr(data.terr);
    };

    try {
      const saved = JSON.parse(localStorage.getItem(STORE) || "{}");
      Object.keys(F).forEach(k => { if (saved[k]) $(F[k]).value = saved[k]; });
      (saved.tests || []).forEach(t => { const c = checks.find(x => x.value === t); if (c) c.checked = true; });
    } catch { /* ficha vacía */ }
    render();

    ficha.addEventListener("input", render);
    ficha.addEventListener("change", render);
    ficha.addEventListener("submit", e => e.preventDefault());

    terrCards.forEach(card => $(".terr-pick", card).addEventListener("click", () => {
      $(F.terr).value = card.dataset.terr;
      render();
      say(`Territorio: ${card.dataset.terr} ✓`);
    }));

    const asText = () => {
      const lines = [
        "FICHA DEL EQUIPO · PREGUNTA DE INVESTIGACIÓN",
        "Geopolítica Internacional · FCA UNAM · Grupo 1541 · 2027-1 · 15 de octubre de 2026",
        ""
      ];
      const add = (label, value) => { if (value) lines.push(`${label}: ${value}`); };
      const list = (label, value) => {
        if (value) lines.push(`${label}:`, ...value.split("\n").filter(Boolean).map(l => `  · ${l.trim()}`));
      };
      add("Equipo", val("team"));
      list("Integrantes", val("crew"));
      add("Territorio", val("terr"));
      add("Caso", [val("actor"), val("place"), val("when")].filter(Boolean).join(" · "));
      add("Tensión", val("tension"));
      add("Decisión en juego", val("decision"));
      add("Pregunta, borrador 1", val("q1"));
      add("Pregunta, borrador 2", val("q2"));
      const passed = checks.filter(c => c.checked).map(c => c.value);
      if (passed.length) lines.push(`Pruebas que pasa: ${passed.length} de 6 (${passed.join(", ")})`);
      add("Concepto geopolítico", val("lens"));
      list("Fuentes por buscar", val("sources"));
      add("Lo que todavía no sabemos", val("unknown"));
      return lines.length > 3 ? lines.join("\n") : "";
    };

    $("#fichaCopy").addEventListener("click", async () => {
      const text = asText();
      if (!text) { say("Escriban algo primero 🧭"); return; }
      try {
        await navigator.clipboard.writeText(text);
        say("Ficha copiada ✓ Pégala en el foro de Moodle");
      } catch {
        const helper = document.createElement("textarea");
        helper.value = text;
        helper.setAttribute("readonly", "");
        helper.style.cssText = "position:fixed;top:-1000px";
        document.body.appendChild(helper);
        helper.select();
        try { document.execCommand("copy"); say("Ficha copiada ✓ Pégala en el foro de Moodle"); }
        catch { say("No se pudo copiar en este navegador"); }
        helper.remove();
      }
    });

    $("#fichaPrint").addEventListener("click", () => printOnly($("#bcard")));

    $("#fichaClear").addEventListener("click", () => {
      if (!window.confirm("¿Borrar toda la ficha del equipo?")) return;
      Object.values(F).forEach(sel => { $(sel).value = ""; });
      checks.forEach(c => { c.checked = false; });
      try { localStorage.removeItem(STORE); } catch { /* sin almacenamiento */ }
      render();
      say("Ficha en blanco");
    });
  }

  /* ── Menú del curso ─────────────────────────────────────────────────── */
  // Lo de hoy queda a la vista; lo demás del curso vive en desplegables al final
  // de la página. El menú lleva a ambos, también en el celular.
  const menuBtn = $("#menuBtn");
  const menuPanel = $("#menuPanel");
  if (menuBtn && menuPanel) {
    const setMenu = (open) => {
      menuPanel.hidden = !open;
      menuBtn.setAttribute("aria-expanded", String(open));
    };
    menuBtn.addEventListener("click", (e) => { e.stopPropagation(); setMenu(menuPanel.hidden); });
    menuPanel.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("click", (e) => {
      if (!menuPanel.hidden && !menuPanel.contains(e.target)) setMenu(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !menuPanel.hidden) { setMenu(false); menuBtn.focus(); }
    });
  }

  // Un ancla que apunta a un desplegable cerrado, o a algo dentro de él, lo abre.
  const openTarget = (hash, scroll) => {
    if (!hash || hash.length < 2) return;
    let el;
    try { el = document.getElementById(decodeURIComponent(hash.slice(1))); } catch { return; }
    let opened = false;
    for (let d = el?.closest("details"); d; d = d.parentElement?.closest("details")) {
      if (!d.open) { d.open = true; opened = true; }
    }
    if (opened && scroll) requestAnimationFrame(() => el.scrollIntoView());
  };
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (a) openTarget(a.getAttribute("href"), false);
  });
  window.addEventListener("hashchange", () => openTarget(location.hash, true));
  openTarget(location.hash, true);

  /* ── Copiar al portapapeles, con cursivas si el navegador lo permite ── */
  const copyOut = async (text, html) => {
    try {
      if (html && window.ClipboardItem && navigator.clipboard?.write) {
        await navigator.clipboard.write([new ClipboardItem({
          "text/plain": new Blob([text], { type: "text/plain" }),
          "text/html": new Blob([html], { type: "text/html" })
        })]);
        return true;
      }
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const helper = document.createElement("textarea");
      helper.value = text;
      helper.setAttribute("readonly", "");
      helper.style.cssText = "position:fixed;top:-1000px";
      document.body.appendChild(helper);
      helper.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch { /* sin portapapeles */ }
      helper.remove();
      return ok;
    }
  };

  // Botones que copian un dato suelto, como el DOI o el título de una referencia.
  // El botón mismo confirma, porque en el modo presentación el aviso queda detrás.
  document.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-copy]");
    if (!btn) return;
    const ok = await copyOut(btn.dataset.copy);
    say(ok ? (btn.dataset.copied || "Copiado ✓") : "No se pudo copiar en este navegador");
    if (!btn.dataset.label) btn.dataset.label = btn.textContent;
    btn.textContent = ok ? "✓ Copiado" : "No se pudo copiar";
    btn.classList.toggle("is-copied", ok);
    clearTimeout(Number(btn.dataset.timer));
    btn.dataset.timer = setTimeout(() => {
      btn.textContent = btn.dataset.label;
      btn.classList.remove("is-copied");
    }, 1600);
  });

  /* ── Estado del arte: las mismas piezas en tres estilos ─────────────── */
  // Una referencia es una fila de piezas [texto, papel, cursiva]. El papel
  // —autor, fecha, título, dónde se publicó, datos, editorial, enlace— colorea
  // la pieza en la página; al copiar queda el texto y, donde se puede, la cursiva.
  // Pensado para un trabajo escrito en español: «y» entre autores (en APA, &),
  // «núm.», «En», «editado por», fechas en español y el punto después de las comillas.
  const CITE = (() => {
    const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio",
                   "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
    const QUOTED = ["articulo", "capitulo", "prensa", "web"];
    const tidy  = s => String(s ?? "").replace(/\s+/g, " ").trim();
    const range = s => tidy(s).replace(/\s*[-‐-―]+\s*/g, "–");
    const stop  = s => (/[.?!]$/.test(s) ? "" : ".");
    const DOI   = /^(?:https?:\/\/(?:dx\.)?doi\.org\/|doi:\s*)?(10\.\d{4,9}\/\S+)$/i;

    // «Apellido, Nombre» es una persona; una línea sin coma, una institución.
    const people = text => String(text ?? "").split(/\n|;/).map(tidy).filter(Boolean).map(line => {
      const i = line.indexOf(",");
      return i < 0 ? { org: line } : { family: line.slice(0, i).trim(), given: line.slice(i + 1).trim() };
    });
    // Iniciales: «Abraham L.» → «A. L.», «Pierre-Olivier» → «P.-O.»; «de», «la» no cuentan.
    const initials = given => String(given || "").split(" ")
      .filter(w => w && w.charAt(0) !== w.charAt(0).toLowerCase())
      .map(w => w.split("-").map(p => p.charAt(0) + ".").join("-"))
      .join(" ");
    const inv     = p => p.org || (p.given ? `${p.family}, ${p.given}` : p.family);
    const full    = p => p.org || [p.given, p.family].filter(Boolean).join(" ");
    const surname = p => p.org || p.family;
    const apaName = p => p.org || (p.given ? `${p.family}, ${initials(p.given)}` : p.family);
    const apaEd   = p => p.org || [initials(p.given), p.family].filter(Boolean).join(" ");
    const andY    = xs => xs.length < 2 ? (xs[0] || "") : `${xs.slice(0, -1).join(", ")} y ${xs[xs.length - 1]}`;
    const andAmp  = xs => xs.length < 2 ? (xs[0] || "")
      : `${xs.slice(0, -1).join(", ")}${xs.length > 2 ? "," : ""} & ${xs[xs.length - 1]}`;

    const authors = {
      apa: ps => {
        const xs = ps.map(apaName);
        if (xs.length < 2) return xs[0] || "";
        if (xs.length > 20) return `${xs.slice(0, 19).join(", ")}, . . . ${xs[xs.length - 1]}`;
        return `${xs.slice(0, -1).join(", ")}, & ${xs[xs.length - 1]}`;
      },
      chicago: ps => {
        if (!ps.length) return "";
        const few = ps.length > 6 ? ps.slice(0, 3) : ps;
        const xs = [inv(few[0]), ...few.slice(1).map(full)];
        if (ps.length > 6) return `${xs.join(", ")}, et al.`;
        // Con dos nombres, la coma cierra el primero, que va invertido.
        return xs.length === 2 && !few[0].org ? `${xs[0]}, y ${xs[1]}` : andY(xs);
      },
      mla: ps => {
        if (!ps.length) return "";
        if (ps.length > 2) return `${inv(ps[0])}, et al.`;
        return ps.length === 2 ? `${inv(ps[0])}${ps[0].org ? "" : ","} y ${full(ps[1])}` : inv(ps[0]);
      }
    };

    const norm = raw => {
      const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw.date || "");
      const ln = tidy(raw.link);
      const doi = DOI.exec(ln);
      const au = people(raw.authors);
      return {
        type: raw.type || "articulo",
        au, ed: people(raw.editors),
        org: au.length === 1 && au[0].org ? au[0].org : "",
        y: m ? m[1] : tidy(raw.year),
        day: m ? `${Number(m[3])} de ${MESES[Number(m[2]) - 1]}` : "",
        ti: tidy(raw.title), tc: tidy(raw.tc) || tidy(raw.title),
        so: tidy(raw.container), soTC: tidy(raw.containerTC) || tidy(raw.container),
        vol: tidy(raw.volume), iss: tidy(raw.issue), pp: range(raw.pages),
        pub: tidy(raw.publisher), ser: tidy(raw.series),
        ln: doi ? `https://doi.org/${doi[1]}` : ln
      };
    };

    const builder = () => {
      const out = [];
      const add = (t, r = "", it = false) => { if (t) out.push([t, r, it]); };
      // Lo que falta se ve entre corchetes, para que nadie lo pase por alto.
      const put = (v, r, label, it = false) => (v ? add(v, r, it) : add(`[${label}]`, "miss"));
      const done = () => {
        if (out.length) out[out.length - 1][0] = out[out.length - 1][0].replace(/\s+$/, "");
        return out;
      };
      return { add, put, done };
    };
    const pages = pp => `${pp.includes("–") ? "pp." : "p."} ${pp}`;

    const apa = s => {
      const { add, put, done } = builder();
      const au = authors.apa(s.au);
      const date = !s.y ? "s. f." : s.day && (s.type === "prensa" || s.type === "web") ? `${s.y}, ${s.day}` : s.y;
      const title = () => {
        put(s.ti, "ti", "título", ["libro", "informe", "web"].includes(s.type));
        if (s.type === "informe" && s.ser) { add(" "); add(`(${s.ser})`, "nu"); add(". "); }
        else add(stop(s.ti) + " ");
      };
      if (au) { add(au, "au"); add(stop(au) + " "); add(`(${date})`, "yr"); add(". "); title(); }
      else { title(); add(`(${date})`, "yr"); add(". "); }

      if (s.type === "articulo") {
        put(s.so, "so", "revista", true);
        if (s.vol) { add(", ", "", true); add(s.vol, "nu", true); }
        if (s.iss) add(`(${s.iss})`, "nu");
        if (s.pp) { add(", "); add(s.pp, "nu"); }
        add(". ");
      } else if (s.type === "libro") {
        put(s.pub, "pu", "editorial"); add(". ");
      } else if (s.type === "capitulo") {
        add("En ");
        if (s.ed.length) add(`${andAmp(s.ed.map(apaEd))} (${s.ed.length > 1 ? "Eds." : "Ed."}), `, "so");
        put(s.so, "so", "título del libro", true);
        if (s.pp) { add(" "); add(`(${pages(s.pp)})`, "nu"); }
        add(". ");
        put(s.pub, "pu", "editorial"); add(". ");
      } else if (s.type === "informe") {
        // Si la institución es autora y editora, APA no la repite.
        if (s.pub && s.pub !== s.org) { add(s.pub, "pu"); add(". "); }
        else if (!s.pub && !s.org) { put("", "pu", "institución"); add(". "); }
      } else if (s.type === "prensa") {
        put(s.so, "so", "medio", true); add(". ");
      } else if (s.so && s.so !== s.org) {
        add(s.so, "so"); add(". ");
      }
      if (s.ln) add(s.ln, "ln");
      return done();
    };

    const chicago = s => {
      const { add, put, done } = builder();
      const au = authors.chicago(s.au);
      const y = s.y || "s. f.";
      if (au) { add(au, "au"); add(stop(au) + " "); }
      if (QUOTED.includes(s.type)) put(s.tc && `“${s.tc}”`, "ti", "título");
      else put(s.tc, "ti", "título", true);
      add(stop(s.tc) + " ");

      if (s.type === "articulo") {
        put(s.so, "so", "revista", true);
        if (s.vol) { add(" "); add(s.vol, "nu"); }
        if (s.iss) add(`, núm. ${s.iss}`, "nu");
        add(" "); add(`(${y})`, "yr");
        if (s.pp) { add(": "); add(s.pp, "nu"); }
        add(". ");
      } else if (s.type === "libro") {
        put(s.pub, "pu", "editorial"); add(", "); add(y, "yr"); add(". ");
      } else if (s.type === "capitulo") {
        add("En "); put(s.soTC, "so", "título del libro", true);
        if (s.ed.length) add(`, editado por ${andY(s.ed.map(full))}`, "so");
        if (s.pp) { add(", "); add(s.pp, "nu"); }
        add(". ");
        put(s.pub, "pu", "editorial"); add(", "); add(y, "yr"); add(". ");
      } else if (s.type === "informe") {
        if (s.ser) { add(s.ser, "nu"); add(". "); }
        put(s.pub || s.org, "pu", "institución"); add(", "); add(y, "yr"); add(". ");
      } else if (s.type === "prensa") {
        put(s.so, "so", "medio", true); add(", ");
        put(s.day && `${s.day} de ${s.y}`, "yr", "fecha"); add(". ");
      } else {
        if (s.so) { add(s.so, "so"); add(s.y ? ", " : ". "); }
        if (s.y) { add(s.day ? `${s.day} de ${s.y}` : s.y, "yr"); add(". "); }
      }
      if (s.ln) { add(s.ln, "ln"); add("."); }
      return done();
    };

    const mla = s => {
      const { add, put, done } = builder();
      // La institución que es autora y editorial a la vez va solo como editorial.
      const skipAu = !!s.org && s.org === s.pub;
      const au = skipAu ? "" : authors.mla(s.au);
      const long = s.day ? `${s.day} de ${s.y}` : s.y;
      if (au) { add(au, "au"); add(stop(au) + " "); }
      if (QUOTED.includes(s.type)) put(s.tc && `“${s.tc}”`, "ti", "título");
      else put(s.tc, "ti", "título", true);
      add(stop(s.tc) + " ");

      // Los elementos del contenedor van separados por comas y cierran con punto.
      const box = [];
      const el = (v, r, it = false, label = "") => {
        if (v) box.push([v, r, it]);
        else if (label) box.push([`[${label}]`, "miss", false]);
      };
      if (s.type === "articulo") {
        el(s.so, "so", true, "revista"); el(s.vol && `vol. ${s.vol}`, "nu"); el(s.iss && `núm. ${s.iss}`, "nu");
        el(s.y, "yr", false, "año"); el(s.pp && pages(s.pp), "nu");
      } else if (s.type === "libro") {
        el(s.pub, "pu", false, "editorial"); el(s.y, "yr", false, "año");
      } else if (s.type === "capitulo") {
        el(s.soTC, "so", true, "título del libro");
        el(s.ed.length && `editado por ${s.ed.length > 2 ? `${full(s.ed[0])} et al.` : andY(s.ed.map(full))}`, "so");
        el(s.pub, "pu", false, "editorial"); el(s.y, "yr", false, "año"); el(s.pp && pages(s.pp), "nu");
      } else if (s.type === "informe") {
        el(s.pub || s.org, "pu", false, "institución"); el(s.y, "yr", false, "año");
      } else if (s.type === "prensa") {
        el(s.so, "so", true, "medio"); el(long, "yr", false, "fecha");
      } else {
        el(s.so, "so", true); el(long, "yr");
      }
      el(s.ln, "ln");
      box.forEach((p, i) => { if (i) add(", "); add(...p); });
      if (box.length) add(". ");
      if (s.type === "informe" && s.ser) { add(s.ser, "nu"); add("."); }
      return done();
    };

    // La cita dentro del texto. En Chicago es la nota al pie corta, con título breve.
    const cite = (s, style, pg = "") => {
      const { add, done } = builder();
      const fs = s.au.map(surname);
      const quoted = QUOTED.includes(s.type);
      const base = style === "apa" ? s.ti : s.tc;
      const main = base.split(/[:?!]/)[0].trim();
      const words = main.split(" ");
      const brief = words.length > 4 ? words.slice(0, 4).join(" ") : main;
      const titleBit = () => add(quoted ? `“${brief}”` : brief, "ti", !quoted);
      if (style === "apa") {
        add("(");
        if (fs.length) add(fs.length > 2 ? `${fs[0]} et al.` : fs.join(" & "), "au"); else titleBit();
        add(", "); add(s.y || "s. f.", "yr");
        if (pg) add(`, p. ${pg}`, "nu");
        add(")");
      } else if (style === "chicago") {
        if (fs.length) { add(fs.length > 3 ? `${fs[0]} et al.` : andY(fs), "au"); add(", "); }
        titleBit();
        if (pg) { add(", "); add(pg, "nu"); }
        add(".");
      } else {
        const skipAu = !!s.org && s.org === s.pub;
        add("(");
        if (fs.length && !skipAu) add(fs.length > 2 ? `${fs[0]} et al.` : fs.join(" y "), "au"); else titleBit();
        if (pg) { add(" "); add(pg, "nu"); }
        add(")");
      }
      return done();
    };

    const narrative = s => {
      const fs = s.au.map(surname);
      const who = fs.length > 2 ? `${fs[0]} et al.` : fs.join(" y ");
      return who ? [[who, "au", false], [" ", "", false], [`(${s.y || "s. f."})`, "yr", false]] : [];
    };

    const escape = t => t.replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch]);
    const html = (ps, paint = true) => ps.map(([t, r, it]) => {
      let h = escape(t);
      if (it) h = `<i>${h}</i>`;
      if (r === "miss") return `<span class="rp-miss">${h}</span>`;
      return paint && r ? `<span class="rp rp-${r}">${h}</span>` : h;
    }).join("");
    const text = ps => ps.map(p => p[0]).join("");
    const STYLES = { apa, chicago, mla };

    return {
      ref: (raw, style) => STYLES[style](norm(raw)),
      cite: (raw, style, pg) => cite(norm(raw), style, pg),
      narrative: raw => narrative(norm(raw)),
      key: raw => {
        const s = norm(raw);
        return (s.au[0] ? surname(s.au[0]) : s.ti) || "~";
      },
      html, text, escape
    };
  })();

  /* ── Estado del arte: el taller ─────────────────────────────────────── */
  const STYLE_NAME = { apa: "APA 7", chicago: "Chicago", mla: "MLA 9" };
  const citeDemo = $("#citeDemo");
  const fuentesForm = $("#fuentesForm");
  if (citeDemo || fuentesForm) {
    const STORE = "geopolis27-fuentes";
    const blank = () => ({
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      type: "articulo", authors: "", year: "", date: "", title: "", container: "",
      editors: "", volume: "", issue: "", pages: "", publisher: "", series: "", link: "",
      port: "", layer: "", anchor: [false, false, false, false, false], adds: ""
    });
    let state = null;
    try { state = JSON.parse(localStorage.getItem(STORE) || "null"); } catch { /* sin lista guardada */ }
    let recovered = false;
    if (!state || typeof state !== "object") {
      state = { team: "", crew: "", question: "", words: "", style: "apa", sources: [blank()] };
      // La ficha de la sesión 16, si quedó en este navegador, adelanta el equipo y la pregunta.
      try {
        const f = JSON.parse(localStorage.getItem("geopolis27-ficha-pregunta") || "{}");
        if (f.team || f.crew || f.q1 || f.q2) {
          Object.assign(state, { team: f.team || "", crew: f.crew || "", question: f.q2 || f.q1 || "" });
          recovered = true;
        }
      } catch { /* sin ficha */ }
    }
    if (!STYLE_NAME[state.style]) state.style = "apa";
    if (!Array.isArray(state.sources)) state.sources = [];
    const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch { /* sin almacenamiento */ } };

    /* Los tres estilos y el ejemplo de cada tipo de fuente */
    const EJEMPLOS = {
      articulo: { type: "articulo", authors: "Farrell, Henry\nNewman, Abraham L.", year: "2019",
        title: "Weaponized interdependence: How global economic networks shape state coercion",
        tc: "Weaponized Interdependence: How Global Economic Networks Shape State Coercion",
        container: "International Security", volume: "44", issue: "1", pages: "42-79",
        link: "10.1162/isec_a_00351", pg: "45" },
      libro: { type: "libro", authors: "Miller, Chris", year: "2022",
        title: "Chip war: The fight for the world's most critical technology",
        tc: "Chip War: The Fight for the World's Most Critical Technology",
        publisher: "Scribner", pg: "120" },
      capitulo: { type: "capitulo", authors: "Wade, Robert H.", year: "2023",
        title: "Conflict between great powers is back with vengeance: The new Cold War between the US and China plus Russia",
        tc: "Conflict between Great Powers Is Back with Vengeance: The New Cold War between the US and China plus Russia",
        container: "The political economy of emerging markets and alternative development paths",
        containerTC: "The Political Economy of Emerging Markets and Alternative Development Paths",
        editors: "Ricz, Judit\nGerőcs, Tamás", pages: "13-35", publisher: "Palgrave Macmillan",
        link: "10.1007/978-3-031-20702-0_2", pg: "20" },
      informe: { type: "informe",
        authors: "Gopinath, Gita\nGourinchas, Pierre-Olivier\nPresbitero, Andrea F.\nTopalova, Petia", year: "2024",
        title: "Changing global linkages: A new Cold War?", tc: "Changing Global Linkages: A New Cold War?",
        series: "IMF Working Paper WP/24/76", publisher: "International Monetary Fund",
        link: "10.5089/9798400272745.001", pg: "12" },
      prensa: { type: "prensa", authors: "Reséndiz, Adolfo", date: "2025-10-29",
        title: "Nissan y Mercedes-Benz alertan por nueva crisis de chips: Solo tienen reservas hasta noviembre y temen paros en sus fábricas",
        tc: "Nissan y Mercedes-Benz alertan por nueva crisis de chips: solo tienen reservas hasta noviembre y temen paros en sus fábricas",
        container: "Xataka México",
        link: "https://www.xataka.com.mx/automovil/nissan-mercedes-benz-alertan-nueva-crisis-chips-solo-tienen-reservas-noviembre-temen-paros-sus-fabricas" }
    };
    const IN_LABEL = { apa: "En el texto", chicago: "En la nota al pie", mla: "En el texto" };
    const REF_LABEL = { apa: "Referencias", chicago: "Bibliografía", mla: "Obras citadas" };
    let demoType = "articulo";

    const paintDemo = () => {
      if (!citeDemo) return;
      const ex = EJEMPLOS[demoType];
      const st = state.style;
      $("#citeRefLabel").textContent = `En la lista · ${REF_LABEL[st]}`;
      $("#citeInLabel").textContent = IN_LABEL[st];
      $("#citeRef").innerHTML = CITE.html(CITE.ref(ex, st));
      let inText = CITE.html(CITE.cite(ex, st, ex.pg));
      if (st === "apa") inText += ` <span class="cite-or">o, dentro de la frase:</span> ${CITE.html(CITE.narrative(ex))}`;
      if (st === "chicago") inText = `<sup>1</sup> ${inText}`;
      $("#citeIn").innerHTML = inText;
      $$("[data-ctype]", citeDemo).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.ctype === demoType)));
    };
    $$("[data-ctype]", citeDemo || document).forEach(b => b.addEventListener("click", () => {
      demoType = b.dataset.ctype;
      paintDemo();
    }));

    const setStyle = (st) => {
      if (!STYLE_NAME[st]) return;
      state.style = st;
      save();
      $$("[data-style]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.style === st)));
      $$('input[name="fStyle"]').forEach(r => { r.checked = r.value === st; });
      paintDemo();
      paintCard();
    };
    $$("[data-style]").forEach(b => b.addEventListener("click", () => setStyle(b.dataset.style)));

    /* El buscador de los tres puertos y el encargo para el asistente */
    const launch = $("#qLaunch");
    if (launch) {
      const QKEY = "geopolis27-busqueda";
      try { launch.value = localStorage.getItem(QKEY) || ""; } catch { /* sin búsqueda guardada */ }
      const links = $$("[data-engine]");
      const aim = () => {
        const q = launch.value.trim();
        links.forEach(a => {
          a.href = q ? a.dataset.engine + encodeURIComponent(q + (a.dataset.suffix || "")) : a.dataset.home;
        });
        try { localStorage.setItem(QKEY, launch.value); } catch { /* sin almacenamiento */ }
      };
      launch.addEventListener("input", aim);
      aim();
      $("#qCopy")?.addEventListener("click", async () => {
        const q = launch.value.trim();
        if (!q) { say("Escribe tu búsqueda primero"); launch.focus(); return; }
        say(await copyOut(q) ? "Búsqueda copiada ✓ Pégala en el Descubridor de BIDI" : "No se pudo copiar en este navegador");
      });
    }
    $("#promptCopy")?.addEventListener("click", async () => {
      let t = $("#promptText").textContent.replace(/\s+/g, " ").trim();
      if (state.question) t = t.replace("[su pregunta]", state.question);
      say(await copyOut(t) ? "Encargo copiado ✓ Cambia lo que está entre corchetes" : "No se pudo copiar en este navegador");
    });

    /* La lista de fuentes del equipo */
    const TYPE_SHORT = { articulo: "Artículo", libro: "Libro", capitulo: "Capítulo", informe: "Informe",
                         prensa: "Prensa", web: "Página web" };
    const ACADEMIC = ["articulo", "libro", "capitulo"];
    const LAYER = { caso: "El caso", concepto: "El concepto", ambas: "Caso y concepto" };
    const counted = () => state.sources.filter(s => (s.title || "").trim() || (s.authors || "").trim());

    const paintCard = () => {
      if (!fuentesForm) return;
      const list = counted();
      $("#bStyle").textContent = STYLE_NAME[state.style];
      $("#bTeam").textContent = state.team;
      $("#bQ").textContent = state.question;
      $("#bWords").textContent = state.words;
      $("#bCrew").textContent = state.crew;
      $("#bRefHead").textContent = REF_LABEL[state.style];
      $("#bTip").textContent = state.style === "apa"
        ? "Revisen las mayúsculas: en APA, el título solo al inicio, después de los dos puntos y en nombres propios. La lista no las cambia."
        : "Revisen las mayúsculas: en los títulos en inglés, cada palabra importante. La lista no las cambia.";

      const n = list.length;
      const acad = list.filter(s => ACADEMIC.includes(s.type)).length;
      const caso = list.filter(s => s.layer === "caso" || s.layer === "ambas").length;
      const conc = list.filter(s => s.layer === "concepto" || s.layer === "ambas").length;
      const anch = list.filter(s => s.anchor?.every(Boolean)).length;
      const adds = list.filter(s => (s.adds || "").trim()).length;
      const checks = [
        [n >= 4, "Cuatro fuentes o más", `${n} / 4`],
        [acad >= 3, "Tres académicas o más", `${acad} / 3`],
        [caso > 0 && conc > 0, "Fuentes del caso y del concepto", `${caso} · ${conc}`],
        [n > 0 && anch === n, "Todas pasan la prueba del ancla", `${anch} de ${n}`],
        [n > 0 && adds === n, "Todas dicen qué aportan", `${adds} de ${n}`]
      ];
      $("#bCheck").replaceChildren(...checks.map(([ok, label, num]) => {
        const li = document.createElement("li");
        li.className = ok ? "is-ok" : "";
        li.innerHTML = `<span class="fc-mark" aria-hidden="true">${ok ? "✓" : ""}</span><span>${label}</span><b>${num}</b>`;
        li.setAttribute("aria-label", `${label}: ${ok ? "listo" : "pendiente"}, ${num}`);
        return li;
      }));

      const sorted = [...list].sort((a, b) => CITE.key(a).localeCompare(CITE.key(b), "es", { sensitivity: "base" }));
      const refs = $("#bRefs");
      if (!sorted.length) {
        const li = document.createElement("li");
        li.className = "fref-empty";
        li.textContent = "Aquí aparecen sus fuentes, en orden alfabético y en el estilo que elijan.";
        refs.replaceChildren(li);
      } else {
        refs.replaceChildren(...sorted.map(s => {
          const li = document.createElement("li");
          const ref = document.createElement("p");
          ref.className = "fref";
          ref.innerHTML = CITE.html(CITE.ref(s, state.style), false);
          const meta = document.createElement("p");
          meta.className = "fref-meta";
          const k = (s.anchor || []).filter(Boolean).length;
          meta.textContent = [`⚓ ${k}/5`, LAYER[s.layer], s.port].filter(Boolean).join(" · ");
          li.append(ref, meta);
          if ((s.adds || "").trim()) {
            const why = document.createElement("p");
            why.className = "fref-adds";
            why.textContent = s.adds.trim();
            li.appendChild(why);
          }
          return li;
        }));
      }
    };

    if (fuentesForm) {
      const srcList = $("#srcList");
      const tpl = $("#srcTpl");
      const TOP = { team: "#fTeam", crew: "#fCrew", question: "#fQuestion", words: "#fWords" };
      Object.entries(TOP).forEach(([k, sel]) => { $(sel).value = state[k] || ""; });
      $$('input[name="fStyle"]').forEach(r => { r.checked = r.value === state.style; });
      if (recovered) $("#fNotice").hidden = false;

      const labelOf = (s) => {
        const who = (s.authors || "").split(/\n|;/)[0].split(",")[0].trim();
        const when = s.date ? s.date.slice(0, 4) : (s.year || "").trim();
        if (!who && !(s.title || "").trim()) return "Fuente nueva";
        return `${who || (s.title || "").trim().split(" ").slice(0, 4).join(" ")} (${when || "s. f."}) · ${TYPE_SHORT[s.type]}`;
      };
      const showFor = (node, type) => {
        $$("[data-show]", node).forEach(el => { el.hidden = !el.dataset.show.split(" ").includes(type); });
        $$("label[data-label-default]", node).forEach(l => {
          l.innerHTML = l.dataset[`label${type.charAt(0).toUpperCase()}${type.slice(1)}`] || l.dataset.labelDefault;
        });
      };
      const paintHead = (node, s) => {
        $(".src-label", node).textContent = labelOf(s);
        const k = (s.anchor || []).filter(Boolean).length;
        const badge = $(".src-anchor", node);
        badge.textContent = `⚓ ${k}/5`;
        badge.classList.toggle("is-ok", k === 5);
      };
      const renumber = () => $$(".src", srcList).forEach((node, i) => {
        $(".src-n", node).textContent = String(i + 1).padStart(2, "0");
      });
      const mount = (s, open) => {
        const node = tpl.content.firstElementChild.cloneNode(true);
        node.dataset.id = s.id;
        node.open = open;
        $$(".field", node).forEach(f => {
          const ctl = $("[data-k]", f);
          const lab = $(":scope > label", f);
          if (!ctl || !lab) return;
          ctl.id = `src-${s.id}-${ctl.dataset.k}`;
          lab.htmlFor = ctl.id;
          if (!lab.dataset.labelDefault && Object.keys(lab.dataset).some(k => k.startsWith("label"))) {
            lab.dataset.labelDefault = lab.innerHTML;
          }
        });
        $$("[data-k]", node).forEach(ctl => { ctl.value = s[ctl.dataset.k] || ""; });
        $$("[data-a]", node).forEach(c => { c.checked = !!s.anchor?.[Number(c.dataset.a)]; });
        showFor(node, s.type);
        paintHead(node, s);
        srcList.appendChild(node);
        return node;
      };
      state.sources.forEach((s, i) => mount(s, state.sources.length === 1 || i === state.sources.length - 1));
      renumber();

      const sourceOf = (el) => {
        const node = el.closest(".src");
        return node ? [node, state.sources.find(s => s.id === node.dataset.id)] : [];
      };
      const onEdit = (e) => {
        const t = e.target;
        if (t.name === "fStyle") { setStyle(t.value); return; }
        const top = Object.entries(TOP).find(([, sel]) => t.matches(sel));
        if (top) { state[top[0]] = t.value; save(); paintCard(); return; }
        const [node, s] = sourceOf(t);
        if (!s) return;
        if (t.dataset.k) s[t.dataset.k] = t.value;
        if (t.dataset.a) {
          s.anchor = s.anchor || [false, false, false, false, false];
          s.anchor[Number(t.dataset.a)] = t.checked;
        }
        if (t.dataset.k === "type") showFor(node, s.type);
        paintHead(node, s);
        save();
        paintCard();
      };
      fuentesForm.addEventListener("input", onEdit);
      fuentesForm.addEventListener("change", onEdit);
      fuentesForm.addEventListener("submit", e => e.preventDefault());

      $("#srcAdd").addEventListener("click", () => {
        $$(".src", srcList).forEach(d => { d.open = false; });
        const s = blank();
        state.sources.push(s);
        save();
        const node = mount(s, true);
        renumber();
        node.scrollIntoView({ behavior: "smooth", block: "start" });
        $("[data-k='authors']", node).focus({ preventScroll: true });
      });
      srcList.addEventListener("click", (e) => {
        const del = e.target.closest(".src-del");
        if (!del) return;
        const [node, s] = sourceOf(del);
        if (!s) return;
        const empty = !(s.title || s.authors || s.link || s.adds);
        if (!empty && !window.confirm(`¿Quitar «${labelOf(s)}» de la lista?`)) return;
        state.sources = state.sources.filter(x => x !== s);
        node.remove();
        renumber();
        save();
        paintCard();
      });

      // Para el foro: texto plano y, para el editor de Moodle, el mismo texto con cursivas.
      const asText = () => {
        const list = counted().sort((a, b) => CITE.key(a).localeCompare(CITE.key(b), "es", { sensitivity: "base" }));
        const acad = list.filter(s => ACADEMIC.includes(s.type)).length;
        const anch = list.filter(s => s.anchor?.every(Boolean)).length;
        const items = v => (v || "").split("\n").map(x => x.trim()).filter(Boolean);
        const head = [
          "LAS FUENTES DEL EQUIPO · ESTADO DEL ARTE",
          "Geopolítica Internacional · FCA UNAM · Grupo 1541 · 2027-1 · 29 de octubre de 2026",
          ""
        ];
        if (state.team.trim()) head.push(`Equipo: ${state.team.trim()}`);
        if (items(state.crew).length) head.push("Integrantes:", ...items(state.crew).map(x => `  · ${x}`));
        if (state.question.trim()) head.push(`Pregunta: ${state.question.trim()}`);
        if (items(state.words).length) head.push("Palabras clave:", ...items(state.words).map(x => `  · ${x}`));
        head.push(`Estilo: ${STYLE_NAME[state.style]}`,
                  `Resumen: ${list.length} ${list.length === 1 ? "fuente" : "fuentes"} · ${acad} ${acad === 1 ? "académica" : "académicas"} · prueba del ancla completa en ${anch} de ${list.length}`);

        const entries = list.map(s => {
          const ref = CITE.ref(s, state.style);
          const notes = [`Prueba del ancla: ${(s.anchor || []).filter(Boolean).length} de 5`,
                         LAYER[s.layer] && `Capa: ${LAYER[s.layer].toLowerCase()}`,
                         s.port && `Encontrada en: ${s.port}`].filter(Boolean).join(" · ");
          return { ref, adds: (s.adds || "").trim(), notes };
        });
        const title = REF_LABEL[state.style];
        const text = [...head, "", title.toUpperCase(), "",
          ...entries.flatMap(e => [CITE.text(e.ref), ...(e.adds ? [`  Aporta: ${e.adds}`] : []), `  ${e.notes}`, ""])
        ].join("\n").trim();
        const html = head.map(l => `<p style="margin:0">${CITE.escape(l) || "&nbsp;"}</p>`).join("")
          + `<p style="margin:1em 0 .6em"><b>${title}</b></p>`
          + entries.map(e => `<p style="margin:0;padding-left:2em;text-indent:-2em">${CITE.html(e.ref, false)}</p>`
            + `<p style="margin:0 0 1em 2em">${e.adds ? `Aporta: ${CITE.escape(e.adds)}<br>` : ""}${CITE.escape(e.notes)}</p>`).join("");
        return { text, html, n: list.length };
      };

      $("#fuentesCopy").addEventListener("click", async () => {
        const out = asText();
        if (!out.n) { say("Agreguen al menos una fuente primero ⚓"); return; }
        say(await copyOut(out.text, out.html) ? "Lista copiada ✓ Pégala en el foro de Moodle" : "No se pudo copiar en este navegador");
      });
      $("#fuentesPrint").addEventListener("click", () => printOnly($("#bcard")));
      $("#fuentesClear").addEventListener("click", () => {
        if (!window.confirm("¿Borrar toda la lista del equipo? No se puede deshacer.")) return;
        state = { team: "", crew: "", question: "", words: "", style: state.style, sources: [blank()] };
        Object.values(TOP).forEach(sel => { $(sel).value = ""; });
        srcList.replaceChildren();
        mount(state.sources[0], true);
        renumber();
        $("#fNotice").hidden = true;
        save();
        paintCard();
        say("Lista en blanco");
      });
    }

    setStyle(state.style);

    /* Modo presentación: el taller en láminas para el proyector */
    // Lienzo fijo de 1600 × 900 que se escala a la pantalla, pasos que se destapan
    // dentro de cada lámina y un reloj por estación. Avanzan las flechas, la barra
    // espaciadora y los controles de presentación (Av Pág / Re Pág); Esc sale.
    const pres = $("#pres");
    if (pres) {
      const stage  = $(".pres-stage", pres);
      const slides = $$(".pslide", pres);
      const clocks = $$("[data-clock]", pres);
      const where  = $("#pbWhere");
      const count  = $("#pbCount");
      const meter  = $(".pb-progress", pres);
      const pbTimer = $("#pbTimer");
      const homeLabel = where.textContent;
      // Las estaciones y sus minutos salen del reloj del taller.
      const ST = [null, ...$$(".clock-st").map(b => ({
        name: $("strong", b).textContent.trim(), min: parseInt($("small", b).textContent, 10)
      }))];
      let at = 0, step = 0, back = null;

      // Las láminas «¿Existe?» llevan los mismos botones de copiar que las tarjetas.
      const cardCopies = $$(".vcheck .vcopy");
      $$(".p-check .p-copy", pres).forEach((box, i) => {
        box.replaceChildren(...$$("button", cardCopies[i] || document.createElement("p")).map(b => {
          const c = b.cloneNode(true);
          c.textContent = `⧉ ${b.textContent}`;
          return c;
        }));
      });

      $$("[data-cite-ref]", pres).forEach(p => {
        p.innerHTML = CITE.html(CITE.ref(EJEMPLOS.articulo, p.dataset.citeRef));
      });
      $$("[data-cite-in]", pres).forEach(p => {
        const st = p.dataset.citeIn;
        let h = CITE.html(CITE.cite(EJEMPLOS.articulo, st, EJEMPLOS.articulo.pg));
        if (st === "apa") h += ` <span class="p-or">o</span> ${CITE.html(CITE.narrative(EJEMPLOS.articulo))}`;
        if (st === "chicago") h = `<sup>1</sup> ${h}`;
        p.innerHTML = h;
      });

      /* El reloj de la estación */
      const T = { st: 0, total: 0, left: 0, endAt: 0, id: null, done: false };
      const mmss = s => `${pad(Math.floor(s / 60))}:${pad(s % 60)}`;
      clocks.forEach(c => {
        const st = Number(c.dataset.clock);
        c.innerHTML = `<span class="pc-label">Estación ${st} · ${ST[st]?.min} min</span>`
          + `<span class="pc-time">${mmss((ST[st]?.min || 0) * 60)}</span>`
          + `<span class="pc-ctrl"><button class="pc-go" type="button">▶ Iniciar</button>`
          + `<button class="pc-reset" type="button" aria-label="Reiniciar el reloj">↺</button></span>`;
      });
      const paintTimer = () => {
        const secs = Math.max(0, Math.ceil(T.left));
        pbTimer.hidden = !T.st;
        pbTimer.textContent = `⏱ E${T.st} · ${T.done ? "¡Tiempo!" : mmss(secs)}${T.id || T.done ? "" : " ▶"}`;
        pbTimer.classList.toggle("is-run", !!T.id);
        pbTimer.classList.toggle("is-done", T.done);
        clocks.forEach(c => {
          const st = Number(c.dataset.clock);
          const mine = st === T.st;
          $(".pc-time", c).textContent = !mine ? mmss(ST[st].min * 60) : T.done ? "¡Tiempo!" : mmss(secs);
          $(".pc-go", c).textContent = mine && T.id ? "❚❚ Pausa"
            : mine && !T.done && T.left < T.total ? "▶ Seguir" : "▶ Iniciar";
          c.classList.toggle("is-run", mine && !!T.id);
          c.classList.toggle("is-done", mine && T.done);
        });
      };
      const setTimer = (st) => {
        clearInterval(T.id);
        Object.assign(T, { st, total: ST[st].min * 60, left: ST[st].min * 60, id: null, done: false });
        paintTimer();
      };
      const tick = () => {
        T.left = (T.endAt - Date.now()) / 1000;
        if (T.left <= 0) {
          T.left = 0;
          clearInterval(T.id);
          T.id = null;
          T.done = true;
          beep();
        }
        paintTimer();
      };
      const run = () => {
        if (T.done) { T.left = T.total; T.done = false; }
        T.endAt = Date.now() + T.left * 1000;
        clearInterval(T.id);
        T.id = setInterval(tick, 250);
        paintTimer();
      };
      const toggleTimer = () => {
        if (!T.st) return;
        if (T.id) { clearInterval(T.id); T.id = null; paintTimer(); } else run();
      };
      clocks.forEach(c => {
        const st = Number(c.dataset.clock);
        $(".pc-go", c).addEventListener("click", () => {
          if (T.st !== st) { setTimer(st); run(); } else toggleTimer();
        });
        $(".pc-reset", c).addEventListener("click", () => setTimer(st));
      });
      pbTimer.addEventListener("click", toggleTimer);

      /* Láminas y pasos */
      const fit = () => {
        stage.style.setProperty("--k", Math.min(innerWidth / 1600, innerHeight / 900));
      };
      const stepsOf = (i) => $$("[data-step]", slides[i]);
      const show = (i, revealAll = false) => {
        at = Math.max(0, Math.min(slides.length - 1, i));
        slides.forEach((s, j) => s.classList.toggle("is-on", j === at));
        const steps = stepsOf(at);
        step = revealAll ? steps.length : 0;
        steps.forEach((el, j) => el.classList.toggle("is-shown", j < step));
        count.textContent = `${pad(at + 1)} / ${pad(slides.length)}`;
        meter.style.width = `${((at + 1) / slides.length) * 100}%`;
        const st = Number(slides[at].dataset.station) || 0;
        where.textContent = st ? `Estación ${st} · ${ST[st].name}` : homeLabel;
        if (st && !T.id && T.st !== st) setTimer(st);
        history.replaceState(null, "", `${location.pathname}${location.search}#presentacion-${at + 1}`);
      };
      const next = () => {
        const steps = stepsOf(at);
        if (step < steps.length) { steps[step++].classList.add("is-shown"); return; }
        if (at < slides.length - 1) show(at + 1);
      };
      const prev = () => {
        if (step > 0) { stepsOf(at)[--step].classList.remove("is-shown"); return; }
        if (at > 0) show(at - 1, true);
      };
      // Salir de pantalla completa con Esc también cierra la presentación; con el
      // botón ⛶ solo se sale de pantalla completa.
      let windowed = false;
      const toggleFull = () => {
        if (document.fullscreenElement) { windowed = true; document.exitFullscreen().catch(() => {}); }
        else pres.requestFullscreen?.().catch(() => {});
      };

      const open = (i = 0) => {
        back = document.activeElement;
        pres.hidden = false;
        root.classList.add("is-presenting");
        // Lo demás de la página queda fuera del alcance del teclado y del lector de pantalla.
        [...document.body.children].forEach(el => { if (el !== pres) el.inert = true; });
        fit();
        show(i);
        stage.focus({ preventScroll: true });
        if (!document.fullscreenElement) pres.requestFullscreen?.().catch(() => {});
      };
      const close = () => {
        if (pres.hidden) return;
        if (document.fullscreenElement) { windowed = true; document.exitFullscreen().catch(() => {}); }
        pres.hidden = true;
        root.classList.remove("is-presenting");
        [...document.body.children].forEach(el => { el.inert = false; });
        history.replaceState(null, "", `${location.pathname}${location.search}#sesion-actual`);
        back?.focus?.({ preventScroll: true });
      };

      $$("[data-present]").forEach(b => b.addEventListener("click", (e) => { e.preventDefault(); open(0); }));
      $("#pbPrev").addEventListener("click", prev);
      $("#pbNext").addEventListener("click", next);
      $("#pbFull").addEventListener("click", toggleFull);
      $("#pbExit").addEventListener("click", close);
      window.addEventListener("resize", () => { if (!pres.hidden) fit(); });
      document.addEventListener("fullscreenchange", () => {
        $("#pbFull").setAttribute("aria-pressed", String(!!document.fullscreenElement));
        if (!document.fullscreenElement && !windowed && !pres.hidden) close();
        windowed = false;
        if (!pres.hidden) fit();
      });
      document.addEventListener("keydown", (e) => {
        if (pres.hidden || e.altKey || e.ctrlKey || e.metaKey) return;
        const onButton = e.target.closest?.("button");
        const k = e.key;
        if (["ArrowRight", "ArrowDown", "PageDown"].includes(k) || (!onButton && (k === " " || k === "Enter"))) { e.preventDefault(); next(); }
        else if (["ArrowLeft", "ArrowUp", "PageUp", "Backspace"].includes(k)) { e.preventDefault(); prev(); }
        else if (k === "Home") { e.preventDefault(); show(0); }
        else if (k === "End") { e.preventDefault(); show(slides.length - 1, true); }
        else if (k === "Escape") { e.preventDefault(); close(); }
        else if (k === "t" || k === "T") toggleTimer();
        else if (k === "f" || k === "F") toggleFull();
      });
      // Un clic en la lámina avanza; en el celular o la tableta, deslizar también.
      let swipeX = null, swiped = false;
      stage.addEventListener("pointerdown", (e) => { swipeX = e.pointerType === "mouse" ? null : e.clientX; swiped = false; });
      stage.addEventListener("pointerup", (e) => {
        if (swipeX === null) return;
        const dx = e.clientX - swipeX;
        swipeX = null;
        if (Math.abs(dx) > 60) { swiped = true; dx < 0 ? next() : prev(); }
      });
      stage.addEventListener("click", (e) => {
        if (swiped || e.target.closest("button, a, .pres-bar, .p-clock")) return;
        next();
      });

      // Un enlace a #presentacion-N abre esa lámina, al cargar o con la página abierta.
      const fromHash = () => {
        const deep = /^#presentacion(?:-(\d+))?$/.exec(location.hash);
        if (!deep) return;
        const i = (Number(deep[1]) || 1) - 1;
        if (pres.hidden) open(i); else show(i);
      };
      window.addEventListener("hashchange", fromHash);
      fromHash();
    }
  }

  /* ── Nord Stream: rutas del gas ─────────────────────────────────────── */
  // Cada botón y cada trazo del esquema llevan data-route; la ficha, data-for.
  $$("[data-gasmap]").forEach(box => {
    const btns   = $$(".gas-bar [data-route]", box);
    const routes = $$(".rm-route", box);
    const cards  = $$(".gas-card", box);
    const show = (route) => {
      btns.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.route === route)));
      routes.forEach(g => g.classList.toggle("is-dim", route !== "todas" && g.dataset.route !== route));
      cards.forEach(c => { c.hidden = c.dataset.for !== route; });
    };
    btns.forEach(b => b.addEventListener("click", () => show(b.dataset.route)));
    routes.forEach(g => g.addEventListener("click", () => {
      const on = btns.find(b => b.getAttribute("aria-pressed") === "true");
      show(on?.dataset.route === g.dataset.route ? "todas" : g.dataset.route);
    }));
  });

  /* ── Nord Stream: cinco actores en pestañas ─────────────────────────── */
  $$("[data-cast]").forEach(box => {
    const tabs = $$('[role="tab"]', box);
    const pick = (tab, focus) => {
      tabs.forEach(t => {
        const on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => pick(tab));
      tab.addEventListener("keydown", (e) => {
        const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (step) { e.preventDefault(); pick(tabs[(i + step + tabs.length) % tabs.length], true); }
        else if (e.key === "Home") { e.preventDefault(); pick(tabs[0], true); }
        else if (e.key === "End") { e.preventDefault(); pick(tabs[tabs.length - 1], true); }
      });
    });
  });

  /* ── Glosario: buscar y filtrar por grupo ───────────────────────────── */
  // La búsqueda ignora acentos y mayúsculas: «transito» encuentra «tránsito».
  const glossGrid = $("#glossGrid");
  if (glossGrid) {
    const items = $$(".concept", glossGrid);
    const q     = $("#glossQ");
    const chips = $$(".gloss-chips [data-g]");
    const count = $("#glossCount");
    const fold  = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const texts = items.map(it => fold(it.textContent));
    let group = "todo";
    const apply = () => {
      const words = fold(q?.value || "").split(/\s+/).filter(Boolean);
      let shown = 0;
      items.forEach((it, k) => {
        const ok = (group === "todo" || it.dataset.g === group) && words.every(w => texts[k].includes(w));
        it.hidden = !ok;
        if (ok) shown++;
      });
      if (count) count.textContent = shown === items.length
        ? `${items.length} términos`
        : shown ? `${shown} de ${items.length} términos` : "Ningún término coincide. Prueba con otra palabra.";
    };
    q?.addEventListener("input", apply);
    chips.forEach(c => c.addEventListener("click", () => {
      group = c.dataset.g;
      chips.forEach(b => b.setAttribute("aria-pressed", String(b === c)));
      apply();
    }));
    apply();
  }

  /* ── Videos del semestre: buscar y ver una sola sesión ──────────────── */
  const vidQ = $("#vidQ");
  if (vidQ) {
    const groups = $$(".vgroup");
    const chips  = $$(".vchips [data-g]");
    const count  = $("#vidCount");
    const fold   = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const cards  = groups.flatMap(g => $$(".vcard", g).map(c => ({ c, g, text: fold(c.textContent) })));
    let pick = "todo";
    const apply = () => {
      const words = fold(vidQ.value).split(/\s+/).filter(Boolean);
      let shown = 0;
      cards.forEach(x => {
        const ok = (pick === "todo" || x.g.dataset.g === pick) && words.every(w => x.text.includes(w));
        x.c.hidden = !ok;
        if (ok) shown++;
      });
      groups.forEach(g => { g.hidden = !$$(".vcard", g).some(c => !c.hidden); });
      if (count) count.textContent = shown === cards.length
        ? `${cards.length} videos`
        : shown ? `${shown} de ${cards.length} videos` : "Ningún video coincide. Prueba con otra palabra.";
    };
    vidQ.addEventListener("input", apply);
    chips.forEach(c => c.addEventListener("click", () => {
      pick = c.dataset.g;
      chips.forEach(b => b.setAttribute("aria-pressed", String(b === c)));
      apply();
    }));
    apply();
  }
})();
