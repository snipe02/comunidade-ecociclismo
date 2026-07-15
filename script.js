(function () {
  "use strict";

  // ---------- MENU MOBILE MANUAL ----------
  const toggleBtn = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener("click", function (e) {
      e.preventDefault();
      navMenu.classList.toggle("show");
      const expanded = navMenu.classList.contains("show");
      toggleBtn.setAttribute("aria-expanded", expanded);
    });

    navMenu.querySelectorAll("a.nav-link").forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.innerWidth < 992) {
          navMenu.classList.remove("show");
          toggleBtn.setAttribute("aria-expanded", "false");
        }
      });
    });

    document.addEventListener("click", function (e) {
      if (window.innerWidth < 992) {
        const isClickInside = navMenu.contains(e.target) || toggleBtn.contains(e.target);
        if (!isClickInside) {
          navMenu.classList.remove("show");
          toggleBtn.setAttribute("aria-expanded", "false");
        }
      }
    });
  }

  // ---------- MODAL DA IMAGEM (LOGO) ----------
  const logoImg = document.getElementById("logoImg");
  const imageModal = new bootstrap.Modal(document.getElementById("imageModal"), {
    backdrop: true,
    keyboard: true,
  });

  if (logoImg) {
    logoImg.addEventListener("click", function (e) {
      e.preventDefault();
      imageModal.show();
    });
  }

  // ---------- COUNTDOWN ----------
  const now = Date.now();
  const targetDate = now + 331 * 24 * 60 * 60 * 1000 + 22 * 60 * 60 * 1000 + 21 * 60 * 1000 + 6 * 1000;

  function updateCountdown() {
    const now = Date.now();
    let diff = targetDate - now;
    if (diff < 0) diff = 0;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById("cdDays").textContent = String(days).padStart(2, "0");
    document.getElementById("cdHours").textContent = String(hours).padStart(2, "0");
    document.getElementById("cdMinutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("cdSeconds").textContent = String(seconds).padStart(2, "0");
    document.getElementById("cdTotalDays").textContent = days;
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // ---------- CONTADOR DE EVENTOS (animação) ----------
  const counterElement = document.getElementById("eventCounter");
  const heroCountElement = document.getElementById("heroEventCount");
  const targetNumber = 14;
  let animated = false;

  function animateCounter() {
    if (animated) return;
    animated = true;

    const duration = 1800;
    const startTime = performance.now();

    function easeOutCubic(t) {
      return 1 - Math.pow(1 - t, 3);
    }

    function step(time) {
      const progress = Math.min((time - startTime) / duration, 1);
      const eased = easeOutCubic(progress);
      const current = Math.floor(eased * targetNumber);

      counterElement.innerHTML = current + '<span class="plus">+</span>';
      heroCountElement.textContent = current;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        counterElement.innerHTML = targetNumber + '<span class="plus">+</span>';
        heroCountElement.textContent = targetNumber;
      }
    }

    requestAnimationFrame(step);
  }

  // ---------- SCROLL REVEAL ----------
  const fadeElements = document.querySelectorAll(".fade-up");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");

          if (entry.target.closest("#participacoes") && !animated) {
            animateCounter();
          }
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  fadeElements.forEach((el) => observer.observe(el));

  // fallback
  setTimeout(() => {
    if (!animated) {
      counterElement.innerHTML = targetNumber + '<span class="plus">+</span>';
      heroCountElement.textContent = targetNumber;
    }
  }, 3500);

  // ---------- NAVBAR ACTIVE LINK ----------
  const navLinks = document.querySelectorAll(".navbar-custom .nav-link");
  const sections = ["origem", "evento", "participacoes", "participantes", "galeria"];

  function updateActiveLink() {
    const scrollY = window.scrollY + 120;

    let current = "";
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        const top = el.offsetTop;
        const height = el.offsetHeight;
        if (scrollY >= top && scrollY < top + height) {
          current = id;
        }
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      const href = link.getAttribute("href");
      if (href && href.includes(current)) {
        link.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", updateActiveLink);
  updateActiveLink();

  // ---------- SMOOTH SCROLL ----------
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId === "#") return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const offset = 80;
        const top = targetEl.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    });
  });

  // ---------- LIGHTBOX CORRIGIDO ----------
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");

  function openLightbox(src) {
    lightboxImg.src = src;
    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-lightbox]").forEach((img) => {
    img.addEventListener("click", function (e) {
      e.stopPropagation();
      openLightbox(this.src);
    });
  });

  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  lightboxImg.addEventListener("click", function (e) {
    e.stopPropagation();
    closeLightbox();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeLightbox();
    }
  });

  window.closeLightbox = closeLightbox;

  console.log("🚲 Ecociclismo do Pedal — comunidade ativa!");
})();