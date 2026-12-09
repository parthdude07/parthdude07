const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
const emailLink = document.getElementById("emailLink");
const copyEmail = document.getElementById("copyEmail");
const toast = document.getElementById("toast");

const sections = [...document.querySelectorAll("main section[id]")];
const navAnchors = [...document.querySelectorAll(".nav-links a")];

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});
navAnchors.forEach((anchor) => {
  anchor.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

navLinks.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navLinks.classList.contains("open")) {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.focus();
  }
});

window.addEventListener(
  "scroll",
  () => {
    const scrollPosition = window.scrollY + 120;

    let currentId = sections[0]?.id;

    sections.forEach((section) => {
      if (section.offsetTop <= scrollPosition) {
        currentId = section.id;
      }
    });

    navAnchors.forEach((anchor) => {
      const isCurrent = anchor.getAttribute("href") === `#${currentId}`;
      anchor.classList.toggle("active", isCurrent);
      if (isCurrent) {
        anchor.setAttribute("aria-current", "location");
      } else {
        anchor.removeAttribute("aria-current");
      }
    });
  },
  { passive: true }
);

copyEmail.addEventListener("click", async () => {
  const email = emailLink.textContent.trim();

  try {
    await navigator.clipboard.writeText(email);
    toast.textContent = "Email copied";
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 1600);
  } catch {
    toast.textContent = email;
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 2200);
  }
});

