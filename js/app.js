document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  // =====================================
  // HAMBURGER MENU
  // =====================================

  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  const navLinks = document.querySelectorAll(".nav a");

  function closeMenu() {
    if (!menuToggle || !nav) return;

    menuToggle.classList.remove("active");
    nav.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", function () {
      const isOpen = nav.classList.toggle("open");

      menuToggle.classList.toggle("active", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", function (event) {
      if (
        !nav.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 768) {
        closeMenu();
      }
    });
  }

  // =====================================
  // ACTIVE NAVIGATION
  // =====================================

  const sections = document.querySelectorAll(
    "main section[id]"
  );

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            navLinks.forEach(function (link) {
              link.classList.remove("active");

              if (
                link.getAttribute("href") ===
                "#" + entry.target.id
              ) {
                link.classList.add("active");
              }
            });
          }
        });
      },
      {
        rootMargin: "-30% 0px -60% 0px"
      }
    );

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

  // =====================================
  // PAYMENT PROOF SLIDER
  // =====================================

  const slides = document.querySelectorAll(".proof-slide");
  const dots = document.querySelectorAll(".proof-dots span");
  const previousButton = document.querySelector(".slider-arrow.prev");
  const nextButton = document.querySelector(".slider-arrow.next");

  let currentSlide = 0;
  let sliderTimer = null;

  function showSlide(index) {
    if (!slides.length) return;

    currentSlide =
      (index + slides.length) % slides.length;

    slides.forEach(function (slide, i) {
      slide.classList.toggle(
        "active",
        i === currentSlide
      );
    });

    dots.forEach(function (dot, i) {
      dot.classList.toggle(
        "selected",
        i === currentSlide
      );
    });
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  function previousSlide() {
    showSlide(currentSlide - 1);
  }

  function startSlider() {
    stopSlider();

    if (slides.length > 1) {
      sliderTimer = setInterval(nextSlide, 4000);
    }
  }

  function stopSlider() {
    if (sliderTimer) {
      clearInterval(sliderTimer);
      sliderTimer = null;
    }
  }

  if (previousButton) {
    previousButton.addEventListener("click", function () {
      previousSlide();
      startSlider();
    });
  }

  if (nextButton) {
    nextButton.addEventListener("click", function () {
      nextSlide();
      startSlider();
    });
  }

  dots.forEach(function (dot, index) {
    dot.addEventListener("click", function () {
      showSlide(index);
      startSlider();
    });

    dot.style.cursor = "pointer";
  });

  const proofViewer = document.querySelector(".proof-viewer");

  if (proofViewer) {
    proofViewer.addEventListener("mouseenter", stopSlider);
    proofViewer.addEventListener("mouseleave", startSlider);
  }

  showSlide(0);
  startSlider();

  // =====================================
  // HERO PARTICLES ANIMATION
  // =====================================

  const canvas = document.querySelector(".hero-particles");

  if (canvas) {
    const ctx = canvas.getContext("2d");

    if (ctx) {
      let particles = [];
      let animationFrame;

      function resizeCanvas() {
        const rect = canvas.getBoundingClientRect();

        canvas.width = rect.width * window.devicePixelRatio;
        canvas.height = rect.height * window.devicePixelRatio;

        ctx.setTransform(
          window.devicePixelRatio,
          0,
          0,
          window.devicePixelRatio,
          0,
          0
        );

        createParticles();
      }

      function createParticles() {
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;

        const particleCount = Math.min(
          65,
          Math.max(25, Math.floor(width / 15))
        );

        particles = [];

        for (let i = 0; i < particleCount; i++) {
          particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 1.8 + 0.5,
            speedX: (Math.random() - 0.5) * 0.4,
            speedY: (Math.random() - 0.5) * 0.4
          });
        }
      }

      function animateParticles() {
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;

        ctx.clearRect(0, 0, width, height);

        particles.forEach(function (particle, index) {
          particle.x += particle.speedX;
          particle.y += particle.speedY;

          if (particle.x < 0 || particle.x > width) {
            particle.speedX *= -1;
          }

          if (particle.y < 0 || particle.y > height) {
            particle.speedY *= -1;
          }

          ctx.beginPath();

          ctx.arc(
            particle.x,
            particle.y,
            particle.radius,
            0,
            Math.PI * 2
          );

          ctx.fillStyle = "rgba(0, 200, 248, 0.65)";
          ctx.fill();

          for (let j = index + 1; j < particles.length; j++) {
            const other = particles[j];

            const dx = particle.x - other.x;
            const dy = particle.y - other.y;

            const distance = Math.sqrt(
              dx * dx + dy * dy
            );

            if (distance < 110) {
              ctx.beginPath();
              ctx.moveTo(particle.x, particle.y);
              ctx.lineTo(other.x, other.y);

              ctx.strokeStyle =
                "rgba(22, 119, 255, " +
                (1 - distance / 110) * 0.22 +
                ")";

              ctx.lineWidth = 0.7;
              ctx.stroke();
            }
          }
        });

        animationFrame = requestAnimationFrame(
          animateParticles
        );
      }

      resizeCanvas();
      animateParticles();

      window.addEventListener("resize", resizeCanvas);

      document.addEventListener("visibilitychange", function () {
        if (document.hidden) {
          cancelAnimationFrame(animationFrame);
        } else {
          animateParticles();
        }
      });
    }
  }

  // =====================================
  // BACK TO TOP
  // =====================================

  const backTop = document.querySelector(".back-top");

  function handleScroll() {
    if (!backTop) return;

    backTop.classList.toggle(
      "visible",
      window.scrollY > 400
    );
  }

  window.addEventListener("scroll", handleScroll);
  handleScroll();

  // =====================================
  // CURRENT YEAR
  // =====================================

  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // =====================================
  // CONTACT FORM
  // =====================================

  const contactForm = document.getElementById("contactForm");
  const formHint = document.getElementById("formHint");

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!contactForm.reportValidity()) {
        return;
      }

      const formData = new FormData(contactForm);

      const name = formData.get("name");
      const email = formData.get("email");
      const service = formData.get("service");
      const message = formData.get("message");

      const subject = encodeURIComponent(
        "LINKIFY Website Enquiry: " + service
      );

      const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\nService: " + service +
        "\n\nMessage:\n" + message
      );

      const mailtoLink =
        "mailto:linkifyofficial13@gmail.com" +
        "?subject=" + subject +
        "&body=" + body;

      if (formHint) {
        formHint.textContent =
          "Opening your email application...";
      }

      window.location.href = mailtoLink;
    });
  }

});