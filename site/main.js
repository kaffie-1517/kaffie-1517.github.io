// Small progressive enhancements. The site reads fine with this file blocked.
(() => {
  const root = document.documentElement;
  root.classList.add("js");

  // Theme: OS preference by default, the visitor's choice once they pick one.
  const toggle = document.querySelector("[data-theme-toggle]");
  const setTheme = (t) => {
    root.dataset.theme = t;
    toggle?.setAttribute("aria-pressed", String(t === "dark"));
  };
  setTheme(root.dataset.theme || "light");
  toggle?.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    setTheme(next);
    try { localStorage.setItem("theme", next); } catch {}
  });

  // Hairline under the header once the page scrolls.
  const head = document.querySelector(".site-head");
  const onScroll = () => head?.classList.toggle("scrolled", window.scrollY > 4);
  onScroll();
  addEventListener("scroll", onScroll, { passive: true });

  // Local time in Bangalore.
  const clock = document.querySelector("[data-clock]");
  if (clock) {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" });
    const tick = () => { clock.textContent = fmt.format(new Date()) + " IST"; };
    tick();
    setInterval(tick, 30_000);
  }

  // Copy email, with a message screen readers announce.
  const copyBtn = document.querySelector("[data-copy]");
  const copyStatus = document.querySelector("[data-copy-status]");
  copyBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copyBtn.dataset.copy);
      copyStatus.textContent = "Copied to clipboard";
    } catch {
      copyStatus.textContent = "Couldn't copy. Select the address instead.";
    }
    setTimeout(() => { copyStatus.textContent = ""; }, 2500);
  });

  // Gentle fade-in as sections scroll into view.
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }, { rootMargin: "0px 0px -40px 0px" });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("in"));
  }

  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();
})();
