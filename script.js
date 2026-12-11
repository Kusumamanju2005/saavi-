// =========================================
// SAAVI YOGA — PREMIUM WEBSITE INTERACTIONS
// =========================================

const header = document.getElementById("header");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const scrollProgress = document.getElementById("scrollProgress");
const toTop = document.getElementById("toTop");

// MOBILE NAVIGATION

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");

  menuToggle.classList.toggle("active", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// SCROLL EFFECTS

function handleScroll() {
  const scrollTop = window.scrollY;

  const pageHeight = document.documentElement.scrollHeight - window.innerHeight;

  header.classList.toggle("scrolled", scrollTop > 50);
  toTop.classList.toggle("show", scrollTop > 600);

  const progress = pageHeight > 0 ? (scrollTop / pageHeight) * 100 : 0;

  scrollProgress.style.width = `${progress}%`;
}

window.addEventListener("scroll", handleScroll, {
  passive: true,
});

handleScroll();

// REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => {
    element.classList.add("visible");
  });
}

// GALLERY FILTERS

const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    const selectedFilter = button.dataset.filter;

    galleryItems.forEach((item) => {
      const category = item.dataset.category;

      const shouldShow =
        selectedFilter === "all" || category === selectedFilter;

      item.classList.toggle("hidden", !shouldShow);
    });
  });
});

// IMAGE LIGHTBOX (with previous / next)

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

let currentIndex = 0;

function visibleGalleryItems() {
  return [...galleryItems].filter((item) => !item.classList.contains("hidden"));
}

function showLightboxImage(index) {
  const items = visibleGalleryItems();

  if (!items.length) return;

  currentIndex = (index + items.length) % items.length;

  const item = items[currentIndex];

  lightboxImage.src = item.dataset.full;
  lightboxImage.alt = item.querySelector("img").alt;
}

function openLightbox(index) {
  showLightboxImage(index);

  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";
  lightboxClose.focus();
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");

  lightboxImage.src = "";
  document.body.style.overflow = "";
}

galleryItems.forEach((item) => {
  item.addEventListener("click", () => {
    if (item.classList.contains("hidden")) return;

    openLightbox(visibleGalleryItems().indexOf(item));
  });
});

lightboxPrev.addEventListener("click", () => showLightboxImage(currentIndex - 1));
lightboxNext.addEventListener("click", () => showLightboxImage(currentIndex + 1));
lightboxClose.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (!lightbox.classList.contains("open")) return;

  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") showLightboxImage(currentIndex - 1);
  if (event.key === "ArrowRight") showLightboxImage(currentIndex + 1);
});

// BACK TO TOP

toTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// ACTIVE NAVIGATION LINK

const navAnchors = document.querySelectorAll(".nav-links a[href^='#']");

const pageSections = document.querySelectorAll("main section[id]");

if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navAnchors.forEach((anchor) => {
            anchor.classList.toggle(
              "active",
              anchor.getAttribute("href") === `#${entry.target.id}`,
            );
          });
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );

  pageSections.forEach((section) => {
    navObserver.observe(section);
  });
}

// CONTACT FORM

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("cfName").value.trim();
  const email = document.getElementById("cfEmail").value.trim();
  const message = document.getElementById("cfMessage").value.trim();

  // IMPORTANT:
  // Replace this with Saavi's real email address.
  const receiverEmail = "ninganna2192005@gmail.com";

  const subject = encodeURIComponent(`Website enquiry from ${name}`);

  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
  );

  window.location.href = `mailto:${receiverEmail}?subject=${subject}&body=${body}`;
});

// PRELOADER + PAGE ENTRANCE

const preloader = document.getElementById("preloader");

function finishLoading() {
  preloader.classList.add("done");
  document.body.classList.add("loaded");
}

window.addEventListener("load", () => setTimeout(finishLoading, 1100));
setTimeout(finishLoading, 4000); // safety net if the page loads slowly

// CURSOR GLOW (desktop only)

const cursorGlow = document.getElementById("cursorGlow");

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  let glowX = 0;
  let glowY = 0;
  let ticking = false;

  window.addEventListener("mousemove", (event) => {
    glowX = event.clientX;
    glowY = event.clientY;

    if (!ticking) {
      requestAnimationFrame(() => {
        cursorGlow.style.transform = `translate(${glowX - 250}px, ${glowY - 250}px)`;
        cursorGlow.classList.add("active");
        ticking = false;
      });

      ticking = true;
    }
  });
}

console.log("SAAVI YOGA website loaded successfully.");
