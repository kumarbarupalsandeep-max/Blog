(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const progress = document.createElement("div");
  progress.className = "scroll-progress";
  progress.setAttribute("role", "progressbar");
  progress.setAttribute("aria-label", "पेज पर आपकी स्थिति");
  progress.setAttribute("aria-valuemin", "0");
  progress.setAttribute("aria-valuemax", "100");
  progress.setAttribute("aria-valuenow", "0");
  document.body.append(progress);

  const topButton = document.createElement("button");
  topButton.className = "back-to-top";
  topButton.type = "button";
  topButton.setAttribute("aria-label", "पेज के सबसे ऊपर जाएँ");
  topButton.title = "ऊपर जाएँ";
  topButton.innerHTML = '<span aria-hidden="true">↑</span>';
  document.body.append(topButton);
  topButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" }));

  let ticking = false;
  const updateScrollUI = () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const percent = maxScroll > 0 ? Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)) : 0;
    progress.style.transform = `scaleX(${percent / 100})`;
    progress.setAttribute("aria-valuenow", String(Math.round(percent)));
    topButton.classList.toggle("is-visible", window.scrollY > 420);
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollUI);
      ticking = true;
    }
  }, { passive: true });
  window.addEventListener("resize", updateScrollUI, { passive: true });
  updateScrollUI();

  if (!reducedMotion && "IntersectionObserver" in window) {
    const revealTargets = document.querySelectorAll("main > section, .topic-card, .basic-item, .story-card, .article-page article, .studio > *");
    revealTargets.forEach((element, index) => {
      element.classList.add("reveal-on-scroll");
      if (element.matches(".topic-card, .basic-item, .story-card")) {
        element.style.setProperty("--reveal-delay", `${(index % 4) * 65}ms`);
      }
    });
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    revealTargets.forEach(element => observer.observe(element));
  }
})();