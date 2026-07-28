const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
const navLinks = nav.querySelectorAll(".header__link");
const header = document.getElementById("header");

menuBtn.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  menuBtn.classList.toggle("is-open", isOpen);
  menuBtn.setAttribute("aria-expanded", isOpen);
  menuBtn.setAttribute("aria-label", isOpen ? "메뉴 닫기" : "메뉴 열기");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    menuBtn.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "메뉴 열기");

    navLinks.forEach((l) => l.classList.remove("header__link--active"));
    link.classList.add("header__link--active");
  });
});

window.addEventListener("scroll", () => {
  header.style.background =
    window.scrollY > 20
      ? "rgba(245, 240, 234, 0.92)"
      : "rgba(245, 240, 234, 0.75)";
});

const sections = document.querySelectorAll("section[id]");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      navLinks.forEach((link) => {
        link.classList.toggle(
          "header__link--active",
          link.getAttribute("href") === `#${id}`
        );
      });
    });
  },
  { rootMargin: "-40% 0px -50% 0px" }
);

sections.forEach((section) => observer.observe(section));

const projectCards = document.querySelectorAll(".project-card");
const cardObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        cardObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

projectCards.forEach((card, index) => {
  card.style.transitionDelay = `${index * 0.12}s`;
  cardObserver.observe(card);
});
