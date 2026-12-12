/* Sobre a pantalla completa. Se carga después de wedding.js.
   Personalización opcional por enlace: ?para=Ana%20María&n=2 */
(function () {
  const root = document.querySelector("[data-sobre]");
  if (!root) return;
  const html = document.documentElement;
  const C = window.BODA;
  const params = new URLSearchParams(location.search);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const skip = location.hash === "#abierta" || params.has("abierta");
  const max = C.maxPersonas || 6;
  const guest = (params.get("para") || "").trim();
  const guestN = Math.min(max, parseInt(params.get("n"), 10) || 0);
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* Rellenar la confirmación si el enlace es personal */
  if (guest) {
    const form = document.querySelector("[data-rsvp]");
    if (form && !localStorage.getItem("boda-rsvp")) {
      if (guestN > 0) {
        form.elements.personas.value = guestN;
        form.elements.personas.dispatchEvent(new Event("input"));
        form.querySelectorAll("[data-step]").forEach((b) => {
          b.disabled = (b.dataset.step < 0 && guestN <= 1) || (b.dataset.step > 0 && guestN >= max);
        });
      }
      const first = form.querySelector("[data-names] input");
      if (first) first.value = guest;
    }
  }

  const name = guest ? esc(guest) : `${esc(C.pareja[0])} y ${esc(C.pareja[1])}`;
  const nameLen = guest ? guest.length : 0;
  const count = guest && guestN > 0 ? `${guestN} ${guestN === 1 ? "persona" : "personas"}` : "";

  root.innerHTML = `
    <div class="s-env">
      <div class="s-body"></div>
      <div class="s-inside"></div>
      <div class="s-text"><p class="s-name${nameLen > 34 ? " is-very-long" : nameLen > 20 ? " is-long" : ""}">${name}</p>${count ? `<p class="s-count">${count}</p>` : ""}<p class="s-hint">Pulsa el sello para abrir</p></div>
      <div class="s-flap">
        <div class="s-flap-out">
          <div class="s-flap-img"></div><div class="s-shade"></div>
          <button class="s-seal" type="button" aria-label="Abrir la invitación"><img src="assets/img/sobre-lacre.webp" alt=""></button>
        </div>
        <div class="s-flap-in"><i></i></div>
      </div>
    </div>`;

  const q = (s) => root.querySelector(s);
  const P = { flap: q(".s-flap"), out: q(".s-flap-out"), shade: q(".s-shade"), text: q(".s-text"), hint: q(".s-hint") };

  const finish = () => {
    root.hidden = true;
    html.classList.remove("is-locked");
    html.classList.add("is-open");
    const main = document.querySelector("main");
    if (main) { main.setAttribute("tabindex", "-1"); main.focus({ preventScroll: true }); }
  };

  if (skip) { finish(); return; }
  html.classList.add("is-locked");
  scrollTo(0, 0);

  if (!window.gsap) { root.addEventListener("click", finish); return; }

  const intro = gsap.timeline();
  // el sobre está desde el primer instante; solo el texto espera a su tipografía para no saltar
  gsap.set(P.text, { opacity: 0 });
  const showText = () => intro.to(P.text, { opacity: 1, duration: 0.6, ease: "power1.out" });
  const fontsReady = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('1em "Ms Madi"'), document.fonts.load('1em "EB Garamond"')]) : Promise.resolve();
  Promise.race([fontsReady, new Promise((r) => setTimeout(r, 1500))]).then(showText, showText);
  // El que late es el sello, no la instrucción: el texto se queda siempre legible
  const pulse = reduced ? gsap.timeline() : gsap.to(q(".s-seal img"), { scale: 1.045, duration: 1.4, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 2 });

  let opened = false;
  root.addEventListener("click", () => {
    if (opened) return;
    opened = true;
    intro.kill(); pulse.kill();

    if (reduced) { gsap.to(root, { opacity: 0, duration: 0.6, onComplete: finish }); return; }

    const heroArt = document.querySelector(".hero-art");
    const heroText = document.querySelectorAll(".hero-text > *");
    if (heroArt) gsap.set(heroArt, { scale: 1.06, transformOrigin: "50% 40%" });
    gsap.set(heroText, { opacity: 0, y: 14 });
    P.out.classList.add("is-up");

    const tl = gsap.timeline();
    tl.to(P.text, { opacity: 0, duration: 0.5, ease: "power1.out" }, 0)
      // la solapa sube, con el lacre pegado
      .to(P.flap, { rotationX: 120, duration: 2.1, ease: "power2.inOut" }, 0.1)
      .to(P.shade, { opacity: 0.3, duration: 1.2, ease: "power1.in" }, 0.1)
      // el sobre entero se difumina y queda la portada
      .to(root, { opacity: 0, duration: 1.1, ease: "power1.inOut" }, 0.95)
      .add(finish, 2.05);
    if (heroArt) tl.to(heroArt, { scale: 1, duration: 2.4, ease: "power2.out" }, 0.95);
    tl.to(heroText, { opacity: 1, y: 0, duration: 1.1, stagger: 0.14, ease: "power2.out", clearProps: "transform,opacity" }, 1.5);
  });
})();
