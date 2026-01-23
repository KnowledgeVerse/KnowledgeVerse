/**
 * Knowledge Verse - Main JavaScript
 * Handles navigation, smooth scrolling, page animations, and general functionality
 */

class KnowledgeVerse {
  constructor() {
    this.currentSection = "home";
    this.isScrolling = false;
    this.init();
  }

  init() {
    this.setupNavigation();
    this.setupSmoothScrolling();
    this.setupScrollAnimations();
    this.setupIntersectionObserver();
    this.setupParticleSystem();
    this.setupThemeToggle();
    this.setupFormHandlers();
    this.setupFilterSystem();
    this.setupTypingEffects();
    this.setupLoadingScreen();
    this.setupLogoSlideshow();
    this.setupShareButtons();

    // Initialize Lucide icons
    lucide.createIcons();
  }

  /* ===== NAVIGATION ===== */
  setupNavigation() {
    const navToggle = document.getElementById("nav-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    // Mobile menu toggle
    navToggle?.addEventListener("click", () => {
      navMenu.classList.toggle("active");
      navToggle.classList.toggle("active");
    });

    // Close mobile menu on link click
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        navToggle.classList.remove("active");
      });
    });

    // Navbar background on scroll
    window.addEventListener("scroll", () => {
      const navbar = document.getElementById("navbar");
      if (window.scrollY > 100) {
        navbar.style.background = "rgba(10, 10, 10, 0.95)";
      } else {
        navbar.style.background = "rgba(10, 10, 10, 0.9)";
      }
    });
  }

  /* ===== SMOOTH SCROLLING ===== */
  setupSmoothScrolling() {
    // Quick access cards
    document.querySelectorAll(".quick-card").forEach((card) => {
      card.addEventListener("click", () => {
        const section = card.dataset.section;
        this.scrollToSection(section);
      });
    });

    // Navigation links
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const targetId = link.getAttribute("href").substring(1);
        this.scrollToSection(targetId);
      });
    });
  }

  scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (!section) return;

    const offsetTop = section.offsetTop - 80; // Account for navbar
    this.isScrolling = true;

    window.scrollTo({
      top: offsetTop,
      behavior: "smooth",
    });

    // Update active nav link
    this.updateActiveNavLink(sectionId);

    setTimeout(() => {
      this.isScrolling = false;
    }, 1000);
  }

  updateActiveNavLink(sectionId) {
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${sectionId}`) {
        link.classList.add("active");
      }
    });
  }

  /* ===== SCROLL ANIMATIONS ===== */
  setupScrollAnimations() {
    // Parallax effect for hero section
    window.addEventListener("scroll", () => {
      const scrolled = window.pageYOffset;
      const hero = document.querySelector(".hero");

      if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
      }
    });

    // Fade in elements on scroll
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-on-scroll", "animated");
        }
      });
    }, observerOptions);

    // Observe elements for animation
    document
      .querySelectorAll(".card, .project-card, .resource-card, .timeline-item")
      .forEach((el) => {
        observer.observe(el);
      });
  }

  /* ===== INTERSECTION OBSERVER ===== */
  setupIntersectionObserver() {
    const sections = document.querySelectorAll(".section");
    const navLinks = document.querySelectorAll(".nav-link");

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !this.isScrolling) {
            const sectionId = entry.target.id;
            this.currentSection = sectionId;
            this.updateActiveNavLink(sectionId);

            // Trigger section-specific animations
            this.triggerSectionAnimation(sectionId);
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: "-100px 0px -100px 0px",
      },
    );

    sections.forEach((section) => {
      sectionObserver.observe(section);
    });
  }

  triggerSectionAnimation(sectionId) {
    const section = document.getElementById(sectionId);
    if (!section) return;

    // Add section-specific animations
    switch (sectionId) {
      case "projects":
        this.animateProjectCards();
        break;
      case "education":
        this.animateEducationCards();
        break;
      case "github":
        this.animateGitHubStats();
        break;
      case "departments":
        this.animateDepartmentCards();
        break;
    }
  }

  animateProjectCards() {
    const cards = document.querySelectorAll(".project-card");
    cards.forEach((card, index) => {
      setTimeout(() => {
        card.style.animation = `staggerIn 0.6s ease-out forwards`;
      }, index * 100);
    });
  }

  animateEducationCards() {
    const cards = document.querySelectorAll(".resource-card");
    cards.forEach((card, index) => {
      setTimeout(() => {
        card.style.animation = `slideInUp 0.6s ease-out forwards`;
      }, index * 150);
    });
  }

  animateGitHubStats() {
    const stats = document.querySelectorAll(".stat-number");
    stats.forEach((stat) => {
      const target = parseInt(stat.textContent);
      this.animateCounter(stat, 0, target, 2000);
    });
  }

  animateDepartmentCards() {
    const cards = document.querySelectorAll(".department-card");
    cards.forEach((card, index) => {
      setTimeout(() => {
        card.style.animation = `fadeInScale 0.8s ease-out forwards`;
      }, index * 200);
    });
  }

  animateCounter(element, start, end, duration) {
    const increment = end / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        current = end;
        clearInterval(timer);
      }
      element.textContent = Math.floor(current);
    }, 16);
  }

  /* ===== PARTICLE SYSTEM ===== */
  setupParticleSystem() {
    const hero = document.querySelector(".hero");
    if (!hero) return;

    // Create floating particles
    for (let i = 0; i < 20; i++) {
      const particle = document.createElement("div");
      particle.className = "particle";
      particle.style.left = Math.random() * 100 + "%";
      particle.style.top = Math.random() * 100 + "%";
      particle.style.animationDelay = Math.random() * 3 + "s";
      particle.style.animationDuration = 3 + Math.random() * 2 + "s";
      hero.appendChild(particle);
    }
  }

  /* ===== THEME TOGGLE ===== */
  setupThemeToggle() {
    // Auto-detect system preference
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");
    const toggleBtn = document.getElementById("theme-toggle");

    // Set initial state based on system or saved preference
    const savedTheme = localStorage.getItem("kv-theme");
    if (savedTheme === "light") {
      this.setLightTheme();
    } else {
      this.setDarkTheme();
    }

    // Toggle button click
    toggleBtn?.addEventListener("click", () => {
      const isDark =
        document.documentElement.getAttribute("data-theme") === "dark";
      if (isDark) {
        this.setLightTheme();
      } else {
        this.setDarkTheme();
      }
    });

    // Listen for theme changes
    prefersDark.addEventListener("change", (e) => {
      if (!localStorage.getItem("kv-theme")) {
        if (e.matches) {
          this.setDarkTheme();
        } else {
          this.setLightTheme();
        }
      }
    });
  }

  setDarkTheme() {
    document.documentElement.setAttribute("data-theme", "dark");
    localStorage.setItem("kv-theme", "dark");

    // Update variables
    document.documentElement.style.setProperty("--bg-primary", "#0a0a0a");
    document.documentElement.style.setProperty("--bg-secondary", "#1a1a2e");
    document.documentElement.style.setProperty("--text-primary", "#ffffff");
    // Add more dark theme variables as needed
  }

  setLightTheme() {
    document.documentElement.setAttribute("data-theme", "light");
    localStorage.setItem("kv-theme", "light");

    // Update variables for light mode
    document.documentElement.style.setProperty("--bg-primary", "#ffffff");
    document.documentElement.style.setProperty("--bg-secondary", "#f5f5f7");
    document.documentElement.style.setProperty("--bg-tertiary", "#e1e1e6");
    document.documentElement.style.setProperty(
      "--bg-card",
      "rgba(255, 255, 255, 0.8)",
    );
    document.documentElement.style.setProperty("--text-primary", "#000000");
    document.documentElement.style.setProperty("--text-secondary", "#4a4a4a");
    document.documentElement.style.setProperty(
      "--glass-bg",
      "rgba(0, 0, 0, 0.05)",
    );
    document.documentElement.style.setProperty(
      "--glass-border",
      "rgba(0, 0, 0, 0.1)",
    );
    // Add more light theme variables as needed
  }

  /* ===== FORM HANDLERS ===== */
  setupFormHandlers() {
    // Contact form
    const contactForm = document.getElementById("contact-form");
    contactForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      this.handleContactForm(e.target);
    });

    // Waitlist form
    const waitlistForm = document.getElementById("join-waitlist");
    waitlistForm?.addEventListener("click", () => {
      this.handleWaitlistSignup();
    });

    // Search functionality
    const searchInput = document.querySelector(".search-box input");
    searchInput?.addEventListener("input", (e) => {
      this.handleSearch(e.target.value);
    });
  }

  async handleContactForm(form) {
    const submitBtn = form.querySelector(".submit-btn");
    const originalText = submitBtn.innerHTML;

    // Show loading state
    submitBtn.innerHTML = '<span>Sending...</span><div class="spinner"></div>';
    submitBtn.disabled = true;

    // Simulate API call
    await this.delay(2000);

    // Show success state
    submitBtn.innerHTML =
      '<span>Message Sent!</span><i data-lucide="check"></i>';
    submitBtn.classList.add("success");

    // Reset form
    form.reset();

    // Re-enable button after delay
    setTimeout(() => {
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
      submitBtn.classList.remove("success");
      lucide.createIcons();
    }, 3000);
  }

  async handleWaitlistSignup() {
    const email = document.getElementById("waitlist-email").value;
    const button = document.getElementById("join-waitlist");
    const originalText = button.textContent;

    if (!email || !this.isValidEmail(email)) {
      this.showNotification("Please enter a valid email address", "error");
      return;
    }

    // Show loading state
    button.textContent = "Joining...";
    button.disabled = true;

    // Simulate API call
    await this.delay(1500);

    // Show success
    button.textContent = "Joined!";
    button.classList.add("success");
    this.showNotification("Successfully joined the waitlist!", "success");

    // Reset
    document.getElementById("waitlist-email").value = "";
    setTimeout(() => {
      button.textContent = originalText;
      button.disabled = false;
      button.classList.remove("success");
    }, 3000);
  }

  handleSearch(query) {
    const cards = document.querySelectorAll(".resource-card");
    const searchTerm = query.toLowerCase();

    cards.forEach((card) => {
      const title = card.querySelector("h3").textContent.toLowerCase();
      const description = card.querySelector("p").textContent.toLowerCase();

      if (title.includes(searchTerm) || description.includes(searchTerm)) {
        card.style.display = "block";
        card.style.animation = "fadeInScale 0.3s ease-out";
      } else {
        card.style.display = "none";
      }
    });
  }

  /* ===== FILTER SYSTEM ===== */
  setupFilterSystem() {
    // Subject filter
    const subjectFilter = document.getElementById("subject-filter");
    subjectFilter?.addEventListener("change", (e) => {
      this.filterResources("subject", e.target.value);
    });

    // Level filter
    const levelFilter = document.getElementById("level-filter");
    levelFilter?.addEventListener("change", (e) => {
      this.filterResources("level", e.target.value);
    });

    // Project filters
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter;
        this.filterProjects(filter);

        // Update active button
        document
          .querySelectorAll(".filter-btn")
          .forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });
  }

  filterResources(type, value) {
    const cards = document.querySelectorAll(".resource-card");

    cards.forEach((card) => {
      const cardValue = card.dataset[type];
      const shouldShow = value === "all" || cardValue === value;

      if (shouldShow) {
        card.style.display = "block";
        card.style.animation = "fadeInScale 0.3s ease-out";
      } else {
        card.style.display = "none";
      }
    });
  }

  filterProjects(filter) {
    const cards = document.querySelectorAll(".project-card");

    cards.forEach((card) => {
      const category = card.dataset.category;
      const shouldShow = filter === "all" || category === filter;

      if (shouldShow) {
        card.style.display = "block";
        card.style.animation = "staggerIn 0.5s ease-out";
      } else {
        card.style.display = "none";
      }
    });
  }

  /* ===== TYPING EFFECTS ===== */
  setupTypingEffects() {
    const typingElements = document.querySelectorAll(".typing-effect");

    typingElements.forEach((element) => {
      const text = element.textContent;
      element.textContent = "";
      this.typeWriter(element, text, 0);
    });
  }

  typeWriter(element, text, index) {
    if (index < text.length) {
      element.textContent += text.charAt(index);
      setTimeout(() => this.typeWriter(element, text, index + 1), 50);
    }
  }

  /* ===== LOADING SCREEN ===== */
  setupLoadingScreen() {
    window.addEventListener("load", () => {
      setTimeout(() => {
        const loadingScreen = document.getElementById("loading-screen");
        loadingScreen.classList.add("hidden");
      }, 2000);
    });
  }

  /* ===== LOGO SLIDESHOW ===== */
  setupLogoSlideshow() {
    const slides = document.querySelectorAll(".slide-logo");
    if (slides.length === 0) return;

    let currentSlide = 0;

    setInterval(() => {
      // Remove active class from current
      slides[currentSlide].classList.remove("active");

      // Move to next
      currentSlide = (currentSlide + 1) % slides.length;

      // Add active class to next
      slides[currentSlide].classList.add("active");
    }, 3000); // Change every 3 seconds
  }

  /* ===== SHARE FUNCTIONALITY ===== */
  setupShareButtons() {
    document.querySelectorAll(".share-btn").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        const card = btn.closest(".project-card");
        const title = card.querySelector("h3").textContent;
        const text = card.querySelector("p").textContent;
        const url =
          card.querySelector(".live-demo")?.href || window.location.href;

        if (navigator.share) {
          try {
            await navigator.share({
              title: title,
              text: text,
              url: url,
            });
          } catch (err) {
            console.log("Error sharing:", err);
          }
        } else {
          // Fallback: Copy to clipboard
          try {
            await navigator.clipboard.writeText(`${title} - ${text}\n${url}`);
            this.showNotification("Link copied to clipboard!", "success");
          } catch (err) {
            this.showNotification("Failed to copy link", "error");
          }
        }
      });
    });
  }

  /* ===== UTILITY METHODS ===== */
  isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  showNotification(message, type = "info") {
    const notification = document.createElement("div");
    notification.className = `notification ${type}`;
    notification.innerHTML = `
            <i data-lucide="${type === "success" ? "check-circle" : "alert-circle"}"></i>
            <span>${message}</span>
        `;

    document.body.appendChild(notification);
    lucide.createIcons();

    setTimeout(() => {
      notification.style.animation = "slideInRight 0.3s ease-out reverse";
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }

  delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}

// Initialize Knowledge Verse
document.addEventListener("DOMContentLoaded", () => {
  window.knowledgeVerse = new KnowledgeVerse();
});

// Additional utility functions
window.addEventListener("load", () => {
  // Add loaded class to body for animations
  document.body.classList.add("loaded");

  // Remove page loader if exists
  const loader = document.querySelector(".page-loader");
  if (loader) {
    loader.style.opacity = "0";
    setTimeout(() => loader.remove(), 300);
  }
});
