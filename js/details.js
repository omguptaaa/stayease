/**
 * StayEase — Hotel Details & Room Booking Controller
 * Manages Hotel Hydration, Asymmetric Image Gallery Lightbox,
 * Interactive Room Selection, Sticky Price Breakdown, and Review Submissions.
 */

let currentHotel = null;
let selectedRoom = null;
let bookingDates = {
  checkIn: "",
  checkOut: "",
  guests: 2,
  rooms: 1,
  nights: 1
};

document.addEventListener("DOMContentLoaded", () => {
  loadHotelData();
  initDateConstraints();
  renderHotelHeader();
  renderGallery();
  renderHighlightsAndOverview();
  renderAmenitiesGrid();
  renderRoomsCatalog();
  renderCategoryScores();
  renderReviewsList();
  initStickyBookingCard();
  initReviewModal();
});

// ==========================================================================
// 1. Load Hotel Data from URL or Default
// ==========================================================================
function loadHotelData() {
  const params = new URLSearchParams(window.location.search);
  const hotelId = params.get("id");
  const savedQuery = Storage.getSearchQuery();

  currentHotel = HOTELS_DATA.find(h => h.id === hotelId) || HOTELS_DATA[0];

  // Load dates
  bookingDates.checkIn = params.get("checkin") || savedQuery.checkIn || "";
  bookingDates.checkOut = params.get("checkout") || savedQuery.checkOut || "";
  bookingDates.guests = parseInt(params.get("guests") || savedQuery.guests || "2", 10);
  bookingDates.rooms = parseInt(params.get("rooms") || savedQuery.rooms || "1", 10);

  // Set defaults if empty
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const defOut = new Date(tomorrow);
  defOut.setDate(defOut.getDate() + 3);

  if (!bookingDates.checkIn) bookingDates.checkIn = tomorrow.toISOString().split("T")[0];
  if (!bookingDates.checkOut) bookingDates.checkOut = defOut.toISOString().split("T")[0];

  bookingDates.nights = UI.calculateNights(bookingDates.checkIn, bookingDates.checkOut);

  // Default selected room
  selectedRoom = currentHotel.rooms && currentHotel.rooms.length > 0 ? currentHotel.rooms[0] : null;
}

function initDateConstraints() {
  const inInput = document.getElementById("booking-card-checkin");
  const outInput = document.getElementById("booking-card-checkout");

  if (!inInput || !outInput) return;

  inInput.value = bookingDates.checkIn;
  outInput.value = bookingDates.checkOut;

  const today = new Date().toISOString().split("T")[0];
  inInput.min = today;

  inInput.addEventListener("change", () => {
    bookingDates.checkIn = inInput.value;
    const minOut = new Date(bookingDates.checkIn);
    minOut.setDate(minOut.getDate() + 1);
    const minOutStr = minOut.toISOString().split("T")[0];
    outInput.min = minOutStr;

    if (bookingDates.checkOut <= bookingDates.checkIn) {
      bookingDates.checkOut = minOutStr;
      outInput.value = minOutStr;
    }

    bookingDates.nights = UI.calculateNights(bookingDates.checkIn, bookingDates.checkOut);
    updateStickyCalculation();
  });

  outInput.addEventListener("change", () => {
    bookingDates.checkOut = outInput.value;
    bookingDates.nights = UI.calculateNights(bookingDates.checkIn, bookingDates.checkOut);
    updateStickyCalculation();
  });
}

// ==========================================================================
// 2. Render Header Meta Information
// ==========================================================================
function renderHotelHeader() {
  document.title = `${currentHotel.name} — StayEase`;

  const titleEl = document.getElementById("hotel-title");
  const addressEl = document.getElementById("hotel-address");
  const starsEl = document.getElementById("hotel-stars");
  const ratingBadgeEl = document.getElementById("hotel-rating-badge");
  const wishlistBtnEl = document.getElementById("hotel-header-wishlist-btn");

  if (titleEl) titleEl.textContent = currentHotel.name;
  if (addressEl) {
    addressEl.innerHTML = `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
      </svg>
      ${currentHotel.address}
    `;
  }
  if (starsEl) starsEl.innerHTML = UI.renderStars(currentHotel.starRating);

  if (ratingBadgeEl) {
    ratingBadgeEl.innerHTML = `
      <div class="rating-box">
        <span class="rating-score-badge">${currentHotel.ratingScore}</span>
        <div class="rating-summary">
          <span class="rating-label">${currentHotel.ratingCategory}</span>
          <span class="rating-reviews">${currentHotel.reviewCount} verified reviews</span>
        </div>
      </div>
    `;
  }

  if (wishlistBtnEl) {
    const isWishlisted = Storage.isInWishlist(currentHotel.id);
    wishlistBtnEl.setAttribute("data-hotel-id", currentHotel.id);
    wishlistBtnEl.classList.toggle("active", isWishlisted);
    wishlistBtnEl.innerHTML = UI.getHeartSvg(isWishlisted);
    UI.attachWishlistToggles(document.querySelector(".hotel-header-actions"));
  }
}

// ==========================================================================
// 3. Render Luxury Image Gallery & Lightbox Trigger
// ==========================================================================
function renderGallery() {
  const galleryWrapper = document.getElementById("hotel-gallery-wrapper");
  if (!galleryWrapper) return;

  const images = currentHotel.images || [];
  const mainImg = images[0] || "";
  const subImages = images.slice(1, 5);

  const subImagesHtml = subImages.map((src, idx) => `
    <img src="${src}" alt="${currentHotel.name} Photo ${idx + 2}" class="gallery-sub-img js-gallery-trigger" data-index="${idx + 1}" loading="lazy">
  `).join("");

  galleryWrapper.innerHTML = `
    <div class="gallery-grid">
      <img src="${mainImg}" alt="${currentHotel.name} Main Photo" class="gallery-main-img js-gallery-trigger" data-index="0">
      <div class="gallery-sub-grid">
        ${subImagesHtml}
      </div>
    </div>
    <button type="button" class="btn-view-all-photos" id="btn-open-lightbox">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M4 4h3l2-2h6l2 2h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm8 3a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6z"/>
      </svg>
      Show All ${images.length} Photos
    </button>
  `;

  // Attach click to open lightbox
  galleryWrapper.querySelectorAll(".js-gallery-trigger").forEach(img => {
    img.addEventListener("click", () => {
      const idx = parseInt(img.getAttribute("data-index"), 10) || 0;
      Lightbox.open(images, idx);
    });
  });

  const viewAllBtn = document.getElementById("btn-open-lightbox");
  if (viewAllBtn) {
    viewAllBtn.addEventListener("click", () => {
      Lightbox.open(images, 0);
    });
  }
}

// ==========================================================================
// 4. Render Highlights & Narrative Overview
// ==========================================================================
function renderHighlightsAndOverview() {
  const highlightsEl = document.getElementById("hotel-highlights-grid");
  const overviewEl = document.getElementById("hotel-overview-text");

  if (highlightsEl && currentHotel.highlights) {
    highlightsEl.innerHTML = currentHotel.highlights.map(h => `
      <div class="highlight-item">
        <span class="highlight-bullet">&#10003;</span>
        <span>${h}</span>
      </div>
    `).join("");
  }

  if (overviewEl) {
    overviewEl.textContent = currentHotel.description;
  }
}

// ==========================================================================
// 5. Render Amenities Grid
// ==========================================================================
function renderAmenitiesGrid() {
  const gridEl = document.getElementById("hotel-amenities-detailed-grid");
  if (!gridEl || !currentHotel.amenities) return;

  gridEl.innerHTML = currentHotel.amenities.map(a => `
    <div class="amenity-detailed-item">
      <div class="amenity-icon-bubble">✨</div>
      <span>${a}</span>
    </div>
  `).join("");
}

// ==========================================================================
// 6. Render Room Selection Catalog Cards
// ==========================================================================
function renderRoomsCatalog() {
  const container = document.getElementById("rooms-catalog-container");
  if (!container || !currentHotel.rooms) return;

  container.innerHTML = currentHotel.rooms.map((room, idx) => {
    const isSelected = selectedRoom && selectedRoom.id === room.id;
    const perksHtml = room.perks.map(p => `
      <span class="room-perk-badge">&#10003; ${p}</span>
    `).join("");

    return `
      <div class="room-card ${isSelected ? "selected" : ""}" data-room-id="${room.id}">
        <div class="room-media">
          <img src="${room.image}" alt="${room.name}" loading="lazy">
        </div>
        <div class="room-details">
          <div>
            <div class="room-header">
              <h4 class="room-name">${room.name}</h4>
              <span class="badge ${isSelected ? "badge-accent" : "badge-dark"}">
                ${isSelected ? "Selected Room" : "Available"}
              </span>
            </div>

            <div class="room-specs-row">
              <span>🛏️ ${room.bedType}</span>
              <span>📐 ${room.sizeSqFt} sq ft</span>
              <span>👥 Max ${room.maxGuests} Guests</span>
              <span>🌅 ${room.view}</span>
            </div>

            <div class="room-perks-list">
              ${perksHtml}
            </div>
          </div>

          <div class="room-footer">
            <div>
              <span class="hotel-price-subtext">Price per night</span>
              <div class="hotel-price-main">
                ${UI.formatPrice(room.pricePerNight)} <span>/ night</span>
              </div>
            </div>

            <button type="button" class="btn ${isSelected ? "btn-primary" : "btn-outline"} btn-sm js-select-room-btn" data-room-id="${room.id}">
              ${isSelected ? "✓ Selected" : "Select Room"}
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  // Attach room selection clicks
  container.querySelectorAll(".js-select-room-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const rId = btn.getAttribute("data-room-id");
      selectedRoom = currentHotel.rooms.find(r => r.id === rId);
      renderRoomsCatalog();
      updateStickyCalculation();
      Toast.show("Room Selected", `${selectedRoom.name} added to your stay summary.`);
    });
  });
}

// ==========================================================================
// 7. Sticky Booking Summary Card Logic
// ==========================================================================
function initStickyBookingCard() {
  updateStickyCalculation();

  const reserveBtn = document.getElementById("btn-reserve-stay");
  if (reserveBtn) {
    reserveBtn.addEventListener("click", () => {
      if (!selectedRoom) {
        Toast.show("Choose a Room", "Please select a room category first.", "warning");
        return;
      }

      // Route to checkout with parameters
      const params = new URLSearchParams();
      params.set("hotelId", currentHotel.id);
      params.set("roomId", selectedRoom.id);
      params.set("checkin", bookingDates.checkIn);
      params.set("checkout", bookingDates.checkOut);
      params.set("guests", bookingDates.guests);
      params.set("rooms", bookingDates.rooms);

      window.location.href = `checkout.html?${params.toString()}`;
    });
  }
}

function updateStickyCalculation() {
  const priceHeaderEl = document.getElementById("card-price-display");
  const roomBannerEl = document.getElementById("card-room-banner");
  const calcListEl = document.getElementById("card-price-calc-list");

  if (!selectedRoom) return;

  const roomRate = selectedRoom.pricePerNight;
  const nights = bookingDates.nights;
  const subtotal = roomRate * nights;
  const taxes = Math.round(subtotal * 0.12);
  const serviceFee = Math.round(subtotal * 0.05);
  const total = subtotal + taxes + serviceFee;

  if (priceHeaderEl) {
    priceHeaderEl.innerHTML = `
      <div>
        <div class="hotel-price-main">${UI.formatPrice(roomRate)} <span>/ night</span></div>
        <span class="hotel-price-subtext">${nights} ${nights === 1 ? "night" : "nights"} total</span>
      </div>
      <div class="rating-box">
        <span class="rating-score-badge">${currentHotel.ratingScore}</span>
      </div>
    `;
  }

  if (roomBannerEl) {
    roomBannerEl.innerHTML = `
      <strong>${selectedRoom.name}</strong>
      <div>Max ${selectedRoom.maxGuests} Guests &bull; ${selectedRoom.bedType}</div>
    `;
  }

  if (calcListEl) {
    calcListEl.innerHTML = `
      <div class="price-calc-row">
        <span>${UI.formatPrice(roomRate)} &times; ${nights} nights</span>
        <span>${UI.formatPrice(subtotal)}</span>
      </div>
      <div class="price-calc-row">
        <span>Taxes & Tourism Fees (12%)</span>
        <span>${UI.formatPrice(taxes)}</span>
      </div>
      <div class="price-calc-row">
        <span>StayEase Concierge Fee (5%)</span>
        <span>${UI.formatPrice(serviceFee)}</span>
      </div>
      <div class="price-calc-row price-calc-total">
        <span>Estimated Total</span>
        <span>${UI.formatPrice(total)}</span>
      </div>
    `;
  }
}

// ==========================================================================
// 8. Render Category Scores & Reviews
// ==========================================================================
function renderCategoryScores() {
  const bigScoreEl = document.getElementById("reviews-big-score");
  const categoryGridEl = document.getElementById("category-scores-grid");

  if (bigScoreEl) bigScoreEl.textContent = currentHotel.ratingScore;

  if (categoryGridEl && currentHotel.categoryScores) {
    const scores = currentHotel.categoryScores;
    const categories = [
      { key: "cleanliness", label: "Cleanliness", val: scores.cleanliness },
      { key: "comfort", label: "Comfort & Luxury", val: scores.comfort },
      { key: "location", label: "Prime Location", val: scores.location },
      { key: "service", label: "Staff Service", val: scores.service },
      { key: "value", label: "Value for Money", val: scores.value }
    ];

    categoryGridEl.innerHTML = categories.map(c => `
      <div class="category-score-bar-item">
        <div class="category-bar-label">
          <span>${c.label}</span>
          <span>${c.val} / 10</span>
        </div>
        <div class="score-progress-track">
          <div class="score-progress-fill" style="width: ${(c.val / 10) * 100}%;"></div>
        </div>
      </div>
    `).join("");
  }
}

function renderReviewsList() {
  const listEl = document.getElementById("reviews-list-container");
  if (!listEl || !currentHotel.reviews) return;

  listEl.innerHTML = currentHotel.reviews.map(r => `
    <div class="review-item">
      <div class="review-user-row">
        <img src="${r.avatar}" alt="${r.author}" class="review-avatar">
        <div>
          <div style="font-weight: 700; color: var(--color-primary);">${r.author}</div>
          <div style="font-size: 0.75rem; color: var(--color-text-muted);">${r.date} &bull; Rated ${r.rating}/10</div>
        </div>
      </div>
      <h5 class="review-title">${r.title}</h5>
      <p class="review-text">${r.comment}</p>
    </div>
  `).join("");
}

// ==========================================================================
// 9. Write Review Modal Handling
// ==========================================================================
function initReviewModal() {
  const openBtn = document.getElementById("btn-open-review-modal");
  const modalOverlay = document.getElementById("review-modal-overlay");
  const closeBtn = document.getElementById("btn-close-review-modal");
  const form = document.getElementById("form-add-review");

  if (openBtn && modalOverlay) {
    openBtn.addEventListener("click", () => {
      modalOverlay.classList.add("active");
    });
  }

  if (closeBtn && modalOverlay) {
    closeBtn.addEventListener("click", () => {
      modalOverlay.classList.remove("active");
    });
  }

  if (modalOverlay) {
    modalOverlay.addEventListener("click", e => {
      if (e.target === modalOverlay) modalOverlay.classList.remove("active");
    });
  }

  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const name = document.getElementById("review-name").value.trim();
      const rating = parseFloat(document.getElementById("review-rating").value);
      const title = document.getElementById("review-headline").value.trim();
      const comment = document.getElementById("review-comment").value.trim();

      const newReview = {
        id: "rev-" + Date.now(),
        author: name,
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
        rating: rating,
        date: "Just now",
        title: title,
        comment: comment
      };

      currentHotel.reviews.unshift(newReview);
      currentHotel.reviewCount++;
      renderReviewsList();

      modalOverlay.classList.remove("active");
      form.reset();

      Toast.show("Review Published", "Thank you for sharing your experience!", "success");
    });
  }
}
