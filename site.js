(() => {
  document.querySelectorAll("[data-compare]").forEach((cmp) => {
    const range = cmp.querySelector(".cmp__range");
    const set = (v) => cmp.style.setProperty("--pos", `${v}%`);
    set(range.value);
    range.addEventListener("input", () => set(range.value));
  });

  document.querySelectorAll("[data-drawer]").forEach((dw) => {
    const track = dw.querySelector("[data-drawer-track]");
    const step = () => Math.max(240, track.clientWidth * 0.7);
    dw.querySelector("[data-drawer-prev]")?.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
    dw.querySelector("[data-drawer-next]")?.addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));
  });

  const nav = document.querySelector(".pn");
  if (nav) {
    const list = nav.querySelector("ol");
    const obs = new MutationObserver(() => {
      const active = nav.querySelector("a.is-active");
      if (active && window.innerWidth < 900) {
        const li = active.parentElement;
        list.scrollTo({ left: li.offsetLeft - 16, behavior: "smooth" });
      }
    });
    obs.observe(nav, { subtree: true, attributes: true, attributeFilter: ["class"] });
  }

  document.querySelectorAll("video[data-autoplay]").forEach((v) => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.controls = true;
      v.preload = "metadata";
      return;
    }
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => { v.controls = true; });
      else v.pause();
    }, { threshold: 0.25 }).observe(v);
  });
})();
