const body = document.body;
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const themeToggle = document.querySelector(".theme-toggle");
const searchInput = document.querySelector("#destinationSearch");
const searchCount = document.querySelector("#searchCount");
const destinationCards = [...document.querySelectorAll(".destination-card")];
const backToTop = document.querySelector(".back-to-top");
const form = document.querySelector("#reservationForm");
const formSuccess = document.querySelector("#formSuccess");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = lightbox.querySelector("img");
const lightboxClose = document.querySelector(".lightbox-close");
const galleryItems = document.querySelectorAll(".gallery-item img");
const heroSlides = [...document.querySelectorAll(".hero-slide")];
const testimonials = [...document.querySelectorAll(".testimonial")];
const prevTestimonial = document.querySelector(".carousel-btn.prev");
const nextTestimonial = document.querySelector(".carousel-btn.next");
const revealElements = document.querySelectorAll(".section-reveal");

let heroIndex = 0;
let testimonialIndex = 0;

const savedTheme = localStorage.getItem("travelworld-theme");
if (savedTheme === "dark") {
  body.classList.add("dark");
}

navToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark");
  localStorage.setItem("travelworld-theme", body.classList.contains("dark") ? "dark" : "light");
});

function filterDestinations() {
  const term = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  destinationCards.forEach((card) => {
    const text = `${card.dataset.name} ${card.dataset.description}`.toLowerCase();
    const isVisible = text.includes(term);
    card.classList.toggle("hidden", !isVisible);
    if (isVisible) visibleCount += 1;
  });

  searchCount.textContent = term
    ? `${visibleCount} destino${visibleCount === 1 ? "" : "s"} encontrado${visibleCount === 1 ? "" : "s"}`
    : "Mostrando todos los destinos disponibles";
}

searchInput.addEventListener("input", filterDestinations);
filterDestinations();

function showHeroSlide(index) {
  heroSlides.forEach((slide, slideIndex) => {
    slide.classList.toggle("active", slideIndex === index);
  });
}

setInterval(() => {
  heroIndex = (heroIndex + 1) % heroSlides.length;
  showHeroSlide(heroIndex);
}, 4800);

function showTestimonial(index) {
  testimonials.forEach((testimonial, testimonialPosition) => {
    testimonial.classList.toggle("active", testimonialPosition === index);
  });
}

function nextReview() {
  testimonialIndex = (testimonialIndex + 1) % testimonials.length;
  showTestimonial(testimonialIndex);
}

function previousReview() {
  testimonialIndex = (testimonialIndex - 1 + testimonials.length) % testimonials.length;
  showTestimonial(testimonialIndex);
}

nextTestimonial.addEventListener("click", nextReview);
prevTestimonial.addEventListener("click", previousReview);
setInterval(nextReview, 6500);

galleryItems.forEach((image) => {
  image.addEventListener("click", () => {
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  });
});

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox.classList.contains("open")) {
    closeLightbox();
  }
});

function setError(input, message) {
  const formGroup = input.closest(".form-group");
  formGroup.classList.add("error");
  formGroup.querySelector("small").textContent = message;
}

function setSuccess(input) {
  const formGroup = input.closest(".form-group");
  formGroup.classList.remove("error");
  formGroup.querySelector("small").textContent = "";
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isFutureDate(dateValue) {
  const selectedDate = new Date(`${dateValue}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return selectedDate >= today;
}

function validateForm() {
  const name = form.name;
  const email = form.email;
  const phone = form.phone;
  const destination = form.destination;
  const date = form.date;
  const people = form.people;
  const message = form.message;
  let isValid = true;

  if (name.value.trim().length < 3) {
    setError(name, "Escribe un nombre de al menos 3 caracteres.");
    isValid = false;
  } else {
    setSuccess(name);
  }

  if (!isValidEmail(email.value.trim())) {
    setError(email, "Ingresa un correo electrónico válido.");
    isValid = false;
  } else {
    setSuccess(email);
  }

  if (!/^[0-9+\-\s]{8,18}$/.test(phone.value.trim())) {
    setError(phone, "Ingresa un teléfono válido.");
    isValid = false;
  } else {
    setSuccess(phone);
  }

  if (!destination.value) {
    setError(destination, "Selecciona un destino.");
    isValid = false;
  } else {
    setSuccess(destination);
  }

  if (!date.value || !isFutureDate(date.value)) {
    setError(date, "Selecciona una fecha actual o futura.");
    isValid = false;
  } else {
    setSuccess(date);
  }

  if (!people.value || Number(people.value) < 1 || Number(people.value) > 20) {
    setError(people, "Indica entre 1 y 20 personas.");
    isValid = false;
  } else {
    setSuccess(people);
  }

  if (message.value.trim().length < 10) {
    setError(message, "Escribe un mensaje de al menos 10 caracteres.");
    isValid = false;
  } else {
    setSuccess(message);
  }

  return isValid;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formSuccess.textContent = "";

  if (!validateForm()) return;

  formSuccess.textContent = "Reservación enviada correctamente. Nuestro equipo te contactará pronto.";
  form.reset();
});

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 520);
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((element) => revealObserver.observe(element));

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const id = entry.target.getAttribute("id");
      const link = document.querySelector(`.nav-menu a[href="#${id}"]`);
      if (entry.isIntersecting && link) {
        document.querySelectorAll(".nav-menu a").forEach((navLink) => navLink.classList.remove("active"));
        link.classList.add("active");
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);

document.querySelectorAll("section[id]").forEach((section) => sectionObserver.observe(section));
