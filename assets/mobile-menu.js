document.addEventListener("DOMContentLoaded", () => {
  const themeHeading = Array.from(document.querySelectorAll("h3")).find((heading) =>
    heading.textContent.includes("Fruitfulness and Multiplication")
  );
  const watchHeading = Array.from(document.querySelectorAll("p")).find((paragraph) =>
    paragraph.textContent.trim() === "Watch and listen"
  );

  if (themeHeading && watchHeading) {
    const themeSection = themeHeading.closest("section");
    const watchSection = watchHeading.closest("section");
    if (themeSection && watchSection && themeSection !== watchSection) {
      watchSection.before(themeSection);
    }
  }

  const firstSection = document.querySelector("body > div > section:first-of-type");
  if (!firstSection) return;

  const header = firstSection.querySelector("header");
  const nav = header?.querySelector("nav");
  if (!header || !nav) return;

  const button = document.createElement("button");
  button.className = "mobile-menu-button";
  button.type = "button";
  button.setAttribute("aria-label", "Open navigation menu");
  button.setAttribute("aria-expanded", "false");
  button.innerHTML = "<span></span><span></span><span></span>";

  const closeMenu = () => {
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-label", "Open navigation menu");
    nav.classList.remove("mobile-nav-open");
  };

  button.addEventListener("click", () => {
    const isOpen = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isOpen));
    button.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    nav.classList.toggle("mobile-nav-open", !isOpen);
  });

  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) closeMenu();
  });

  header.appendChild(button);
});
