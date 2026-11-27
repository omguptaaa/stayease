/**
 * StayEase — Homepage Controller
 * Manages Hero Search Bar, Guest Counter Popover, Date Pickers,
 * Featured Destinations, and Curated Hotels Showcase.
 */

document.addEventListener("DOMContentLoaded", () => {
  initHeroDates();
  initGuestPopover();
  initSearchForm();
  initTrendingChips();
  renderFeaturedDestinations();
  renderCuratedHotels();
});

// ==========================================================================
// 1. Hero Search Bar Date Pickers Setup
// ==========================================================================
function initHeroDates() {
  const checkInInput = document.getElementById("search-checkin");
  const checkOutInput = document.getElementById("search-checkout");

  if (!checkInInput || !checkOutInput) return;

  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const defaultCheckout = new Date(tomorrow);
  defaultCheckout.setDate(defaultCheckout.getDate() + 3);

  const formatDateVal = d => d.toISOString().split("T")[0];

  // Set minimum bounds
  checkInInput.min = formatDateVal(today);
  checkOutInput.min = formatDateVal(tomorrow);

  // Retrieve saved search state if exists, otherwise defaults
  const savedQuery = Storage.getSearchQuery();
  if (savedQuery.checkIn && new Date(savedQuery.checkIn) >= today) {
    checkInInput.value = savedQuery.checkIn;
  } else {
    checkInInput.value = formatDateVal(tomorrow);
  }

  if (savedQuery.checkOut && new Date(savedQuery.checkOut) > new Date(checkInInput.value)) {
    checkOutInput.value = savedQuery.checkOut;
  } else {
    checkOutInput.value = formatDateVal(defaultCheckout);
  }

  // When checkin changes, enforce checkout > checkin
  checkInInput.addEventListener("change", () => {
    const selectedIn = new Date(checkInInput.value);
    const minOut = new Date(selectedIn);
    minOut.setDate(minOut.getDate() + 1);
    checkOutInput.min = formatDateVal(minOut);

    if (new Date(checkOutInput.value) <= selectedIn) {
      checkOutInput.value = formatDateVal(minOut);
    }
  });
}

// ==========================================================================
// 2. Interactive Guest Counter Popover
// ==========================================================================
let guestState = {
  adults: 2,
  children: 0,
  rooms: 1
};

function initGuestPopover() {
  const trigger = document.getElementById("guest-popover-trigger");
  const popover = document.getElementById("guest-popover");
  const summaryText = document.getElementById("guest-summary-text");

  if (!trigger || !popover) return;

  // Sync with storage if present
  const saved = Storage.getSearchQuery();
  if (saved.guests) {
    guestState.adults = Math.max(1, saved.guests);
    guestState.rooms = saved.rooms || 1;
  }
  updateGuestSummary();

  // Toggle dropdown
  trigger.addEventListener("click", e => {
    e.stopPropagation();
    popover.classList.toggle("active");
  });

  // Close when clicked outside
  document.addEventListener("click", e => {
    if (!popover.contains(e.target) && !trigger.contains(e.target)) {
      popover.classList.remove("active");
    }
  });

  // Attach stepper buttons
  const steppers = [
    { key: "adults", min: 1, max: 8 },
    { key: "children", min: 0, max: 6 },
    { key: "rooms", min: 1, max: 5 }
  ];

  steppers.forEach(({ key, min, max }) => {
    const decBtn = document.getElementById(`btn-dec-${key}`);
    const incBtn = document.getElementById(`btn-inc-${key}`);
    const valEl = document.getElementById(`val-${key}`);

    if (valEl) valEl.textContent = guestState[key];

    if (decBtn) {
      decBtn.addEventListener("click", e => {
        e.stopPropagation();
        if (guestState[key] > min) {
          guestState[key]--;
          valEl.textContent = guestState[key];
          updateGuestSummary();
        }
      });
    }

    if (incBtn) {
      incBtn.addEventListener("click", e => {
        e.stopPropagation();
        if (guestState[key] < max) {
          guestState[key]++;
          valEl.textContent = guestState[key];
          updateGuestSummary();
        }
      });
    }
  });
}

function updateGuestSummary() {
  const summaryText = document.getElementById("guest-summary-text");
  if (!summaryText) return;

  const totalGuests = guestState.adults + guestState.children;
  const guestLabel = totalGuests === 1 ? "1 Guest" : `${totalGuests} Guests`;
  const roomLabel = guestState.rooms === 1 ? "1 Room" : `${guestState.rooms} Rooms`;

  summaryText.textContent = `${guestLabel}, ${roomLabel}`;
}

// ==========================================================================
// 3. Search Form Submit Handler
// ==========================================================================
function initSearchForm() {
  const form = document.getElementById("hero-search-form");
  if (!form) return;

  form.addEventListener("submit", e => {
    e.preventDefault();
    executeSearch();
  });
}

function executeSearch(customDest = null) {
  const destInput = document.getElementById("search-destination");
  const checkInInput = document.getElementById("search-checkin");
  const checkOutInput = document.getElementById("search-checkout");

  const destination = customDest !== null ? customDest : (destInput ? destInput.value.trim() : "");
  const checkIn = checkInInput ? checkInInput.value : "";
  const checkOut = checkOutInput ? checkOutInput.value : "";
  const totalGuests = guestState.adults + guestState.children;
  const rooms = guestState.rooms;

  // Save to localStorage
  Storage.setSearchQuery({
    destination,
    checkIn,
    checkOut,
    guests: totalGuests,
    rooms
  });

  // Build query string
  const params = new URLSearchParams();
  if (destination) params.set("destination", destination);
  if (checkIn) params.set("checkin", checkIn);
  if (checkOut) params.set("checkout", checkOut);
  params.set("guests", totalGuests);
  params.set("rooms", rooms);

  window.location.href = `hotels.html?${params.toString()}`;
}

// ==========================================================================
// 4. Quick Trending Destination Chips
// ==========================================================================
function initTrendingChips() {
  const chips = document.querySelectorAll(".js-trending-chip");
  chips.forEach(chip => {
    chip.addEventListener("click", () => {
      const dest = chip.getAttribute("data-dest");
      executeSearch(dest);
    });
  });
}

// ==========================================================================
// 5. Render Featured Destinations
// ==========================================================================
function renderFeaturedDestinations() {
  const container = document.getElementById("featured-destinations-grid");
  if (!container) return;

  container.innerHTML = FEATURED_DESTINATIONS.map(dest => `
    <div class="destination-card js-dest-card" data-key="${dest.key}">
      <img src="${dest.image}" alt="${dest.name}, ${dest.country}" loading="lazy">
      <div class="destination-overlay">
        <h4 class="destination-name">${dest.name}</h4>
        <div class="destination-count">${dest.propertiesCount}</div>
        <p class="destination-tagline">${dest.tagline}</p>
      </div>
    </div>
  `).join("");

  container.querySelectorAll(".js-dest-card").forEach(card => {
    card.addEventListener("click", () => {
      const key = card.getAttribute("data-key");
      executeSearch(key);
    });
  });
}

// ==========================================================================
// 6. Render Curated Luxury Hotels Showcase
// ==========================================================================
function renderCuratedHotels() {
  const container = document.getElementById("curated-hotels-grid");
  if (!container) return;

  const featured = HOTELS_DATA.filter(h => h.featured);

  container.innerHTML = featured.map(hotel => {
    const isWishlisted = Storage.isInWishlist(hotel.id);
    const badgesHtml = hotel.badges && hotel.badges.length > 0
      ? `<span class="badge badge-dark">${hotel.badges[0]}</span>`
      : "";

    const amenitiesHtml = hotel.amenities.slice(0, 3).map(a => `
      <span class="amenity-pill">${a}</span>
    `).join("");

    return `
      <div class="hotel-card">
        <div class="hotel-card-media">
          <img src="${hotel.images[0]}" alt="${hotel.name}" loading="lazy">
          <div class="hotel-card-badge">${badgesHtml}</div>
          <div class="hotel-card-wishlist">
            <button type="button" class="wishlist-btn js-wishlist-toggle ${isWishlisted ? "active" : ""}" 
                    data-hotel-id="${hotel.id}" 
                    aria-label="Save to Wishlist">
              ${UI.getHeartSvg(isWishlisted)}
            </button>
          </div>
        </div>

        <div class="hotel-card-body">
          <div class="hotel-location-tag">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
            ${hotel.city}, ${hotel.country}
          </div>

          <h3 class="hotel-title">
            <a href="hotel-details.html?id=${hotel.id}">${hotel.name}</a>
          </h3>

          <div style="margin-bottom: 0.6rem;">
            ${UI.renderStars(hotel.starRating)}
          </div>

          <p class="hotel-tagline">${hotel.tagline}</p>

          <div class="hotel-amenities-pills">
            ${amenitiesHtml}
          </div>

          <div class="hotel-card-footer">
            <div class="hotel-price-block">
              <span class="hotel-price-subtext">Starting from</span>
              <div class="hotel-price-main">
                ${UI.formatPrice(hotel.pricePerNight)} <span>/ night</span>
              </div>
            </div>

            <div class="flex items-center gap-3">
              <div class="rating-box">
                <span class="rating-score-badge">${hotel.ratingScore}</span>
              </div>
              <a href="hotel-details.html?id=${hotel.id}" class="btn btn-outline btn-sm">
                View Stays
              </a>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("");

  // Attach wishlist button handlers
  UI.attachWishlistToggles(container);
}
