/**
 * StayEase — Checkout Controller
 * Manages Booking Validation, Promo Code Discount Engine,
 * Mock Payment Methods, and Reservation Creation.
 */

let checkoutState = {
  hotel: null,
  room: null,
  checkIn: "",
  checkOut: "",
  nights: 1,
  guests: 2,
  rooms: 1,
  promoDiscountPercent: 0,
  promoCode: "",
  paymentMethod: "card" // "card" or "property"
};

document.addEventListener("DOMContentLoaded", () => {
  loadCheckoutData();
  prefillUserData();
  renderOrderSummary();
  initPromoCode();
  initPaymentTabs();
  initCardNumberFormatter();
  initCheckoutForm();
});

// ==========================================================================
// 1. Load Data from URL Query String
// ==========================================================================
function loadCheckoutData() {
  const params = new URLSearchParams(window.location.search);
  const hotelId = params.get("hotelId");
  const roomId = params.get("roomId");
  const savedQuery = Storage.getSearchQuery();

  checkoutState.hotel = HOTELS_DATA.find(h => h.id === hotelId) || HOTELS_DATA[0];

  if (checkoutState.hotel.rooms && checkoutState.hotel.rooms.length > 0) {
    checkoutState.room = checkoutState.hotel.rooms.find(r => r.id === roomId) || checkoutState.hotel.rooms[0];
  }

  checkoutState.checkIn = params.get("checkin") || savedQuery.checkIn || "";
  checkoutState.checkOut = params.get("checkout") || savedQuery.checkOut || "";
  checkoutState.guests = parseInt(params.get("guests") || savedQuery.guests || "2", 10);
  checkoutState.rooms = parseInt(params.get("rooms") || savedQuery.rooms || "1", 10);

  // Defaults if dates not passed
  if (!checkoutState.checkIn) {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    checkoutState.checkIn = d.toISOString().split("T")[0];
  }
  if (!checkoutState.checkOut) {
    const d = new Date(checkoutState.checkIn);
    d.setDate(d.getDate() + 3);
    checkoutState.checkOut = d.toISOString().split("T")[0];
  }

  checkoutState.nights = UI.calculateNights(checkoutState.checkIn, checkoutState.checkOut);
}

// ==========================================================================
// 2. Prefill User Info If Authenticated
// ==========================================================================
function prefillUserData() {
  const user = Storage.getCurrentUser();
  if (!user) return;

  const names = user.name.split(" ");
  const firstNameInput = document.getElementById("guest-first-name");
  const lastNameInput = document.getElementById("guest-last-name");
  const emailInput = document.getElementById("guest-email");
  const phoneInput = document.getElementById("guest-phone");

  if (firstNameInput) firstNameInput.value = names[0] || "";
  if (lastNameInput) lastNameInput.value = names.slice(1).join(" ") || "";
  if (emailInput) emailInput.value = user.email || "";
  if (phoneInput && user.phone) phoneInput.value = user.phone;
}

// ==========================================================================
// 3. Render Order Summary Sidebar
// ==========================================================================
function renderOrderSummary() {
  const hotelRowEl = document.getElementById("summary-hotel-row");
  const tripDetailsEl = document.getElementById("summary-trip-details");
  const priceListEl = document.getElementById("summary-price-breakdown");

  const hotel = checkoutState.hotel;
  const room = checkoutState.room;
  const nights = checkoutState.nights;
  const roomPrice = room ? room.pricePerNight : hotel.pricePerNight;

  // Hotel Info
  if (hotelRowEl) {
    hotelRowEl.innerHTML = `
      <img src="${hotel.images[0]}" alt="${hotel.name}" class="summary-hotel-img">
      <div>
        <h4 style="font-size: 1.1rem; font-weight: 700; color: var(--color-primary); line-height: 1.3;">
          ${hotel.name}
        </h4>
        <div style="font-size: 0.8rem; color: var(--color-text-muted); margin: 0.25rem 0;">
          📍 ${hotel.city}, ${hotel.country}
        </div>
        <div>${UI.renderStars(hotel.starRating)}</div>
      </div>
    `;
  }

  // Trip Dates & Room Info
  if (tripDetailsEl) {
    tripDetailsEl.innerHTML = `
      <div class="summary-trip-row">
        <span>Room Type</span>
        <strong>${room ? room.name : "Deluxe Room"}</strong>
      </div>
      <div class="summary-trip-row">
        <span>Check-in</span>
        <strong>${UI.formatDate(checkoutState.checkIn)} (from 3:00 PM)</strong>
      </div>
      <div class="summary-trip-row">
        <span>Check-out</span>
        <strong>${UI.formatDate(checkoutState.checkOut)} (until 12:00 PM)</strong>
      </div>
      <div class="summary-trip-row">
        <span>Duration & Guests</span>
        <strong>${nights} ${nights === 1 ? "night" : "nights"}, ${checkoutState.guests} Guests</strong>
      </div>
    `;
  }

  // Price Calculations
  const subtotal = roomPrice * nights;
  const taxes = Math.round(subtotal * 0.12);
  const serviceFee = Math.round(subtotal * 0.05);

  let discount = 0;
  if (checkoutState.promoDiscountPercent > 0) {
    discount = Math.round(subtotal * (checkoutState.promoDiscountPercent / 100));
  }

  const grandTotal = Math.max(0, subtotal + taxes + serviceFee - discount);
  checkoutState.calculatedGrandTotal = grandTotal;

  if (priceListEl) {
    priceListEl.innerHTML = `
      <div class="price-calc-row">
        <span>${UI.formatPrice(roomPrice)} &times; ${nights} nights</span>
        <span>${UI.formatPrice(subtotal)}</span>
      </div>
      <div class="price-calc-row">
        <span>Taxes & Tourism Recovery (12%)</span>
        <span>${UI.formatPrice(taxes)}</span>
      </div>
      <div class="price-calc-row">
        <span>StayEase Concierge Fee (5%)</span>
        <span>${UI.formatPrice(serviceFee)}</span>
      </div>
      ${discount > 0 ? `
        <div class="price-calc-row" style="color: var(--color-success); font-weight: 600;">
          <span>Promo Code (${checkoutState.promoCode})</span>
          <span>-${UI.formatPrice(discount)}</span>
        </div>
      ` : ""}
      <div class="price-calc-row price-calc-total">
        <span>Total Amount Due</span>
        <span style="color: var(--color-accent);">${UI.formatPrice(grandTotal)}</span>
      </div>
    `;
  }
}

// ==========================================================================
// 4. Promo Code Handler
// ==========================================================================
function initPromoCode() {
  const form = document.getElementById("promo-code-form");
  const input = document.getElementById("promo-code-input");
  const msgEl = document.getElementById("promo-status-msg");

  if (!form || !input) return;

  form.addEventListener("submit", e => {
    e.preventDefault();
    const code = input.value.trim().toUpperCase();

    if (PROMO_CODES[code]) {
      checkoutState.promoDiscountPercent = PROMO_CODES[code].discountPercent;
      checkoutState.promoCode = code;
      renderOrderSummary();

      msgEl.textContent = `✓ ${PROMO_CODES[code].label} applied!`;
      msgEl.style.color = "var(--color-success)";
      msgEl.classList.remove("hidden");
      Toast.show("Promo Applied!", `You saved ${PROMO_CODES[code].discountPercent}% on your stay!`, "success");
    } else {
      msgEl.textContent = "✕ Invalid promo code. Try STAYEASE10 or LUXURY20";
      msgEl.style.color = "var(--color-danger)";
      msgEl.classList.remove("hidden");
    }
  });
}

// ==========================================================================
// 5. Payment Tabs & Input Formatting
// ==========================================================================
function initPaymentTabs() {
  const tabCard = document.getElementById("tab-pay-card");
  const tabProperty = document.getElementById("tab-pay-property");
  const cardFields = document.getElementById("card-input-fields");

  if (tabCard && tabProperty && cardFields) {
    tabCard.addEventListener("click", () => {
      tabCard.classList.add("active");
      tabProperty.classList.remove("active");
      cardFields.classList.remove("hidden");
      checkoutState.paymentMethod = "card";
    });

    tabProperty.addEventListener("click", () => {
      tabProperty.classList.add("active");
      tabCard.classList.remove("active");
      cardFields.classList.add("hidden");
      checkoutState.paymentMethod = "property";
    });
  }
}

function initCardNumberFormatter() {
  const cardInput = document.getElementById("card-number");
  const expiryInput = document.getElementById("card-expiry");

  if (cardInput) {
    cardInput.addEventListener("input", e => {
      let val = e.target.value.replace(/\D/g, "");
      val = val.substring(0, 16);
      val = val.replace(/(.{4})/g, "$1 ").trim();
      e.target.value = val;
    });
  }

  if (expiryInput) {
    expiryInput.addEventListener("input", e => {
      let val = e.target.value.replace(/\D/g, "");
      val = val.substring(0, 4);
      if (val.length >= 2) {
        val = val.substring(0, 2) + "/" + val.substring(2);
      }
      e.target.value = val;
    });
  }
}

// ==========================================================================
// 6. Checkout Form Submission & Booking Creation
// ==========================================================================
function initCheckoutForm() {
  const form = document.getElementById("checkout-main-form");
  const submitBtn = document.getElementById("btn-complete-booking");

  if (!form || !submitBtn) return;

  form.addEventListener("submit", e => {
    e.preventDefault();

    const firstName = document.getElementById("guest-first-name").value.trim();
    const lastName = document.getElementById("guest-last-name").value.trim();
    const email = document.getElementById("guest-email").value.trim();
    const phone = document.getElementById("guest-phone").value.trim();
    const specialRequests = document.getElementById("special-requests").value.trim();

    if (!firstName || !lastName || !email) {
      Toast.show("Incomplete Details", "Please fill in all required guest information.", "danger");
      return;
    }

    // If card payment is selected, basic validation
    if (checkoutState.paymentMethod === "card") {
      const cardNum = document.getElementById("card-number").value.replace(/\s/g, "");
      const cardExp = document.getElementById("card-expiry").value.trim();
      const cardCvv = document.getElementById("card-cvv").value.trim();

      if (cardNum.length < 15 || cardExp.length < 5 || cardCvv.length < 3) {
        Toast.show("Card Incomplete", "Please enter a valid credit card number, expiry, and CVV.", "danger");
        return;
      }
    }

    // Simulate high-end processing animation
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <span style="display: inline-block; animation: spin 1s linear infinite;">⏳</span>
      Securing Your Luxury Reservation...
    `;

    setTimeout(() => {
      // Build booking object
      const bookingData = {
        hotelId: checkoutState.hotel.id,
        hotelName: checkoutState.hotel.name,
        hotelCity: checkoutState.hotel.city,
        hotelCountry: checkoutState.hotel.country,
        hotelImage: checkoutState.hotel.images[0],
        roomId: checkoutState.room ? checkoutState.room.id : "rm-default",
        roomName: checkoutState.room ? checkoutState.room.name : "Deluxe Sanctuary",
        checkIn: checkoutState.checkIn,
        checkOut: checkoutState.checkOut,
        nights: checkoutState.nights,
        guests: checkoutState.guests,
        roomsCount: checkoutState.rooms,
        guestName: `${firstName} ${lastName}`,
        guestEmail: email,
        guestPhone: phone,
        specialRequests: specialRequests,
        paymentMethod: checkoutState.paymentMethod === "card" ? "Credit Card (Prepaid)" : "Pay at Property",
        totalAmount: checkoutState.calculatedGrandTotal
      };

      const newBooking = Storage.createBooking(bookingData);

      Toast.show("Booking Confirmed!", `Reservation ${newBooking.id} created successfully!`, "success");

      // Redirect to confirmation page
      window.location.href = `confirmation.html?bookingId=${newBooking.id}`;
    }, 1200);
  });
}
