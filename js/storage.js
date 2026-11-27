/**
 * StayEase - Storage & State Management
 * Encapsulates all LocalStorage CRUD operations for mock authentication,
 * active sessions, user bookings, wishlists, and search state.
 */

const Storage = {
  KEYS: {
    USERS: "stayease_users",
    SESSION: "stayease_session",
    BOOKINGS: "stayease_bookings",
    WISHLIST: "stayease_wishlist",
    SEARCH_QUERY: "stayease_search_query"
  },

  // Initialize seed demo user & mock bookings if empty
  init() {
    if (!localStorage.getItem(this.KEYS.USERS)) {
      const demoUsers = [
        {
          id: "usr-demo-1",
          name: "Alexander Wright",
          email: "alexander@example.com",
          password: "password123",
          phone: "+1 (555) 349-2910",
          tier: "Platinum Member",
          rewardPoints: 4850,
          joined: "March 2025"
        }
      ];
      localStorage.setItem(this.KEYS.USERS, JSON.stringify(demoUsers));
    }

    if (!localStorage.getItem(this.KEYS.WISHLIST)) {
      localStorage.setItem(this.KEYS.WISHLIST, JSON.stringify(["se-101", "se-104"]));
    }

    if (!localStorage.getItem(this.KEYS.BOOKINGS)) {
      const sampleBookings = [
        {
          id: "SE-2026-7841",
          hotelId: "se-101",
          hotelName: "The Luminary Palace & Spa",
          hotelCity: "Paris",
          hotelCountry: "France",
          hotelImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80",
          roomId: "rm-101-a",
          roomName: "Deluxe Boulevard King",
          checkIn: "2026-12-14",
          checkOut: "2026-12-18",
          nights: 4,
          guests: 2,
          roomsCount: 1,
          guestName: "Alexander Wright",
          guestEmail: "alexander@example.com",
          guestPhone: "+1 (555) 349-2910",
          totalAmount: 2598.40,
          status: "Confirmed", // "Confirmed", "Cancelled", "Completed"
          createdAt: "2026-11-20T14:30:00Z"
        }
      ];
      localStorage.setItem(this.KEYS.BOOKINGS, JSON.stringify(sampleBookings));
    }
  },

  // ---------------- AUTHENTICATION & USERS ---------------- //
  getUsers() {
    try {
      return JSON.parse(localStorage.getItem(this.KEYS.USERS)) || [];
    } catch (e) {
      return [];
    }
  },

  getCurrentUser() {
    try {
      return JSON.parse(localStorage.getItem(this.KEYS.SESSION)) || null;
    } catch (e) {
      return null;
    }
  },

  setCurrentUser(user) {
    if (user) {
      localStorage.setItem(this.KEYS.SESSION, JSON.stringify(user));
    } else {
      localStorage.removeItem(this.KEYS.SESSION);
    }
  },

  registerUser(name, email, password, phone = "") {
    const users = this.getUsers();
    const existing = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      return { success: false, message: "An account with this email address already exists." };
    }

    const newUser = {
      id: "usr-" + Date.now(),
      name,
      email,
      password,
      phone: phone || "+1 (555) 000-0000",
      tier: "Silver Member",
      rewardPoints: 500,
      joined: new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" })
    };

    users.push(newUser);
    localStorage.setItem(this.KEYS.USERS, JSON.stringify(users));
    this.setCurrentUser(newUser);
    return { success: true, user: newUser };
  },

  loginUser(email, password) {
    const users = this.getUsers();
    const user = users.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (user) {
      this.setCurrentUser(user);
      return { success: true, user };
    }
    return { success: false, message: "Invalid email or password. Please try again." };
  },

  logoutUser() {
    localStorage.removeItem(this.KEYS.SESSION);
  },

  updateUserProfile(updatedData) {
    const currentUser = this.getCurrentUser();
    if (!currentUser) return false;

    const users = this.getUsers();
    const index = users.findIndex(u => u.id === currentUser.id);

    const merged = { ...currentUser, ...updatedData };
    if (index !== -1) {
      users[index] = merged;
      localStorage.setItem(this.KEYS.USERS, JSON.stringify(users));
    }
    this.setCurrentUser(merged);
    return true;
  },

  // ---------------- WISHLIST ---------------- //
  getWishlist() {
    try {
      return JSON.parse(localStorage.getItem(this.KEYS.WISHLIST)) || [];
    } catch (e) {
      return [];
    }
  },

  isInWishlist(hotelId) {
    return this.getWishlist().includes(hotelId);
  },

  toggleWishlist(hotelId) {
    let list = this.getWishlist();
    let isAdded = false;
    if (list.includes(hotelId)) {
      list = list.filter(id => id !== hotelId);
      isAdded = false;
    } else {
      list.push(hotelId);
      isAdded = true;
    }
    localStorage.setItem(this.KEYS.WISHLIST, JSON.stringify(list));
    return isAdded;
  },

  // ---------------- BOOKINGS ---------------- //
  getBookings() {
    try {
      return JSON.parse(localStorage.getItem(this.KEYS.BOOKINGS)) || [];
    } catch (e) {
      return [];
    }
  },

  getBookingById(bookingId) {
    const bookings = this.getBookings();
    return bookings.find(b => b.id.toLowerCase() === bookingId.toLowerCase()) || null;
  },

  createBooking(bookingData) {
    const bookings = this.getBookings();
    const uniqueId = "SE-" + new Date().getFullYear() + "-" + Math.floor(1000 + Math.random() * 9000);

    const newBooking = {
      id: uniqueId,
      ...bookingData,
      status: "Confirmed",
      createdAt: new Date().toISOString()
    };

    bookings.unshift(newBooking);
    localStorage.setItem(this.KEYS.BOOKINGS, JSON.stringify(bookings));

    // Also award reward points to logged in user
    const user = this.getCurrentUser();
    if (user) {
      const earned = Math.round((bookingData.totalAmount || 100) * 0.1);
      this.updateUserProfile({ rewardPoints: (user.rewardPoints || 0) + earned });
    }

    return newBooking;
  },

  cancelBooking(bookingId) {
    const bookings = this.getBookings();
    const target = bookings.find(b => b.id === bookingId);
    if (target) {
      target.status = "Cancelled";
      target.cancelledAt = new Date().toISOString();
      localStorage.setItem(this.KEYS.BOOKINGS, JSON.stringify(bookings));
      return true;
    }
    return false;
  },

  // ---------------- SEARCH STATE PERSISTENCE ---------------- //
  getSearchQuery() {
    try {
      return JSON.parse(localStorage.getItem(this.KEYS.SEARCH_QUERY)) || {
        destination: "",
        checkIn: "",
        checkOut: "",
        guests: 2,
        rooms: 1
      };
    } catch (e) {
      return { destination: "", checkIn: "", checkOut: "", guests: 2, rooms: 1 };
    }
  },

  setSearchQuery(query) {
    localStorage.setItem(this.KEYS.SEARCH_QUERY, JSON.stringify(query));
  }
};

// Auto-run storage setup
Storage.init();
