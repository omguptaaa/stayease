/**
 * StayEase — Authentication Modal & Session Controller
 * Manages Login, Registration, 1-Click Demo Login, and Global Session Updates.
 */

const AuthModal = {
  modalEl: null,
  currentTab: "login", // "login" or "signup"

  init() {
    if (!this.modalEl) {
      const modal = document.createElement("div");
      modal.id = "auth-modal-overlay";
      modal.className = "modal-overlay";
      modal.innerHTML = `
        <div class="modal-container auth-modal-container">
          <div class="modal-header">
            <div class="auth-tabs">
              <button type="button" class="auth-tab-btn active" id="auth-tab-login">Sign In</button>
              <button type="button" class="auth-tab-btn" id="auth-tab-signup">Create Account</button>
            </div>
            <button class="modal-close-btn" id="auth-modal-close" aria-label="Close modal">&times;</button>
          </div>
          
          <div class="modal-body">
            <!-- 1-Click Demo Login Box -->
            <div class="demo-login-box">
              <div class="demo-login-info">
                <strong>Quick Demo Access</strong>
                <span>Try StayEase instantly with pre-loaded bookings & perks</span>
              </div>
              <button type="button" class="btn btn-sm btn-outline" id="btn-quick-demo-login">
                ⚡ 1-Click Demo Login
              </button>
            </div>

            <div class="auth-divider">
              <span>or continue with email</span>
            </div>

            <!-- Login Form -->
            <form id="form-auth-login" class="auth-form">
              <div class="form-group">
                <label class="form-label" for="login-email">Email Address</label>
                <input type="email" id="login-email" class="form-control" placeholder="name@example.com" required>
              </div>
              <div class="form-group">
                <div class="flex items-center justify-between">
                  <label class="form-label" for="login-password">Password</label>
                </div>
                <input type="password" id="login-password" class="form-control" placeholder="••••••••" required>
              </div>
              <div id="login-error-msg" class="form-error hidden"></div>
              <button type="submit" class="btn btn-primary btn-block btn-lg" style="margin-top: 1rem;">
                Sign In to StayEase
              </button>
            </form>

            <!-- Signup Form -->
            <form id="form-auth-signup" class="auth-form hidden">
              <div class="form-group">
                <label class="form-label" for="signup-name">Full Name</label>
                <input type="text" id="signup-name" class="form-control" placeholder="e.g. Eleanor Vance" required>
              </div>
              <div class="form-group">
                <label class="form-label" for="signup-email">Email Address</label>
                <input type="email" id="signup-email" class="form-control" placeholder="name@example.com" required>
              </div>
              <div class="form-group">
                <label class="form-label" for="signup-phone">Phone Number (Optional)</label>
                <input type="tel" id="signup-phone" class="form-control" placeholder="+1 (555) 000-0000">
              </div>
              <div class="form-group">
                <label class="form-label" for="signup-password">Password</label>
                <input type="password" id="signup-password" class="form-control" placeholder="Minimum 6 characters" minlength="6" required>
              </div>
              <div id="signup-error-msg" class="form-error hidden"></div>
              <button type="submit" class="btn btn-accent btn-block btn-lg" style="margin-top: 1rem;">
                Create Free Account
              </button>
            </form>
          </div>
        </div>
      `;

      document.body.appendChild(modal);
      this.modalEl = modal;

      this.bindEvents();
    }
  },

  bindEvents() {
    const closeBtn = document.getElementById("auth-modal-close");
    const tabLogin = document.getElementById("auth-tab-login");
    const tabSignup = document.getElementById("auth-tab-signup");
    const formLogin = document.getElementById("form-auth-login");
    const formSignup = document.getElementById("form-auth-signup");
    const demoBtn = document.getElementById("btn-quick-demo-login");

    closeBtn.addEventListener("click", () => this.close());

    this.modalEl.addEventListener("click", e => {
      if (e.target === this.modalEl) this.close();
    });

    tabLogin.addEventListener("click", () => this.switchTab("login"));
    tabSignup.addEventListener("click", () => this.switchTab("signup"));

    // Demo user login
    demoBtn.addEventListener("click", () => {
      const users = Storage.getUsers();
      if (users.length > 0) {
        Storage.setCurrentUser(users[0]);
        Toast.show("Welcome Back!", `Signed in as ${users[0].name}`, "success");
        UI.updateNavbarState();
        this.close();
        if (window.location.pathname.includes("dashboard.html")) {
          window.location.reload();
        }
      }
    });

    // Handle Login Submit
    formLogin.addEventListener("submit", e => {
      e.preventDefault();
      const email = document.getElementById("login-email").value.trim();
      const pass = document.getElementById("login-password").value;
      const errorEl = document.getElementById("login-error-msg");

      errorEl.classList.add("hidden");

      const result = Storage.loginUser(email, pass);
      if (result.success) {
        Toast.show("Welcome Back!", `Signed in as ${result.user.name}`, "success");
        UI.updateNavbarState();
        this.close();
        if (window.location.pathname.includes("dashboard.html")) {
          window.location.reload();
        }
      } else {
        errorEl.textContent = result.message;
        errorEl.classList.remove("hidden");
      }
    });

    // Handle Signup Submit
    formSignup.addEventListener("submit", e => {
      e.preventDefault();
      const name = document.getElementById("signup-name").value.trim();
      const email = document.getElementById("signup-email").value.trim();
      const phone = document.getElementById("signup-phone").value.trim();
      const pass = document.getElementById("signup-password").value;
      const errorEl = document.getElementById("signup-error-msg");

      errorEl.classList.add("hidden");

      if (pass.length < 6) {
        errorEl.textContent = "Password must be at least 6 characters long.";
        errorEl.classList.remove("hidden");
        return;
      }

      const result = Storage.registerUser(name, email, pass, phone);
      if (result.success) {
        Toast.show("Account Created!", `Welcome to StayEase, ${result.user.name}!`, "success");
        UI.updateNavbarState();
        this.close();
        if (window.location.pathname.includes("dashboard.html")) {
          window.location.reload();
        }
      } else {
        errorEl.textContent = result.message;
        errorEl.classList.remove("hidden");
      }
    });
  },

  switchTab(tab) {
    this.currentTab = tab;
    const tabLogin = document.getElementById("auth-tab-login");
    const tabSignup = document.getElementById("auth-tab-signup");
    const formLogin = document.getElementById("form-auth-login");
    const formSignup = document.getElementById("form-auth-signup");

    if (tab === "login") {
      tabLogin.classList.add("active");
      tabSignup.classList.remove("active");
      formLogin.classList.remove("hidden");
      formSignup.classList.add("hidden");
    } else {
      tabSignup.classList.add("active");
      tabLogin.classList.remove("active");
      formSignup.classList.remove("hidden");
      formLogin.classList.add("hidden");
    }
  },

  open(tab = "login") {
    this.init();
    this.switchTab(tab);
    this.modalEl.classList.add("active");
    document.body.style.overflow = "hidden";
  },

  close() {
    if (this.modalEl) {
      this.modalEl.classList.remove("active");
      document.body.style.overflow = "";
    }
  }
};

// Global styles for auth modal tabs & demo banner
const authStyles = document.createElement("style");
authStyles.textContent = `
  .auth-tabs {
    display: flex;
    gap: 1rem;
  }
  .auth-tab-btn {
    font-size: 1.15rem;
    font-weight: 700;
    color: var(--color-text-muted);
    padding-bottom: 0.25rem;
    position: relative;
    cursor: pointer;
  }
  .auth-tab-btn.active {
    color: var(--color-primary);
  }
  .auth-tab-btn.active::after {
    content: '';
    position: absolute;
    bottom: -11px;
    left: 0;
    width: 100%;
    height: 3px;
    background-color: var(--color-accent);
    border-radius: var(--radius-full);
  }
  .demo-login-box {
    background: linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%);
    border: 1px solid #F59E0B;
    border-radius: var(--radius-md);
    padding: 1rem 1.15rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    margin-bottom: 1.5rem;
  }
  .demo-login-info {
    display: flex;
    flex-direction: column;
    font-size: 0.825rem;
    color: #78350F;
  }
  .demo-login-info strong {
    font-size: 0.9rem;
    color: #451A03;
  }
  .auth-divider {
    text-align: center;
    position: relative;
    margin: 1.25rem 0 1.5rem;
  }
  .auth-divider::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 0;
    width: 100%;
    height: 1px;
    background-color: var(--color-border);
  }
  .auth-divider span {
    position: relative;
    background-color: #FFFFFF;
    padding: 0 0.85rem;
    font-size: 0.8rem;
    color: var(--color-text-subtle);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
`;
document.head.appendChild(authStyles);
