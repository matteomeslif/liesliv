/* ==========================================================================
   Liesliv — routeur et interactions
   Routes (hash) :
     #/                 Home (scan)
     #/a-propos         À propos
     #/mes-cartes       Mes cartes
     #/carte/<slug>     Fiche d'une carte (+ overlay via le bouton « + »)
   ========================================================================== */

(function () {
  "use strict";

  const { cards, about } = window.LIESLIV;
  const view = document.getElementById("view");
  const sheet = document.getElementById("sheet");
  const menu = document.getElementById("menu");
  const menuToggle = document.getElementById("menu-toggle");
  const splash = document.getElementById("splash");

  /* ---------- Utilitaires ---------- */

  const esc = (str) =>
    String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const findCard = (slug) => cards.find((c) => c.slug === slug);

  /* Titre sur une seule ligne (onglet, textes alternatifs) */
  const flat = (str) => String(str).replace(/\n/g, " ");

  /* Première visite : « Scanne ta première carte ! » tant qu'aucune fiche n'a été ouverte */
  const SEEN_KEY = "liesliv:carte-vue";
  const hasSeenCard = () => { try { return localStorage.getItem(SEEN_KEY) === "1"; } catch (e) { return false; } };
  const markCardSeen = () => { try { localStorage.setItem(SEEN_KEY, "1"); } catch (e) { /* stockage indisponible */ } };

  /* « Mes cartes » : toutes les cartes, ordre de data.js (= Figma), ou triées par catégorie */
  const TAG_ORDER = ["Figure", "Lieu", "Œuvre"];
  /* Tris de « Mes cartes ». Le paquet d'une carte est sa ville (pour l'instant toutes : Nantes). */
  const deckOf = (c) => c.deck || "Nantes";
  /* clé alphabétique : sans guillemets ni ponctuation en tête (« “Untitled” » se range à U) */
  const sortKey = (c) => flat(c.title).replace(/^[^\p{L}\p{N}]+/u, "");
  const SORTS = [
    { id: "paquet", label: "Par paquet", run: (list) => [...new Set(list.map(deckOf))].flatMap((d) => list.filter((c) => deckOf(c) === d)) },
    { id: "categorie", label: "Par catégorie", run: (list) => TAG_ORDER.flatMap((t) => list.filter((c) => c.tag === t)) },
    { id: "alpha", label: "De A à Z", run: (list) => [...list].sort((x, y) => sortKey(x).localeCompare(sortKey(y), "fr", { sensitivity: "base" })) },
    { id: "date", label: "Date d'ajout", soon: true }, /* à brancher quand les cartes auront une date d'ajout */
  ];
  let sortId = "paquet";
  const deckCards = () => SORTS.find((s) => s.id === sortId).run(cards);

  /* En-tête logo partagé (maison floutée + « Liesliv » + bande noire) */
  const brand = (label, isHeading = true) => `
    <header class="brand">
      <img class="brand__house" src="assets/svg/logo-house.svg" alt="" aria-hidden="true">
      <p class="brand__word">Liesliv</p>
      <${isHeading ? "h1" : "p"} class="brand__label band band--label"><span>${esc(label)}</span></${isHeading ? "h1" : "p"}>
    </header>`;

  /* ---------- Vues ---------- */

  function renderHome() {
    return `
      <div class="screen">
        ${brand("Home")}
        <section class="scan" aria-label="Scanner une carte">
          <h2 class="scan__prompt">${hasSeenCard() ? "Scanne une carte" : "Scanne ta première carte !"}</h2>
          <button class="scan__frame" type="button" id="scan-btn" aria-label="Activer la caméra pour scanner le QR code"></button>
          <p class="scan__hint">Vise le QR code en bas à droite de la carte</p>
          <p class="scan__status" id="scan-status" role="status" aria-live="polite"></p>
        </section>
      </div>`;
  }

  /* Bande de texte de la page À propos */
  const note = (text, mod = "") => `<span class="band band--note ${mod}"><span>${esc(text)}</span></span>`;

  function renderAbout() {
    return `
      <div class="screen">
        ${brand("À propos")}
        <section class="about">
          <p class="about__intro">
            ${note("Ce projet a été réalisé")}
            ${note("dans le cadre d’un devoir")}
            ${note("étudiant.")}
          </p>
          <div class="about__text">
            ${about.map((p) => `<p>${esc(p)}</p>`).join("")}
          </div>
          <div class="about__credits">
            <div class="about__group">
              ${note("Merci à", "is-inverse")}
              <p class="about__stack">
                ${note("Bye bye binarie")}
                ${note("pour la typographie")}
                ${note("Homoneta", "is-display")}
              </p>
              <p class="about__stack">
                ${note("Nathalie OLLIVIER-MINEAU")}
                ${note("pour l’accompagnement")}
              </p>
            </div>
            <div class="about__group">
              ${note("Par", "is-inverse")}
              ${note("MESLIF Matteo")}
            </div>
          </div>
        </section>
      </div>`;
  }

  function renderDeck() {
    return `
      <div class="screen">
        ${brand("Mes cartes")}
        <div class="sort">
        <button class="sort-btn" type="button" id="sort-btn" aria-label="Trier les cartes" aria-haspopup="true" aria-expanded="false" aria-controls="sort-menu">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 16V4M2.5 7.5 6 4l3.5 3.5M14 4v12m-3.5-3.5L14 16l3.5-3.5"/></svg>
        </button>
        <ul class="sort-menu" id="sort-menu" hidden>
          ${SORTS.map(sortOption).join("")}
        </ul>
        </div>
        <ul class="deck">
          ${deckCards()
            .map(
              (c) => `
            <li data-slug="${c.slug}">
              <a class="deck__card" href="#/carte/${c.slug}">
                <img src="${c.card}" alt="Carte ${esc(flat(c.title))}" loading="lazy" width="164" height="282">
              </a>
            </li>`
            )
            .join("")}
        </ul>
      </div>`;
  }

  const sortOption = (s) => `
            <li>
              <button class="band band--menu" type="button" data-sort="${s.id}"${s.id === sortId ? ' aria-current="true"' : ""}${s.soon ? " disabled" : ""}><span>${esc(s.label)}</span></button>
            </li>`;

  /* Change de tri, avec glissement des cartes vers leur nouvelle place (technique FLIP) */
  function applySort(id) {
    if (id === sortId) return;
    sortId = id;
    view.querySelectorAll("[data-sort]").forEach((b) => b.toggleAttribute("aria-current", b.dataset.sort === id));
    const deck = view.querySelector(".deck");
    const items = [...deck.children];
    const before = new Map(items.map((li) => [li, li.getBoundingClientRect()]));
    const bySlug = new Map(items.map((li) => [li.dataset.slug, li]));
    deckCards().forEach((c) => deck.appendChild(bySlug.get(c.slug)));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    items.forEach((li) => {
      const a = before.get(li);
      const b = li.getBoundingClientRect();
      const dx = a.left - b.left;
      const dy = a.top - b.top;
      if (dx || dy) li.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], { duration: 450, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
    });
  }

  function renderCard(card) {
    const titleClass = (card.big ? " is-big" : "") + (card.twoLines ? " is-2lines" : "");
    const focus = card.focus ? ` style="object-position:${card.focus}"` : "";
    return `
      <article class="screen fiche">
        <header class="fiche__head${card.twoLines ? " is-2lines" : ""}">
          <h1 class="fiche__title${titleClass}">${esc(card.title)}</h1>
          <button class="plus-btn" type="button" data-open-sheet aria-haspopup="dialog" aria-label="En savoir plus sur ${esc(flat(card.title))}">+</button>
        </header>
        <div class="fiche__body">
          <figure class="fiche__media" style="margin-block:0">
            <img class="fiche__img" src="${card.image}" alt="${esc(flat(card.title))}"${focus} width="345" height="259">
            <span class="fiche__tag band band--label"><span>${esc(card.tag)}</span></span>
          </figure>
          <ul class="fiche__list" aria-label="Ressources">
            ${card.links
              .map(
                (l) => `
              <li class="res">
                <p class="res__meta"><span>${esc(l.type)}</span><span>${esc(l.year)}</span></p>
                <a class="res__link" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.title)}</a>
                <p class="res__source">${esc(l.source)}</p>
              </li>`
              )
              .join("")}
          </ul>
        </div>
      </article>`;
  }

  /* ---------- Overlay de fiche ---------- */

  let lastFocus = null;

  function openSheet(card) {
    lastFocus = document.activeElement;
    const title = sheet.querySelector(".sheet__title");
    title.textContent = card.title;
    title.classList.toggle("is-big", !!card.big);
    title.classList.toggle("is-2lines", !!card.twoLines);
    sheet.querySelector(".sheet__dates").textContent = card.dates;
    sheet.querySelector(".sheet__text").textContent = card.bio;
    sheet.hidden = false;
    requestAnimationFrame(() => sheet.classList.add("is-open"));
    sheet.querySelector(".sheet__close").focus();
  }

  function closeSheet(restoreFocus = true) {
    if (sheet.hidden) return;
    sheet.classList.remove("is-open");
    setTimeout(() => { sheet.hidden = true; }, 300);
    if (restoreFocus && lastFocus) lastFocus.focus();
  }

  sheet.querySelector(".sheet__close").addEventListener("click", () => closeSheet());

  /* ---------- Menu burger ---------- */

  function setMenu(open) {
    menu.hidden = !open;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
  }
  menuToggle.addEventListener("click", () => setMenu(menu.hidden));
  document.addEventListener("click", (e) => {
    if (!menu.hidden && !e.target.closest(".tabbar")) setMenu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!menu.hidden) { setMenu(false); menuToggle.focus(); }
    closeSheet();
  });

  /* ---------- Scan QR (caméra + BarcodeDetector si disponible) ---------- */

  let stream = null;

  function stopCamera() {
    if (stream) stream.getTracks().forEach((t) => t.stop());
    stream = null;
  }

  /* Le QR code d'une carte pointe vers …#/carte/<slug> (ou contient le slug) */
  function slugFromCode(value) {
    const m = String(value).match(/carte\/([a-z0-9-]+)/i);
    if (m && findCard(m[1])) return m[1];
    const hit = cards.find((c) => String(value).toLowerCase().includes(c.slug));
    return hit ? hit.slug : null;
  }

  /* Erreur de caméra : pop-up affichée dans le cadre de scan (et annoncée aux lecteurs d'écran) */
  function showScanError(frame, status, title, text, retry = true) {
    hideScanError(frame);
    const pop = document.createElement("span");
    pop.className = "scan__alert";
    pop.setAttribute("aria-hidden", "true");
    pop.innerHTML = `
      <span class="scan__alert-box">
        <span class="band band--note is-inverse"><span>${esc(title)}</span></span>
        <span class="scan__alert-text">${esc(text)}</span>
        ${retry ? '<span class="band band--note"><span>Toucher pour réessayer</span></span>' : ""}
      </span>`;
    frame.appendChild(pop);
    frame.classList.add("has-alert");
    status.textContent = `${title}. ${text}`;
    status.classList.add("visually-hidden");
  }
  function hideScanError(frame) {
    const pop = frame.querySelector(".scan__alert");
    if (pop) pop.remove();
    frame.classList.remove("has-alert");
  }

  async function startScan(frame, status) {
    if (stream) return;
    hideScanError(frame);
    status.classList.remove("visually-hidden");
    status.textContent = "";
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      if (window.isSecureContext) showScanError(frame, status, "Caméra indisponible", "Cet appareil ne permet pas d'utiliser la caméra.", false);
      else showScanError(frame, status, "Connexion non sécurisée", "La caméra ne fonctionne qu'en HTTPS.", false);
      return;
    }
    let media;
    try {
      media = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: false });
    } catch (e) {
      if (!frame.isConnected) return;
      if (e.name === "NotAllowedError") showScanError(frame, status, "Accès à la caméra refusé", "Autorise la caméra dans ton navigateur pour scanner tes cartes.");
      else showScanError(frame, status, "Aucune caméra", "Aucune caméra n'a été trouvée sur cet appareil.");
      return;
    }
    /* On a quitté la page pendant la demande d'autorisation : on coupe tout de suite */
    if (!frame.isConnected || stream) { media.getTracks().forEach((t) => t.stop()); return; }
    stream = media;
    status.textContent = "";
    const video = document.createElement("video");
    video.setAttribute("playsinline", "");
    video.muted = true;
    video.srcObject = stream;
    frame.appendChild(video);
    frame.classList.add("is-live");
    await video.play().catch(() => {});

    if (!("BarcodeDetector" in window)) {
      showScanError(frame, status, "Scan non pris en charge", "Ce navigateur ne sait pas lire les QR codes.", false);
      return;
    }
    status.textContent = "Recherche du QR code…";
    const detector = new window.BarcodeDetector({ formats: ["qr_code"] });
    const tick = async () => {
      if (!stream) return;
      try {
        const codes = await detector.detect(video);
        const slug = codes.length ? slugFromCode(codes[0].rawValue) : null;
        if (slug) {
          stopCamera();
          location.hash = `#/carte/${slug}`;
          return;
        }
        if (codes.length) status.textContent = "QR code non reconnu, réessaie.";
      } catch (e) { /* image pas encore prête */ }
      requestAnimationFrame(tick);
    };
    tick();
  }

  /* ---------- Routeur ---------- */

  function route() {
    stopCamera();
    closeSheet(false);
    setMenu(false);

    const hash = location.hash.replace(/^#\/?/, "");
    const [page, slug] = hash.split("/");
    let html;
    let current = "#/";
    let title = "Liesliv";

    if (page === "a-propos") {
      html = renderAbout(); current = "#/a-propos"; title = "À propos — Liesliv";
    } else if (page === "mes-cartes") {
      html = renderDeck(); current = "#/mes-cartes"; title = "Mes cartes — Liesliv";
    } else if (page === "carte" && findCard(slug)) {
      const card = findCard(slug);
      html = renderCard(card); current = null; title = `${flat(card.title)} — Liesliv`;
      markCardSeen();
    } else {
      html = renderHome();
    }

    document.title = title;
    view.innerHTML = html;
    /* relance l'animation d'entrée */
    view.style.animation = "none";
    void view.offsetWidth;
    view.style.animation = "";
    window.scrollTo(0, 0);

    menu.querySelectorAll("a").forEach((a) => {
      if (a.getAttribute("href") === current) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });

    /* Branchements propres à la vue */
    const plus = view.querySelector("[data-open-sheet]");
    if (plus) plus.addEventListener("click", () => openSheet(findCard(slug)));

    const sortBtn = view.querySelector("#sort-btn");
    if (sortBtn) {
      const sortMenu = view.querySelector("#sort-menu");
      const setOpen = (open) => {
        sortMenu.hidden = !open;
        sortBtn.setAttribute("aria-expanded", String(open));
      };
      sortBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        setOpen(sortMenu.hidden);
      });
      sortMenu.addEventListener("click", (e) => {
        e.stopPropagation();
        const opt = e.target.closest("[data-sort]");
        if (!opt || opt.disabled) return;
        applySort(opt.dataset.sort);
        setOpen(false);
      });
      document.addEventListener("click", () => setOpen(false));
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") setOpen(false);
      });
    }

    const scanBtn = view.querySelector("#scan-btn");
    if (scanBtn) {
      const scan = () => startScan(scanBtn, view.querySelector("#scan-status"));
      scanBtn.addEventListener("click", scan);
      scan();
    }
  }

  window.addEventListener("pagehide", stopCamera);

  window.addEventListener("hashchange", () => {
    route();
    view.focus({ preventScroll: true });
  });
  route();

  /* ---------- Écran d'attente (waiting screens 1 → 2 → 3), une fois par session ---------- */

  function runSplash() {
    let seen = false;
    try { seen = sessionStorage.getItem("liesliv:splash") === "1"; } catch (e) {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) { splash.hidden = true; return; }
    try { sessionStorage.setItem("liesliv:splash", "1"); } catch (e) {}

    view.style.visibility = "hidden";
    document.body.classList.add("is-intro");
    const finish = () => {
      splash.classList.add("is-done");
      document.body.classList.remove("is-intro");
      view.style.visibility = "";
      view.style.animation = "none";
      void view.offsetWidth;
      view.style.animation = "";
      setTimeout(() => { splash.hidden = true; }, 500);
    };
    const t1 = setTimeout(() => splash.classList.add("is-blur"), 1100);
    const t2 = setTimeout(() => splash.classList.add("is-white"), 1800);
    const t3 = setTimeout(finish, 2300);
    /* Un clic passe l'intro */
    splash.addEventListener("click", () => { [t1, t2, t3].forEach(clearTimeout); finish(); }, { once: true });
  }
  runSplash();
})();
