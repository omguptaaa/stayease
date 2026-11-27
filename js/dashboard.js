/**
 * StayEase — User Dashboard Controller
 * Manages Trips History, Booking Cancellation, Wishlist Catalog,
 * Profile Settings, and Session Management.
 */

let activeTab = "bookings";
let pendingCancelBookingId = null;

document.addEventListener("DOMContentLoaded", () => {
  initDashboardTabs();
  renderUserProfileHeader();
  renderTabContent();
  initCancelModal();
  initProfileForm();
});

// ==========================================================================
// 1. Dashboard Tabs Navigation (Supports URL Hash e.g. #wishlist)
// ==========================================================================
function initDashboardTabs() {
  const hash = window.location.hash.replace("#", "");
  if (["bookings", "wishlist", "profile"].includes(hash)) {
    activeTab = hash;
  }

  const tabBtns = document.querySelectorAll(".js-dashboard-tab");
  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      activeTab = btn.getAttribute("data-tab");
      window.location.hash = activeTab;
      updateActiveTabUI();
      renderTabContent();
    });
  });

  window.addEventListener("hashchange", () => {
    const newHash = window.location.hash.replace("#", "");
    if (["bookings", "wishlist", "profile"].includes(newHash)) {
      activeTab = newHash;
      updateActiveTabUI();
      renderTabContent();
    }
  });

  updateActiveTabUI();
}

function updateActiveTabUI() {
  document.querySelectorAll(".js-dashboard-tab").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-tab") === activeTab);
  });
}

function renderTabContent() {
  const containerBookings = document.getElementById("tab-pane-bookings");
  const containerWishlist = document.getElementById("tab-pane-wishlist");
  const containerProfile = document.getElementById("tab-pane-profile");

  if (!containerBookings || !containerWishlist || !containerProfile) return;

  containerBookings.classList.toggle("hidden", activeTab !== "bookings");
  containerWishlist.classList.toggle("hidden", activeTab !== "wishlist");
  containerProfile.classList.toggle("hidden", activeTab !== "profile");

  if (activeTab === "bookings") renderBookingsTab();
  if (activeTab === "wishlist") renderWishlistTab();
  if (activeTab === "profile") renderProfileTab();
}

// ==========================================================================
// 2. Render User Profile Header & Stats
// ==========================================================================
function renderUserProfileHeader() {
  const headerContainer = document.getElementById("dashboard-user-header");
  if (!headerContainer) return;

  let user = Storage.getCurrentUser();
  const bookings = Storage.getBookings();
  const wishlist = Storage.getWishlist();

  // If no user is logged in, show an invitation box to log in or try demo
  if (!user) {
    headerContainer.innerHTML = `
      <div class="user-header-left">
        <div class="user-profile-avatar">?</div>
        <div>
          <h2 class="user-header-name">Welcome, Traveler</h2>
          <div class="user-header-meta">
            <span>Sign in to manage your luxury itineraries, earned points, and saved wishlists.</span>
          </div>
        </div>
      </div>
      <div>
        <button type="button" class="btn btn-accent" onclick="AuthModal.open('login')">
          Sign In or Demo Access &rarr;
        </button>
      </div>
    `;
    return;
  }

  const initials = user.name
    .split(" ")
    .map(n => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  headerContainer.innerHTML = `
    <div class="user-header-left">
      <div class="user-profile-avatar">${initials}</div>
      <div>
        <h2 class="user-header-name">${user.name}</h2>
        <div class="user-header-meta">
          <span class="badge badge-luxury">${user.tier || "Platinum Member"}</span>
          <span>📧 ${user.email}</span>
          <span>📅 Member since ${user.joined || "2025"}</span>
        </div>
      </div>
    </div>

    <div class="flex items-center gap-4">
      <div class="user-header-stats">
        <div class="stat-item">
          <span class="stat-value">${bookings.length}</span>
          <span class="stat-label">Reservations</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">${wishlist.length}</span>
          <span class="stat-label">Saved Stays</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">${user.rewardPoints || 1200}</span>
          <span class="stat-label">StayPoints</span>
        </div>
      </div>

      <button type="button" class="btn btn-outline-white btn-sm" id="btn-dashboard-logout">
        Sign Out
      </button>
    </div>
  `;

  const logoutBtn = document.getElementById("btn-dashboard-logout");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      Storage.logoutUser();
      Toast.show("Signed Out", "You have been logged out of StayEase.", "info");
      UI.updateNavbarState();
      renderUserProfileHeader();
      renderTabContent();
    });
  }
}

// ==========================================================================
// 3. Render "My Bookings" Tab
// ==========================================================================
function renderBookingsTab() {
  const container = document.getElementById("bookings-list-container");
  if (!container) return;

  const bookings = Storage.getBookings();

  if (bookings.length === 0) {
    container.innerHTML = `
      <div class="empty-state-box">
        <div class="empty-state-icon">✈️</div>
        <h3 class="empty-state-title">No Reservations Yet</h3>
        <p class="empty-state-desc">Your journey awaits. Explore our handpicked collection of 5-star sanctuaries.</p>
        <a href="hotels.html" class="btn btn-primary">Discover Stays</a>
      </div>
    `;
    return;
  }

  container.innerHTML = bookings.map(b => {
    const isCancelled = b.status === "Cancelled";
    const statusBadge = isCancelled
      ? `<span class="badge" style="background-color: var(--color-danger-bg); color: var(--color-danger);">Cancelled</span>`
      : `<span class="badge badge-success">Confirmed</span>`;

    return `
      <article class="booking-item-card">
        <div class="booking-item-media">
          <img src="${b.hotelImage}" alt="${b.hotelName}">
        </div>

        <div class="booking-item-content">
          <div>
            <div class="booking-item-header">
              <div>
                <span style="font-size: 0.8rem; font-weight: 700; color: var(--color-accent); letter-spacing: 0.05em;">
                  REFERENCE: ${b.id}
                </span>
                <h3 style="font-size: 1.3rem; font-weight: 700; color: var(--color-primary); margin-top: 0.2rem;">
                  <a href="hotel-details.html?id=${b.hotelId}">${b.hotelName}</a>
                </h3>
                <div style="font-size: 0.85rem; color: var(--color-text-muted);">
                  📍 ${b.hotelCity}, ${b.hotelCountry} &bull; <strong style="color: var(--color-primary);">${b.roomName}</strong>
                </div>
              </div>
              <div>${statusBadge}</div>
            </div>

            <div class="booking-item-dates">
              <div>
                <span class="search-field-label">Check-in</span>
                <strong>${UI.formatDate(b.checkIn)}</strong>
              </div>
              <span style="color: var(--color-border); font-size: 1.5rem;">&rarr;</span>
              <div>
                <span class="search-field-label">Check-out</span>
                <strong>${UI.formatDate(b.checkOut)}</strong>
              </div>
              <div style="margin-left: auto;">
                <span class="search-field-label">Party</span>
                <strong>${b.nights} ${b.nights === 1 ? "Night" : "Nights"}, ${b.guests} Guests</strong>
              </div>
            </div>
          </div>

          <div class="booking-item-footer">
            <div>
              <span class="hotel-price-subtext">Total Paid</span>
              <div class="hotel-price-main" style="font-size: 1.25rem;">
                ${UI.formatPrice(b.totalAmount)}
              </div>
            </div>

            <div class="flex items-center gap-2">
              <a href="confirmation.html?bookingId=${b.id}" class="btn btn-outline btn-sm">
                View Voucher
              </a>
              ${!isCancelled ? `
                <button type="button" class="btn btn-ghost btn-sm js-btn-cancel-booking" style="color: var(--color-danger);" data-booking-id="${b.id}" data-hotel-name="${b.hotelName}">
                  Cancel Stay
                </button>
              ` : ""}
            </div>
          </div>
        </div>
      </article>
    `;
  }).join("");

  // Attach cancel booking modal triggers
  container.querySelectorAll(".js-btn-cancel-booking").forEach(btn => {
    btn.addEventListener("click", () => {
      pendingCancelBookingId = btn.getAttribute("data-booking-id");
      const hotelName = btn.getAttribute("data-hotel-name");
      const modal = document.getElementById("cancel-modal-overlay");
      const hotelNameEl = document.getElementById("cancel-modal-hotel-name");

      if (hotelNameEl) hotelNameEl.textContent = hotelName;
      if (modal) modal.classList.add("active");
    });
  });
}

// ==========================================================================
// 4. Render "Saved Wishlist" Tab
// ==========================================================================
function renderWishlistTab() {
  const container = document.getElementById("wishlist-grid-container");
  if (!container) return;

  const wishlistIds = Storage.getWishlist();
  const wishlistedHotels = HOTELS_DATA.filter(h => wishlistIds.includes(h.id));

  if (wishlistedHotels.length === 0) {
    container.innerHTML = `
      <div class="empty-state-box" style="grid-column: 1 / -1;">
        <div class="empty-state-icon">🤍</div>
        <h3 class="empty-state-title">Your Wishlist is Empty</h3>
        <p class="empty-state-desc">Click the heart icon on any hotel card to save it for future trips.</p>
        <a href="hotels.html" class="btn btn-primary">Browse Curated Stays</a>
      </div>
    `;
    return;
  }

  container.innerHTML = wishlistedHotels.map(hotel => `
    <div class="hotel-card">
      <div class="hotel-card-media">
        <img src="${hotel.images[0]}" alt="${hotel.name}">
        <div class="hotel-card-wishlist">
          <button type="button" class="wishlist-btn js-wishlist-toggle active" 
                  data-hotel-id="${hotel.id}" 
                  aria-label="Remove from Wishlist">
            ${UI.getHeartSvg(true)}
          </button>
        </div>
      </div>

      <div class="hotel-card-body">
        <div class="hotel-location-tag">
          📍 ${hotel.city}, ${hotel.country}
        </div>
        <h4 class="hotel-title">
          <a href="hotel-details.html?id=${hotel.id}">${hotel.name}</a>
        </h4>
        <div style="margin-bottom: 0.5rem;">${UI.renderStars(hotel.starRating)}</div>
        <p class="hotel-tagline">${hotel.tagline}</p>

        <div class="hotel-card-footer">
          <div class="hotel-price-block">
            <span class="hotel-price-subtext">Starting from</span>
            <div class="hotel-price-main">${UI.formatPrice(hotel.pricePerNight)} <span>/ night</span></div>
          </div>
          <a href="hotel-details.html?id=${hotel.id}" class="btn btn-outline btn-sm">
            Book Now
          </a>
        </div>
      </div>
    </div>
  `).join("");

  UI.attachWishlistToggles(container);
}

// ==========================================================================
// 5. Render & Handle "Profile Settings" Tab
// ==========================================================================
function renderProfileTab() {
  const user = Storage.getCurrentUser();
  const nameInput = document.getElementById("profile-name");
  const emailInput = document.getElementById("profile-email");
  const phoneInput = document.getElementById("profile-phone");
  const tierInput = document.getElementById("profile-tier");

  if (!user) {
    if (nameInput) nameInput.value = "";
    if (emailInput) emailInput.value = "";
    if (phoneInput) phoneInput.value = "";
    return;
  }

  if (nameInput) nameInput.value = user.name || "";
  if (emailInput) emailInput.value = user.email || "";
  if (phoneInput) phoneInput.value = user.phone || "";
  if (tierInput) tierInput.value = user.tier || "Platinum Member";
}

function initProfileForm() {
  const form = document.getElementById("profile-settings-form");
  if (!form) return;

  form.addEventListener("submit", e => {
    e.preventDefault();
    const user = Storage.getCurrentUser();
    if (!user) {
      Toast.show("Please Sign In", "You must be signed in to update your profile.", "warning");
      AuthModal.open("login");
      return;
    }

    const updatedName = document.getElementById("profile-name").value.trim();
    const updatedPhone = document.getElementById("profile-phone").value.trim();

    if (!updatedName) {
      Toast.show("Name Required", "Please enter a valid display name.", "danger");
      return;
    }

    Storage.updateUserProfile({
      name: updatedName,
      phone: updatedPhone
    });

    renderUserProfileHeader();
    UI.updateNavbarState();
    Toast.show("Profile Updated", "Your preferences have been saved successfully.", "success");
  });
}

// ==========================================================================
// 6. Booking Cancellation Modal Setup
// ==========================================================================
function initCancelModal() {
  const modal = document.getElementById("cancel-modal-overlay");
  const closeBtn = document.getElementById("btn-close-cancel-modal");
  const keepBtn = document.getElementById("btn-keep-booking");
  const confirmBtn = document.getElementById("btn-confirm-cancel-booking");

  const closeModal = () => {
    if (modal) modal.classList.remove("active");
    pendingCancelBookingId = null;
  };

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (keepBtn) keepBtn.addEventListener("click", closeModal);

  if (modal) {
    modal.addEventListener("click", e => {
      if (e.target === modal) closeModal();
    });
  }

  if (confirmBtn) {
    confirmBtn.addEventListener("click", () => {
      if (pendingCancelBookingId) {
        Storage.cancelBooking(pendingCancelBookingId);
        Toast.show("Reservation Cancelled", "Your stay was cancelled and a full refund has been initiated.", "info");
        closeModal();
        renderBookingsTab();
        renderUserProfileHeader();
      }
    });
  }
}
