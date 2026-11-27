/**
 * StayEase — Booking Confirmation & Digital Voucher Controller
 * Hydrates confirmed reservation details, creates print-friendly views,
 * and enables direct dashboard navigation.
 */

document.addEventListener("DOMContentLoaded", () => {
  renderConfirmationVoucher();
});

function renderConfirmationVoucher() {
  const params = new URLSearchParams(window.location.search);
  const bookingId = params.get("bookingId");

  const bookings = Storage.getBookings();
  let booking = null;

  if (bookingId) {
    booking = Storage.getBookingById(bookingId);
  } else if (bookings.length > 0) {
    booking = bookings[0];
  }

  const container = document.getElementById("confirmation-content");
  if (!container) return;

  if (!booking) {
    container.innerHTML = `
      <div class="empty-state-box">
        <div class="empty-state-icon">⚠️</div>
        <h3 class="empty-state-title">No Booking Found</h3>
        <p class="empty-state-desc">We couldn't locate this reservation reference. Please check your dashboard.</p>
        <a href="dashboard.html" class="btn btn-primary">Go to My Bookings</a>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="voucher-card">
      <div class="voucher-status-banner">
        <div class="voucher-status-icon">&#10003;</div>
        <span class="badge badge-success" style="font-size: 0.85rem; margin-bottom: 0.5rem;">Reservation Confirmed</span>
        <h2 style="font-size: 2rem; font-weight: 800; color: var(--color-primary); margin-bottom: 0.25rem;">
          Your Luxury Stay is Secured
        </h2>
        <p style="color: var(--color-text-muted); font-size: 0.95rem;">
          A digital copy of this confirmation has been dispatched to <strong>${booking.guestEmail}</strong>.
        </p>
        <div class="voucher-ref-pill">
          Booking Reference: <span style="color: var(--color-accent);">${booking.id}</span>
        </div>
      </div>

      <div class="summary-hotel-row" style="margin-bottom: 2rem;">
        <img src="${booking.hotelImage}" alt="${booking.hotelName}" class="summary-hotel-img" style="width: 110px; height: 110px;">
        <div style="display: flex; flex-direction: column; justify-content: center;">
          <h3 style="font-size: 1.35rem; font-weight: 800; color: var(--color-primary); margin-bottom: 0.25rem;">
            ${booking.hotelName}
          </h3>
          <p style="font-size: 0.9rem; color: var(--color-text-muted); margin-bottom: 0.5rem;">
            📍 ${booking.hotelCity}, ${booking.hotelCountry}
          </p>
          <span class="badge badge-accent" style="align-self: flex-start;">
            ${booking.roomName}
          </span>
        </div>
      </div>

      <div class="voucher-grid">
        <div class="voucher-info-group">
          <h5>Check-in Date</h5>
          <p>${UI.formatDate(booking.checkIn)} (from 3:00 PM)</p>
        </div>

        <div class="voucher-info-group">
          <h5>Check-out Date</h5>
          <p>${UI.formatDate(booking.checkOut)} (until 12:00 PM)</p>
        </div>

        <div class="voucher-info-group">
          <h5>Primary Guest</h5>
          <p>${booking.guestName}</p>
        </div>

        <div class="voucher-info-group">
          <h5>Contact Information</h5>
          <p>${booking.guestEmail}</p>
        </div>

        <div class="voucher-info-group">
          <h5>Stay Duration & Party</h5>
          <p>${booking.nights} ${booking.nights === 1 ? "Night" : "Nights"} &bull; ${booking.guests} Guests</p>
        </div>

        <div class="voucher-info-group">
          <h5>Total Amount Paid</h5>
          <p style="color: var(--color-accent); font-weight: 800; font-size: 1.25rem;">
            ${UI.formatPrice(booking.totalAmount)}
          </p>
          <span style="font-size: 0.75rem; color: var(--color-text-muted);">
            Payment: ${booking.paymentMethod || "Prepaid"}
          </span>
        </div>
      </div>

      <!-- Simulated Barcode / QR Section for luxury check-in -->
      <div style="background-color: var(--color-bg-subtle); border-radius: var(--radius-lg); padding: 1.5rem; display: flex; align-items: center; justify-content: space-between; margin-bottom: 2.5rem;">
        <div>
          <strong style="color: var(--color-primary); font-size: 0.95rem; display: block; margin-bottom: 0.25rem;">
            VIP Express Check-in Pass
          </strong>
          <span style="font-size: 0.8rem; color: var(--color-text-muted);">
            Present this voucher or barcode to the front desk concierge upon arrival.
          </span>
        </div>
        <div style="font-family: monospace; font-size: 1.5rem; letter-spacing: 0.2em; color: var(--color-primary); background: #FFFFFF; padding: 0.5rem 1rem; border-radius: var(--radius-sm); border: 1px dashed var(--color-border);">
          ||| | |||| || ||| |
        </div>
      </div>

      <div class="voucher-footer-actions">
        <button type="button" class="btn btn-outline" onclick="window.print()">
          🖨️ Print / Save Voucher
        </button>
        <a href="dashboard.html" class="btn btn-primary">
          View in My Bookings
        </a>
        <a href="hotels.html" class="btn btn-ghost">
          Explore More Stays &rarr;
        </a>
      </div>
    </div>
  `;
}
