async function injectPartial(targetId, partialPath) {
  const target = document.getElementById(targetId);
  if (!target) return;

  try {
    const response = await fetch(partialPath);
    if (!response.ok) throw new Error(`Failed to load ${partialPath}`);
    target.innerHTML = await response.text();
  } catch (error) {
    console.error(error);
    target.innerHTML = "";
  }
}

function getPageKey() {
  const path = window.location.pathname;
  const file = path.split("/").pop() || "index.html";
  return file.replace(".html", "") || "index";
}

function setActiveNavLink() {
  const page = getPageKey();
  document.querySelectorAll("[data-nav-link]").forEach((link) => {
    const isActive = link.getAttribute("data-nav-link") === page;
    if (isActive) {
      link.classList.add("text-navy", "font-semibold");
      link.classList.remove("text-slate-700");
      link.setAttribute("aria-current", "page");
    }
  });
}

function setupMobileMenu() {
  const toggle = document.getElementById("mobile-nav-toggle");
  const panel = document.getElementById("mobile-nav-panel");
  if (!toggle || !panel) return;

  toggle.addEventListener("click", () => {
    panel.classList.toggle("hidden");
    const expanded = !panel.classList.contains("hidden");
    toggle.setAttribute("aria-expanded", String(expanded));
  });
}

function setupFormSuccessMessage() {
  const form = document.getElementById("contact-form");
  const message = document.getElementById("form-success");
  if (!form || !message) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.reset();
    message.classList.remove("hidden");
  });
}

function setupRevealAnimations() {
  const revealEls = document.querySelectorAll("[data-reveal]");
  if (!revealEls.length) return;

  revealEls.forEach((el) => {
    el.classList.add("opacity-0", "translate-y-4", "transition", "duration-700");
  });

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.remove("opacity-0", "translate-y-4");
        entry.target.classList.add("opacity-100", "translate-y-0");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );

  revealEls.forEach((el) => observer.observe(el));
}

function setFooterYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

document.addEventListener("DOMContentLoaded", async () => {
  await Promise.all([
    injectPartial("site-header", "/partials/header.html"),
    injectPartial("site-footer", "/partials/footer.html"),
    injectPartial("site-cta-band", "/partials/cta-band.html"),
  ]);

  setActiveNavLink();
  setupMobileMenu();
  setupFormSuccessMessage();
  setupRevealAnimations();
  setFooterYear();
});
