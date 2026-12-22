/* Trilogy Power Solutions — landing page interactions */
(function () {
  const header = document.querySelector(".site-header");
  const toggle = header.querySelector(".menu-toggle");
  const links = [...header.querySelectorAll(".nav-links a")];
  const sticky = document.querySelector(".sticky-cta");
  const hero = document.querySelector(".hero");

  /* mobile menu */
  const setMenu = (open) => {
    header.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  toggle.addEventListener("click", () => setMenu(!header.classList.contains("menu-open")));
  links.forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));

  /* header border + sticky mobile CTA (shown after hero, hidden over contact) */
  const contact = document.getElementById("contact");
  const onScroll = () => {
    header.classList.toggle("scrolled", scrollY > 10);
    const pastHero = hero.getBoundingClientRect().bottom < 0;
    const atContact = contact.getBoundingClientRect().top < innerHeight * 0.6;
    sticky.classList.toggle("show", pastHero && !atContact);
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* scroll-spy for nav */
  const targets = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  targets.forEach((t) => spy.observe(t));

  /* solution cards prefill the form */
  const interest = document.getElementById("f-interest");
  document.querySelectorAll("[data-interest]").forEach((card) =>
    card.addEventListener("click", () => { interest.value = card.dataset.interest; })
  );

  /* reveal + count-up */
  const countUp = (el) => {
    const end = parseFloat(el.dataset.count);
    const dec = (el.dataset.count.split(".")[1] || "").length;
    const t0 = performance.now(), dur = 1400;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur), v = end * (1 - Math.pow(1 - p, 3));
      el.textContent = dec ? v.toFixed(dec) : Math.round(v).toLocaleString("en-IN");
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      e.target.querySelectorAll("[data-count]").forEach(countUp);
      io.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  /* testimonial slider */
  const slides = [...document.querySelectorAll(".testi")];
  const dots = document.querySelector(".testi-dots");
  if (slides.length) {
    let i = 0, timer;
    dots.innerHTML = slides.map(() => "<i></i>").join("");
    const show = (n) => {
      i = (n + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle("active", k === i));
      [...dots.children].forEach((d, k) => d.classList.toggle("on", k === i));
    };
    const auto = () => { clearInterval(timer); timer = setInterval(() => show(i + 1), 7000); };
    document.querySelector(".testi-prev").onclick = () => { show(i - 1); auto(); };
    document.querySelector(".testi-next").onclick = () => { show(i + 1); auto(); };
    show(0);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) auto();
  }

  /* demo form */
  const form = document.querySelector(".quote-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.querySelector("#f-name"), phone = form.querySelector("#f-phone");
    const bad = [name, phone].find((f) => !f.value.trim());
    if (bad) { bad.focus(); bad.setAttribute("aria-invalid", "true"); return; }
    form.querySelector(".form-msg").classList.add("show");
    form.reset();
  });

  document.getElementById("yr").textContent = new Date().getFullYear();
})();
