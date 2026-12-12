/* Lógica común: datos, sobre, cuenta atrás, calendario, mapa, programa y confirmación. */
(function () {
  const C = window.BODA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const start = new Date(C.inicio);
  const end = new Date(C.fin);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Textos ---------- */
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("es-ES", {
      weekday: "long", day: "numeric", month: "long", year: "numeric",
      hour: "2-digit", minute: "2-digit", timeZone: "Europe/Madrid",
    }).formatToParts(start).map((p) => [p.type, p.value])
  );
  const pad = (n) => String(n).padStart(2, "0");
  const monthNum = pad(new Intl.DateTimeFormat("es-ES", { month: "numeric", timeZone: "Europe/Madrid" }).format(start));
  const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  const binds = {
    p1: C.pareja[0],
    p2: C.pareja[1],
    pareja: `${C.pareja[0]} y ${C.pareja[1]}`,
    iniciales: `${C.pareja[0][0]}${C.pareja[1][0]}`,
    i1: C.pareja[0][0],
    i2: C.pareja[1][0],
    diaSemana: parts.weekday,
    dia: parts.day,
    mes: parts.month,
    mesNum: monthNum,
    anio: parts.year,
    anioCorto: parts.year.slice(2),
    hora: `${parts.hour}:${parts.minute}`,
    fechaLarga: `${cap(parts.weekday)} ${parts.day} de ${cap(parts.month)} de ${parts.year}`,
    fechaMedia: `${parts.day} de ${cap(parts.month)} de ${parts.year}`,
    fechaNum: `${pad(parts.day)}.${monthNum}.${parts.year.slice(2)}`,
    lugar: C.lugar.nombre,
    direccion: C.lugar.direccion,
    ciudad: C.lugar.ciudad,
    limite: C.confirmarAntesDe,
  };
  $$("[data-b]").forEach((el) => { el.textContent = binds[el.dataset.b] ?? ""; });
  document.title = document.title.replace("{pareja}", binds.pareja);

  /* ---------- Cuenta atrás ---------- */
  const cd = $$("[data-cd]");
  if (cd.length) {
    const tick = () => {
      let ms = Math.max(0, start - Date.now());
      const v = {
        d: Math.floor(ms / 864e5),
        h: Math.floor(ms / 36e5) % 24,
        m: Math.floor(ms / 6e4) % 60,
        s: Math.floor(ms / 1e3) % 60,
      };
      cd.forEach((el) => {
        const k = el.dataset.cd;
        el.textContent = k === "d" ? v.d : pad(v[k]);
      });
      $$("[data-cd-label]").forEach((el) => {
        const [one, many] = el.dataset.cdLabel.split("|");
        el.textContent = v[el.dataset.cdUnit] === 1 ? one : many;
      });
    };
    tick();
    setInterval(tick, 1000);
  }

  /* ---------- Calendario ---------- */
  const utc = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const title = `Boda de ${binds.pareja}`;
  const where = `${C.lugar.nombre}, ${C.lugar.direccion}, ${C.lugar.ciudad}`;
  const details = `Nos casamos. Programa e información: ${location.href.split("#")[0]}`;
  const gcal =
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    `&text=${encodeURIComponent(title)}` +
    `&dates=${utc(start)}/${utc(end)}` +
    `&details=${encodeURIComponent(details)}` +
    `&location=${encodeURIComponent(where)}`;
  const esc = (s) => s.replace(/[,;\\]/g, (m) => "\\" + m);
  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//boda//invitacion//ES", "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:boda-${utc(start)}@invitacion`,
    `DTSTAMP:${utc(new Date())}`,
    `DTSTART:${utc(start)}`,
    `DTEND:${utc(end)}`,
    `SUMMARY:${esc(title)}`,
    `LOCATION:${esc(where)}`,
    `DESCRIPTION:${esc(details)}`,
    "BEGIN:VALARM", "TRIGGER:-P1D", "ACTION:DISPLAY", `DESCRIPTION:${esc(title)} es mañana`, "END:VALARM",
    "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
  $$('[data-cal="google"]').forEach((a) => { a.href = gcal; a.target = "_blank"; a.rel = "noopener"; });
  $$('[data-cal="ics"]').forEach((a) => {
    a.href = "data:text/calendar;charset=utf-8," + encodeURIComponent(ics);
    a.download = "boda.ics";
  });

  /* ---------- Mapa ---------- */
  const mq = encodeURIComponent(C.lugar.mapa || `${C.lugar.nombre}, ${C.lugar.ciudad}`);
  $$("[data-map]").forEach((f) => {
    f.src = `https://www.google.com/maps?q=${mq}&z=15&output=embed`;
    f.title = `Mapa: ${C.lugar.nombre}`;
    f.loading = "lazy";
    f.referrerPolicy = "no-referrer-when-downgrade";
  });
  $$("[data-route]").forEach((a) => {
    a.href = `https://www.google.com/maps/dir/?api=1&destination=${mq}`;
    a.target = "_blank"; a.rel = "noopener";
  });

  /* ---------- Programa ---------- */
  const ICONS = window.BODA_ICONS || {};
  $$("[data-programa]").forEach((list) => {
    const n = C.programa.length;
    list.innerHTML = C.programa.map((p, i) => `
      <li class="tl-item" style="--i:${i}">
        <div class="tl-icon">${ICONS[p.icono] || ""}</div>
        <div class="tl-body">
          <h3 class="tl-title">${p.titulo}</h3>
          <time class="tl-time">${p.hora} h</time>
          <p class="tl-text">${p.texto}</p>
        </div>
        ${i < n - 1 && ICONS.enlace ? ICONS.enlace : ""}
      </li>`).join("");
  });

  /* ---------- Confirmación ---------- */
  const form = $("[data-rsvp]");
  if (form) {
    const KEY = "boda-rsvp";
    const names = $("[data-names]", form);
    const count = form.elements.personas;
    const done = $("[data-rsvp-done]");
    const msg = $("[data-rsvp-msg]");
    const err = $("[data-rsvp-error]", form);
    const submit = $('[type="submit"]', form);
    const max = C.maxPersonas || 6;
    count.max = max;

    const attending = () => (form.elements.asistencia.value || "si") === "si";

    const renderNames = () => {
      const n = attending() ? Math.min(max, Math.max(1, Number(count.value) || 1)) : 1;
      const prev = $$("input", names).map((i) => i.value);
      const first = names.dataset.first || "Tu nombre y apellidos";
      const other = names.dataset.other || "Persona";
      names.innerHTML = Array.from({ length: n }, (_, i) => `
        <label class="field name-field">
          <span class="field-label">${i === 0 ? first : other.includes("{n}") ? other.replace("{n}", i + 1) : `${other} ${i}`}</span>
          <input name="nombre${i + 1}" autocomplete="${i === 0 ? "name" : "off"}" required value="${(prev[i] || "").replace(/"/g, "&quot;")}">
        </label>`).join("");
    };

    $$("[data-step]", form).forEach((b) => b.addEventListener("click", () => {
      count.value = Math.min(max, Math.max(1, (Number(count.value) || 1) + Number(b.dataset.step)));
      renderNames();
      $$("[data-step]", form).forEach((x) => {
        x.disabled = (x.dataset.step < 0 && count.value <= 1) || (x.dataset.step > 0 && count.value >= max);
      });
    }));
    count.addEventListener("input", renderNames);

    const syncAttendance = () => {
      const yes = attending();
      form.classList.toggle("is-declining", !yes);
      $$("[data-if-si]", form).forEach((el) => {
        el.hidden = !yes;
        $$("input, textarea", el).forEach((i) => { i.disabled = !yes; });
      });
      renderNames();
    };
    $$('[name="asistencia"]', form).forEach((r) => r.addEventListener("change", syncAttendance));

    const showDone = (data) => {
      const first = (data.nombres[0] || "").split(" ")[0];
      const n = data.nombres.length;
      msg.textContent = data.asistencia === "si"
        ? n > 1
          ? `Hecho, ${first}. Os esperamos a los ${n} el ${binds.dia} de ${binds.mes}.`
          : `Hecho, ${first}. Te esperamos el ${binds.dia} de ${binds.mes}.`
        : `Gracias por avisar, ${first}. Te echaremos de menos.`;
      form.hidden = true;
      done.hidden = false;
    };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      err.hidden = true;
      const fd = new FormData(form);
      const data = {
        asistencia: fd.get("asistencia") || "si",
        nombres: $$("input", names).map((i) => i.value.trim()),
        telefono: fd.get("telefono") || "",
        dieta: fd.getAll("dieta"),
        alergias: fd.get("alergias") || "",
        enviado: new Date().toISOString(),
      };
      // Sin dirección de envío no hay confirmación: nunca se enseña un "hecho" que no ha llegado a nadie
      if (!C.rsvpEndpoint) {
        err.textContent = C.rsvpSinEnvio || "Todavía no podemos recibir confirmaciones por aquí. Escríbenos directamente para decirnos si vienes.";
        err.hidden = false;
        return;
      }
      // Un identificador por invitado, para que cambiar la respuesta actualice su fila en vez de duplicarla
      let id = "";
      try { id = (JSON.parse(localStorage.getItem(KEY) || "null") || {}).id || ""; } catch { /* sin almacenamiento */ }
      data.id = id || (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2));
      submit.disabled = true;
      const label = submit.textContent;
      submit.textContent = "Enviando…";
      try {
        // Petición simple (sin cabeceras propias) para que Apps Script responda sin preflight y con CORS
        const body = new URLSearchParams({
          id: data.id,
          asistencia: data.asistencia,
          personas: data.asistencia === "si" ? data.nombres.length : 0,
          nombres: data.nombres.join(", "),
          dieta: data.dieta.join(", "),
          alergias: data.alergias,
          enviado: data.enviado,
        });
        const res = await fetch(C.rsvpEndpoint, { method: "POST", body });
        const out = await res.json().catch(() => null);
        if (!res.ok || !out || out.ok !== true) throw new Error("respuesta no válida");
        try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* se envió igualmente */ }
        showDone(data);
      } catch {
        err.textContent = "No se ha podido enviar. Comprueba la conexión y vuelve a intentarlo; lo que has escrito sigue aquí.";
        err.hidden = false;
      } finally {
        submit.disabled = false;
        submit.textContent = label;
      }
    });

    $$("[data-rsvp-edit]").forEach((b) => b.addEventListener("click", () => {
      done.hidden = true;
      form.hidden = false;
      form.elements[0].focus();
    }));

    syncAttendance();
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "null");
      if (saved) {
        count.value = saved.nombres.length;
        if (form.elements.telefono) form.elements.telefono.value = saved.telefono || "";
        form.elements.alergias.value = saved.alergias;
        $$('[name="dieta"]', form).forEach((c) => { c.checked = saved.dieta.includes(c.value); });
        const radio = $(`[name="asistencia"][value="${saved.asistencia}"]`, form);
        if (radio) radio.checked = true;
        syncAttendance();
        $$("input", names).forEach((i, k) => { i.value = saved.nombres[k] || ""; });
        showDone(saved);
      }
    } catch { /* respuesta guardada ilegible: se ignora */ }
  }

  /* ---------- Dibujar al entrar en pantalla ---------- */
  const drawEls = $$(".tl-item, [data-draw]");
  if (reduced || !("IntersectionObserver" in window)) drawEls.forEach((e) => e.classList.add("is-in"));
  else {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
    }), { threshold: 0.35, rootMargin: "0px 0px -8% 0px" });
    drawEls.forEach((e) => io.observe(e));
  }

  /* ---------- Utilidad para cada versión ---------- */
  window.BODA_UI = {
    inView(selector, cls = "is-in", opts = { threshold: 0.4 }) {
      const els = $$(selector);
      if (reduced || !("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add(cls)); return; }
      const io = new IntersectionObserver((entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add(cls); io.unobserve(en.target); }
      }), opts);
      els.forEach((e) => io.observe(e));
    },
    reduced,
  };
})();
