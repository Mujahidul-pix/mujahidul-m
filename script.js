/**
 * Assamese Medium Clone - Interactive UI Script
 * Handles mobile menu, dropdowns, scroll-to-top, and active nav states.
 */

(function () {
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const dropdownItems = document.querySelectorAll(".nav-item.has-dropdown");
  const scrollTopBtn = document.getElementById("scroll-to-top");

  // Mobile Menu Toggle
  if (mobileToggle && primaryNav) {
    mobileToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("mobile-open");
      mobileToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Dropdown Triggers (click for mobile & keyboard accessibility)
  dropdownItems.forEach((item) => {
    const trigger = item.querySelector(".dropdown-trigger");
    if (!trigger) return;

    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !item.classList.contains("open");

      // Close other open dropdowns
      dropdownItems.forEach((other) => {
        if (other !== item) {
          other.classList.remove("open");
          const otherTrigger = other.querySelector(".dropdown-trigger");
          if (otherTrigger) otherTrigger.setAttribute("aria-expanded", "false");
        }
      });

      item.classList.toggle("open", willOpen);
      trigger.setAttribute("aria-expanded", String(willOpen));
    });
  });

  // Close dropdowns on outside click or Escape
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".nav-item.has-dropdown")) {
      dropdownItems.forEach((item) => {
        item.classList.remove("open");
        const trigger = item.querySelector(".dropdown-trigger");
        if (trigger) trigger.setAttribute("aria-expanded", "false");
      });
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      dropdownItems.forEach((item) => {
        item.classList.remove("open");
        const trigger = item.querySelector(".dropdown-trigger");
        if (trigger) trigger.setAttribute("aria-expanded", "false");
      });
      if (primaryNav && primaryNav.classList.contains("mobile-open")) {
        primaryNav.classList.remove("mobile-open");
        if (mobileToggle) mobileToggle.setAttribute("aria-expanded", "false");
      }
    }
  });

  // Scroll-to-Top Button
  if (scrollTopBtn) {
    const toggleScrollBtn = () => {
      if (window.scrollY > 220) {
        scrollTopBtn.classList.add("visible");
      } else {
        scrollTopBtn.classList.remove("visible");
      }
    };

    window.addEventListener("scroll", toggleScrollBtn, { passive: true });
    toggleScrollBtn();

    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
