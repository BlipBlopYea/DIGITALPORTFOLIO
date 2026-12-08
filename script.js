const navigationLinks = Array.from(
  document.querySelectorAll('.site-nav a[href^="#"]')
);
const navigationSections = navigationLinks
  .map((link) => document.getElementById(link.hash.slice(1)))
  .filter(Boolean);

const scrollProgress = document.querySelector(".scroll-progress");

if (scrollProgress) {
  let progressFrame = 0;

  const updateScrollProgress = () => {
    if (progressFrame) return;

    progressFrame = window.requestAnimationFrame(() => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        scrollableHeight > 0
          ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight))
          : 0;

      scrollProgress.style.transform = `scaleX(${progress})`;
      progressFrame = 0;
    });
  };

  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  window.addEventListener("resize", updateScrollProgress);
  updateScrollProgress();
}

function setCurrentSection(sectionId) {
  navigationLinks.forEach((link) => {
    if (link.hash === `#${sectionId}`) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

if (navigationSections.length) {
  const initialSectionId = window.location.hash.slice(1);
  setCurrentSection(
    navigationSections.some((section) => section.id === initialSectionId)
      ? initialSectionId
      : navigationSections[0].id
  );

  navigationLinks.forEach((link) => {
    link.addEventListener("click", () => {
      setCurrentSection(link.hash.slice(1));
    });
  });

  window.addEventListener("hashchange", () => {
    const sectionId = window.location.hash.slice(1);
    if (navigationSections.some((section) => section.id === sectionId)) {
      setCurrentSection(sectionId);
    }
  });

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setCurrentSection(entry.target.id);
        });
      },
      { rootMargin: "-18% 0px -72% 0px" }
    );

    navigationSections.forEach((section) => sectionObserver.observe(section));
  }
}

const motionPreference = window.matchMedia
  ? window.matchMedia("(prefers-reduced-motion: reduce)")
  : null;

if (!motionPreference || !motionPreference.matches) {
  document.documentElement.classList.add("motion-ready");

  if ("IntersectionObserver" in window) {
    const revealTargets = document.querySelectorAll(
      ".portfolio-overview, .content-section > .section-heading, .exhibit-plate, .reflection-panel, .analysis-lens, .comparison-section, .reference-list"
    );

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );

    revealTargets.forEach((target) => {
      target.classList.add("reveal-pending");
      revealObserver.observe(target);
    });
  }
}
