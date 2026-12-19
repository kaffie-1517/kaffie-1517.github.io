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

  // Open source: pull live star counts from the GitHub and GitLab APIs, with a short "fetching" line.
  const ossList = document.querySelector(".oss-list");
  const ghStatus = document.querySelector("[data-gh-status]");
  if (ossList && ghStatus && "fetch" in window) {
    const fmt = (n) => n >= 1000 ? (n / 1000).toFixed(1).replace(/\.0$/, "") + "k" : String(n);
    const links = [...ossList.querySelectorAll("h3 a")];
    let synced = 0;
    ossList.classList.add("loading");
    ghStatus.hidden = false;
    ghStatus.textContent = "Fetching from GitHub and GitLab…";
    const api = (a) => {
      const { hostname, pathname } = new URL(a.href);
      const path = pathname.slice(1);
      return hostname === "gitlab.com"
        ? "https://gitlab.com/api/v4/projects/" + encodeURIComponent(path)
        : "https://api.github.com/repos/" + path;
    };
    const calls = links.map((a) =>
      fetch(api(a))
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => {
          const stars = d?.stargazers_count ?? d?.star_count;
          if (typeof stars !== "number") return;
          const s = document.createElement("span");
          s.className = "stars";
          s.textContent = "★ " + fmt(stars);
          s.title = stars.toLocaleString() + " stars";
          a.after(s);
          synced++;
        })
        .catch(() => {})
    );
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    Promise.all([wait(900), Promise.race([Promise.all(calls), wait(3000)])]).then(() => {
      ossList.classList.remove("loading");
      if (synced) { ghStatus.textContent = "Live from GitHub and GitLab"; ghStatus.classList.add("done"); }
      else ghStatus.hidden = true;
    });
  }

  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();
})();
