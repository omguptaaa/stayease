/**
 * StayEase — Hotel Listings & Search Filter Controller
 * Handles Multi-parameter Filtering, Dynamic Sorting, URL Query Parsing,
 * and Hotel Listing Cards Rendering.
 */

let activeFilters = {
  destination: "",
  checkIn: "",
  checkOut: "",
  guests: 2,
  rooms: 1,
  maxPrice: 1500,
  starRatings: [],
  propertyTypes: [],
  amenities: [],
  sortBy: "recommended"
};

document.addEventListener("DOMContentLoaded", () => {
  parseQueryParams();
  initMiniSearchBar();
  initFilterControls();
  initSortControl();
  initMobileFilterDrawer();
  applyFiltersAndRender();
});

// ==========================================================================
// 1. Parse URL Query Parameters
// ==========================================================================
function parseQueryParams() {
  const urlParams = new URLSearchParams(window.location.search);
  const savedQuery = Storage.getSearchQuery();

  activeFilters.destination = urlParams.get("destination") || savedQuery.destination || "";
  activeFilters.checkIn = urlParams.get("checkin") || savedQuery.checkIn || "";
  activeFilters.checkOut = urlParams.get("checkout") || savedQuery.checkOut || "";
  activeFilters.guests = parseInt(urlParams.get("guests") || savedQuery.guests || "2", 10);
  activeFilters.rooms = parseInt(urlParams.get("rooms") || savedQuery.rooms || "1", 10);
}

// ==========================================================================
// 2. Mini Search Bar Initialization
// ==========================================================================
function initMiniSearchBar() {
  const destInput = document.getElementById("mini-destination");
  const checkInInput = document.getElementById("mini-checkin");
  const checkOutInput = document.getElementById("mini-checkout");
  const form = document.getElementById("mini-search-form");

  if (destInput) destInput.value = activeFilters.destination;
  if (checkInInput && activeFilters.checkIn) checkInInput.value = activeFilters.checkIn;
  if (checkOutInput && activeFilters.checkOut) checkOutInput.value = activeFilters.checkOut;

  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      activeFilters.destination = destInput ? destInput.value.trim() : "";
      activeFilters.checkIn = checkInInput ? checkInInput.value : "";
      activeFilters.checkOut = checkOutInput ? checkOutInput.value : "";

      // Update storage
      Storage.setSearchQuery({
        destination: activeFilters.destination,
        checkIn: activeFilters.checkIn,
        checkOut: activeFilters.checkOut,
        guests: activeFilters.guests,
        rooms: activeFilters.rooms
      });

      applyFiltersAndRender();
    });
  }
}

// ==========================================================================
// 3. Filter Controls (Price, Stars, Types, Amenities)
// ==========================================================================
function initFilterControls() {
  // Price Range Slider
  const priceSlider = document.getElementById("filter-price-slider");
  const priceMaxLabel = document.getElementById("filter-price-max-label");

  if (priceSlider && priceMaxLabel) {
    priceSlider.addEventListener("input", e => {
      activeFilters.maxPrice = parseInt(e.target.value, 10);
      priceMaxLabel.textContent = `$${activeFilters.maxPrice}`;
      applyFiltersAndRender();
    });
  }

  // Checkbox Filters Handler
  document.querySelectorAll(".js-filter-checkbox").forEach(cb => {
    cb.addEventListener("change", () => {
      const category = cb.getAttribute("data-category");
      const val = cb.value;

      if (category === "star") {
        const starVal = parseInt(val, 10);
        if (cb.checked) {
          activeFilters.starRatings.push(starVal);
        } else {
          activeFilters.starRatings = activeFilters.starRatings.filter(s => s !== starVal);
        }
      } else if (category === "type") {
        if (cb.checked) {
          activeFilters.propertyTypes.push(val);
        } else {
          activeFilters.propertyTypes = activeFilters.propertyTypes.filter(t => t !== val);
        }
      } else if (category === "amenity") {
        if (cb.checked) {
          activeFilters.amenities.push(val);
        } else {
          activeFilters.amenities = activeFilters.amenities.filter(a => a !== val);
        }
      }

      applyFiltersAndRender();
    });
  });

  // Clear Filters Button
  const clearBtn = document.getElementById("btn-clear-filters");
  if (clearBtn) {
    clearBtn.addEventListener("click", resetAllFilters);
  }
}

function resetAllFilters() {
  activeFilters.destination = "";
  activeFilters.maxPrice = 1500;
  activeFilters.starRatings = [];
  activeFilters.propertyTypes = [];
  activeFilters.amenities = [];
  activeFilters.sortBy = "recommended";

  // Reset mini search input
  const destInput = document.getElementById("mini-destination");
  if (destInput) destInput.value = "";

  // Reset slider
  const priceSlider = document.getElementById("filter-price-slider");
  const priceMaxLabel = document.getElementById("filter-price-max-label");
  if (priceSlider) priceSlider.value = 1500;
  if (priceMaxLabel) priceMaxLabel.textContent = "$1,500";

  // Reset checkboxes
  document.querySelectorAll(".js-filter-checkbox").forEach(cb => {
    cb.checked = false;
  });

  // Reset sort
  const sortSelect = document.getElementById("sort-select");
  if (sortSelect) sortSelect.value = "recommended";

  applyFiltersAndRender();
}

// ==========================================================================
// 4. Sort Control Handler
// ==========================================================================
function initSortControl() {
  const sortSelect = document.getElementById("sort-select");
  if (sortSelect) {
    sortSelect.addEventListener("change", e => {
      activeFilters.sortBy = e.target.value;
      applyFiltersAndRender();
    });
  }
}

// ==========================================================================
// 5. Mobile Filter Drawer
// ==========================================================================
function initMobileFilterDrawer() {
  const openBtn = document.getElementById("btn-open-mobile-filter");
  const drawer = document.getElementById("mobile-filter-drawer");
  const closeBtn = document.getElementById("btn-close-mobile-filter");

  if (openBtn && drawer) {
    openBtn.addEventListener("click", () => {
      drawer.classList.add("active");
    });
  }

  if (closeBtn && drawer) {
    closeBtn.addEventListener("click", () => {
      drawer.classList.remove("active");
    });
  }

  if (drawer) {
    drawer.addEventListener("click", e => {
      if (e.target === drawer) drawer.classList.remove("active");
    });
  }
}

// ==========================================================================
// 6. Filtering & Sorting Engine
// ==========================================================================
function applyFiltersAndRender() {
  let filtered = [...HOTELS_DATA];

  // 1. Destination Match
  if (activeFilters.destination) {
    const q = activeFilters.destination.toLowerCase().trim();
    filtered = filtered.filter(h =>
      h.city.toLowerCase().includes(q) ||
      h.country.toLowerCase().includes(q) ||
      h.name.toLowerCase().includes(q) ||
      (h.destinationKey && h.destinationKey.toLowerCase().includes(q))
    );
  }

  // 2. Max Price Filter
  filtered = filtered.filter(h => h.pricePerNight <= activeFilters.maxPrice);

  // 3. Star Ratings Filter
  if (activeFilters.starRatings.length > 0) {
    filtered = filtered.filter(h => activeFilters.starRatings.includes(h.starRating));
  }

  // 4. Property Types Filter
  if (activeFilters.propertyTypes.length > 0) {
    filtered = filtered.filter(h => activeFilters.propertyTypes.includes(h.propertyType));
  }

  // 5. Amenities Filter
  if (activeFilters.amenities.length > 0) {
    filtered = filtered.filter(h =>
      activeFilters.amenities.every(amenity =>
        h.amenities.some(a => a.toLowerCase().includes(amenity.toLowerCase()))
      )
    );
  }

  // 6. Sorting
  if (activeFilters.sortBy === "price-low") {
    filtered.sort((a, b) => a.pricePerNight - b.pricePerNight);
  } else if (activeFilters.sortBy === "price-high") {
    filtered.sort((a, b) => b.pricePerNight - a.pricePerNight);
  } else if (activeFilters.sortBy === "rating") {
    filtered.sort((a, b) => b.ratingScore - a.ratingScore);
  } else if (activeFilters.sortBy === "popularity") {
    filtered.sort((a, b) => b.reviewCount - a.reviewCount);
  }

  renderResults(filtered);
  renderActiveFilterPills();
}

// ==========================================================================
// 7. Render Hotel Listings Cards
// ==========================================================================
function renderResults(hotels) {
  const container = document.getElementById("listings-cards-container");
  const countTitle = document.getElementById("results-count-title");

  if (!container) return;

  const nights = UI.calculateNights(activeFilters.checkIn, activeFilters.checkOut);

  // Update Result Count Header
  if (countTitle) {
    const destLabel = activeFilters.destination ? `in "${activeFilters.destination}"` : "Worldwide";
    countTitle.textContent = `Showing ${hotels.length} luxury stays ${destLabel}`;
  }

  // Empty State Check
  if (hotels.length === 0) {
    container.innerHTML = `
      <div class="empty-state-box">
        <div class="empty-state-icon">🔍</div>
        <h3 class="empty-state-title">No Stays Match Your Search</h3>
        <p class="empty-state-desc">
          Try expanding your price range, clearing some filters, or searching for another global destination like Paris, Bali, or Kyoto.
        </p>
        <button type="button" class="btn btn-accent" id="btn-empty-reset">
          Reset All Filters
        </button>
      </div>
    `;

    const emptyResetBtn = document.getElementById("btn-empty-reset");
    if (emptyResetBtn) emptyResetBtn.addEventListener("click", resetAllFilters);
    return;
  }

  // Render Horizontal Hotel Cards
  container.innerHTML = hotels.map(hotel => {
    const isWishlisted = Storage.isInWishlist(hotel.id);
    const totalPrice = hotel.pricePerNight * nights;
    const badgesHtml = hotel.badges && hotel.badges.length > 0
      ? `<span class="badge badge-dark">${hotel.badges[0]}</span>`
      : "";

    const amenityPills = hotel.amenities.slice(0, 4).map(a => `
      <span class="amenity-pill">${a}</span>
    `).join("");

    const detailUrl = `hotel-details.html?id=${hotel.id}&checkin=${activeFilters.checkIn}&checkout=${activeFilters.checkOut}&guests=${activeFilters.guests}`;

    return `
      <article class="hotel-card-horizontal">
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
          <div>
            <div class="flex items-center justify-between" style="margin-bottom: 0.35rem;">
              <div class="hotel-location-tag">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
                ${hotel.city}, ${hotel.country} &bull; <span style="color: var(--color-accent);">${hotel.propertyType}</span>
              </div>

              <div class="rating-box">
                <span class="rating-score-badge">${hotel.ratingScore}</span>
                <div class="rating-summary">
                  <span class="rating-label">${hotel.ratingCategory}</span>
                  <span class="rating-reviews">${hotel.reviewCount} reviews</span>
                </div>
              </div>
            </div>

            <h3 class="hotel-title">
              <a href="${detailUrl}">${hotel.name}</a>
            </h3>

            <div style="margin-bottom: 0.65rem;">
              ${UI.renderStars(hotel.starRating)}
            </div>

            <p class="hotel-tagline">${hotel.tagline}</p>

            <div class="hotel-amenities-pills">
              ${amenityPills}
            </div>
          </div>

          <div class="hotel-card-footer">
            <div class="hotel-price-block">
              <span class="hotel-price-subtext">Base price</span>
              <div class="hotel-price-main">
                ${UI.formatPrice(hotel.pricePerNight)} <span>/ night</span>
              </div>
              <span style="font-size: 0.75rem; color: var(--color-success); font-weight: 600;">
                ${UI.formatPrice(totalPrice)} total for ${nights} ${nights === 1 ? "night" : "nights"}
              </span>
            </div>

            <div class="flex items-center gap-3">
              <a href="${detailUrl}" class="btn btn-primary">
                View Rooms &rarr;
              </a>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join("");

  // Attach wishlist button listeners
  UI.attachWishlistToggles(container);
}

// ==========================================================================
// 8. Render Active Filter Pills
// ==========================================================================
function renderActiveFilterPills() {
  const container = document.getElementById("active-filters-container");
  if (!container) return;

  const pills = [];

  if (activeFilters.destination) {
    pills.push(`
      <span class="filter-pill">
        Location: ${activeFilters.destination}
        <button type="button" onclick="removeFilter('destination')">&times;</button>
      </span>
    `);
  }

  if (activeFilters.maxPrice < 1500) {
    pills.push(`
      <span class="filter-pill">
        Under $${activeFilters.maxPrice}
        <button type="button" onclick="removeFilter('maxPrice')">&times;</button>
      </span>
    `);
  }

  activeFilters.starRatings.forEach(s => {
    pills.push(`
      <span class="filter-pill">
        ${s} Stars
        <button type="button" onclick="removeFilter('star', ${s})">&times;</button>
      </span>
    `);
  });

  activeFilters.propertyTypes.forEach(t => {
    pills.push(`
      <span class="filter-pill">
        ${t}
        <button type="button" onclick="removeFilter('type', '${t}')">&times;</button>
      </span>
    `);
  });

  activeFilters.amenities.forEach(a => {
    pills.push(`
      <span class="filter-pill">
        ${a}
        <button type="button" onclick="removeFilter('amenity', '${a}')">&times;</button>
      </span>
    `);
  });

  container.innerHTML = pills.join("");
}

// Global filter remover accessible by inline onclick
window.removeFilter = function(key, val = null) {
  if (key === "destination") {
    activeFilters.destination = "";
    const destInput = document.getElementById("mini-destination");
    if (destInput) destInput.value = "";
  } else if (key === "maxPrice") {
    activeFilters.maxPrice = 1500;
    const priceSlider = document.getElementById("filter-price-slider");
    const priceMaxLabel = document.getElementById("filter-price-max-label");
    if (priceSlider) priceSlider.value = 1500;
    if (priceMaxLabel) priceMaxLabel.textContent = "$1,500";
  } else if (key === "star") {
    activeFilters.starRatings = activeFilters.starRatings.filter(s => s !== val);
    const cb = document.querySelector(`.js-filter-checkbox[data-category="star"][value="${val}"]`);
    if (cb) cb.checked = false;
  } else if (key === "type") {
    activeFilters.propertyTypes = activeFilters.propertyTypes.filter(t => t !== val);
    const cb = document.querySelector(`.js-filter-checkbox[data-category="type"][value="${val}"]`);
    if (cb) cb.checked = false;
  } else if (key === "amenity") {
    activeFilters.amenities = activeFilters.amenities.filter(a => a !== val);
    const cb = document.querySelector(`.js-filter-checkbox[data-category="amenity"][value="${val}"]`);
    if (cb) cb.checked = false;
  }

  applyFiltersAndRender();
};
