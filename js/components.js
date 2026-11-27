/**
 * StayEase — Global Components & Helpers
 * Handles Toast Notifications, Currency Formatting, Dynamic Navbar,
 * Wishlist Toggles, and Lightbox Gallery.
 */

// ==========================================================================
// 1. Toast Notification System
// ==========================================================================
const Toast = {
  container: null,

  init() {
    if (!this.container) {
      let el = document.getElementById("toast-container");
      if (!el) {
        el = document.createElement("div");
        el.id = "toast-container";
        el.className = "toast-container";
        document.body.appendChild(el);
      }
      this.container = el;
    }
  },

  show(title, message, type = "success", duration = 3500) {
    this.init();

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;

    let icon = "✓";
    if (type === "danger") icon = "✕";
    if (type === "info") icon = "ℹ";
    if (type === "warning") icon = "⚠";

    toast.innerHTML = `
      <div class="toast-icon">${icon}</div>
      <div class="toast-content">
        <div class="toast-title">${title}</div>
        <div class="toast-message">${message}</div>
      </div>
      <button class="toast-close" aria-label="Close notification">&times;</button>
    `;

    const closeBtn = toast.querySelector(".toast-close");
    closeBtn.addEventListener("click", () => this.dismiss(toast));

    this.container.appendChild(toast);

    if (duration > 0) {
      setTimeout(() => {
        this.dismiss(toast);
      }, duration);
    }
  },

  dismiss(toast) {
    toast.classList.add("hiding");
    setTimeout(() => {
      if (toast.parentElement) {
        toast.parentElement.removeChild(toast);
      }
    }, 250);
  }
};

// ==========================================================================
// 2. Global Utilities & Formatting
// ==========================================================================
const UI = {
  // Format currency
  formatPrice(amount) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  },

  // Format date readable (e.g., Dec 14, 2026)
  formatDate(dateStr) {
    if (!dateStr) return "";
    const [y, m, d] = dateStr.split("-");
    const date = new Date(y, m - 1, d);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  },

  // Calculate nights between two date strings (YYYY-MM-DD)
  calculateNights(checkIn, checkOut) {
    if (!checkIn || !checkOut) return 1;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = end - start;
    const nights = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return nights > 0 ? nights : 1;
  },

  // Generate SVG stars
  renderStars(starCount) {
    let starsHtml = "";
    for (let i = 0; i < 5; i++) {
      if (i < starCount) {
        starsHtml += `
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
          </svg>`;
      } else {
        starsHtml += `
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#CBD5E1">
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
          </svg>`;
      }
    }
    return `<div class="stars-row">${starsHtml}</div>`;
  },

  // Heart wishlist SVG
  getHeartSvg(isFilled = false) {
    return isFilled
      ? `<svg width="20" height="20" viewBox="0 0 24 24" fill="#EF4444" stroke="#EF4444" stroke-width="2"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`
      : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
  },

  // Refresh Navbar auth state & Wishlist count
  updateNavbarState() {
    const user = Storage.getCurrentUser();
    const navActions = document.getElementById("nav-auth-container");
    const wishlistCountEl = document.getElementById("wishlist-count");

    // Update wishlist badge count
    if (wishlistCountEl) {
      const wishlist = Storage.getWishlist();
      wishlistCountEl.textContent = wishlist.length;
      wishlistCountEl.style.display = wishlist.length > 0 ? "flex" : "none";
    }

    if (!navActions) return;

    if (user) {
      const initials = user.name
        .split(" ")
        .map(n => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);

      navActions.innerHTML = `
        <a href="dashboard.html" class="user-menu-trigger" title="Go to Dashboard">
          <div class="user-avatar-mini">${initials}</div>
          <span class="user-name-label">${user.name.split(" ")[0]}</span>
        </a>
      `;
    } else {
      navActions.innerHTML = `
        <button type="button" class="btn btn-outline btn-sm" id="btn-open-login">Sign In</button>
        <button type="button" class="btn btn-primary btn-sm" id="btn-open-signup">Sign Up</button>
      `;

      const loginBtn = document.getElementById("btn-open-login");
      const signupBtn = document.getElementById("btn-open-signup");
      if (loginBtn) loginBtn.addEventListener("click", () => AuthModal.open("login"));
      if (signupBtn) signupBtn.addEventListener("click", () => AuthModal.open("signup"));
    }
  },

  // Attach active wishlist toggling
  attachWishlistToggles(container = document) {
    const buttons = container.querySelectorAll(".js-wishlist-toggle");
    buttons.forEach(btn => {
      btn.addEventListener("click", e => {
        e.preventDefault();
        e.stopPropagation();
        const hotelId = btn.getAttribute("data-hotel-id");
        const added = Storage.toggleWishlist(hotelId);
        btn.classList.toggle("active", added);
        btn.innerHTML = UI.getHeartSvg(added);

        const hotel = HOTELS_DATA.find(h => h.id === hotelId);
        const name = hotel ? hotel.name : "Hotel";

        if (added) {
          Toast.show("Saved to Wishlist", `Added ${name} to your favorites.`);
        } else {
          Toast.show("Removed", `Removed ${name} from your favorites.`, "info");
        }

        UI.updateNavbarState();

        // If on dashboard, re-render wishlist tab
        if (typeof renderWishlistTab === "function") {
          renderWishlistTab();
        }
      });
    });
  }
};

// ==========================================================================
// 3. Lightbox Gallery Controller
// ==========================================================================
const Lightbox = {
  currentImages: [],
  currentIndex: 0,
  modalEl: null,

  init() {
    if (!this.modalEl) {
      const el = document.createElement("div");
      el.id = "lightbox-modal";
      el.className = "lightbox-modal";
      el.innerHTML = `
        <button class="lightbox-close" aria-label="Close Lightbox">&times;</button>
        <button class="lightbox-nav-btn lightbox-nav-prev" aria-label="Previous image">&#10094;</button>
        <div class="lightbox-img-wrapper">
          <img id="lightbox-img" src="" alt="StayEase Gallery Photo">
        </div>
        <button class="lightbox-nav-btn lightbox-nav-next" aria-label="Next image">&#10095;</button>
      `;
      document.body.appendChild(el);
      this.modalEl = el;

      el.querySelector(".lightbox-close").addEventListener("click", () => this.close());
      el.querySelector(".lightbox-nav-prev").addEventListener("click", () => this.prev());
      el.querySelector(".lightbox-nav-next").addEventListener("click", () => this.next());

      // Keyboard navigation
      document.addEventListener("keydown", e => {
        if (!this.modalEl.classList.contains("active")) return;
        if (e.key === "Escape") this.close();
        if (e.key === "ArrowLeft") this.prev();
        if (e.key === "ArrowRight") this.next();
      });

      // Background click dismiss
      this.modalEl.addEventListener("click", e => {
        if (e.target === this.modalEl) this.close();
      });
    }
  },

  open(images, startIndex = 0) {
    this.init();
    this.currentImages = images;
    this.currentIndex = startIndex;
    this.updateImage();
    this.modalEl.classList.add("active");
    document.body.style.overflow = "hidden";
  },

  close() {
    if (this.modalEl) {
      this.modalEl.classList.remove("active");
      document.body.style.overflow = "";
    }
  },

  updateImage() {
    const img = document.getElementById("lightbox-img");
    if (img && this.currentImages[this.currentIndex]) {
      img.src = this.currentImages[this.currentIndex];
    }
  },

  next() {
    if (this.currentImages.length <= 1) return;
    this.currentIndex = (this.currentIndex + 1) % this.currentImages.length;
    this.updateImage();
  },

  prev() {
    if (this.currentImages.length <= 1) return;
    this.currentIndex = (this.currentIndex - 1 + this.currentImages.length) % this.currentImages.length;
    this.updateImage();
  }
};

// Auto-initialize navbar and header effects on DOM load
document.addEventListener("DOMContentLoaded", () => {
  UI.updateNavbarState();

  // Scroll effect on header
  const header = document.querySelector(".site-header");
  if (header) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 20) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    });
  }

  // Mobile drawer toggle
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener("click", () => {
      navLinks.classList.toggle("mobile-open");
    });
  }

  // Newsletter subscription
  const newsletterForm = document.getElementById("newsletter-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", e => {
      e.preventDefault();
      const input = newsletterForm.querySelector("input[type='email']");
      if (input && input.value) {
        Toast.show("Subscribed!", "Welcome to StayEase Private Collections.", "success");
        input.value = "";
      }
    });
  }
});
