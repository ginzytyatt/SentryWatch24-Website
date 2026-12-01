
// MOBILE NAVIGATION

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navCTA = document.querySelector(".nav-cta");

function closeMenu() {
  menuToggle.classList.remove("active");
  navLinks.classList.remove("active");
  navCTA.classList.remove("active");

  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.classList.toggle("active");

  navLinks.classList.toggle("active", isOpen);
  navCTA.classList.toggle("active", isOpen);

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation menu" : "Open navigation menu"
  );
});

// CLOSE MENU WHEN A NAVIGATION LINK IS CLICKED

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", closeMenu);
});

// CLOSE MENU WHEN ESCAPE IS PRESSED

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

// CURRENT YEAR

document.getElementById("yr").textContent =
  new Date().getFullYear();
