document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Mobile nav toggle */
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const open = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    mainNav.querySelectorAll("a").forEach(a =>
      a.addEventListener("click", () => {
        mainNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      })
    );
  }

  renderGuides();
  initAuth();
});

/* -------------------------------------------------------------------------
   Render firm guide cards from GUIDES data (see js/chatbot.js)
   ------------------------------------------------------------------------- */
function renderGuides() {
  if (typeof GUIDES === "undefined") return;
  const containers = {
    mbb: document.getElementById("guides-mbb"),
    big4: document.getElementById("guides-big4"),
    boutique: document.getElementById("guides-boutique"),
  };
  GUIDES.forEach(g => {
    const target = containers[g.group];
    if (!target) return;
    const card = document.createElement("div");
    card.className = "guide-card";
    card.innerHTML = `
      <span class="guide-tag">${g.group === "mbb" ? "MBB" : g.group === "big4" ? "Big Four" : "Boutique"}</span>
      <h4>${FIRM_NAME[g.firm]}</h4>
      <dl>
        <dt>Format</dt><dd>${g.format}</dd>
        <dt>What they test</dt><dd>${g.focus}</dd>
        <dt>Prep tip</dt><dd>${g.tips}</dd>
      </dl>
      <div class="guide-sample">${g.sample}</div>
    `;
    target.appendChild(card);
  });
}

/* -------------------------------------------------------------------------
   Front-end demo auth (localStorage only — no real backend/server).
   Good enough to demonstrate a sign-up/login flow; swap in a real
   auth provider (Supabase, Firebase, Auth0, your own API) for production.
   ------------------------------------------------------------------------- */
function initAuth() {
  const firmSelectEls = [document.getElementById("suFirm")].filter(Boolean);
  if (typeof FIRMS !== "undefined") {
    firmSelectEls.forEach(sel => {
      sel.innerHTML = FIRMS.map(f => `<option value="${f.id}">${f.name}</option>`).join("");
    });
  }

  const tabSignup = document.getElementById("tabSignup");
  const tabLogin = document.getElementById("tabLogin");
  const signupForm = document.getElementById("signupForm");
  const loginForm = document.getElementById("loginForm");
  const accountPanel = document.getElementById("accountPanel");
  const signupTabs = document.querySelector(".signup-tabs");

  function showTab(which) {
    tabSignup.classList.toggle("active", which === "signup");
    tabLogin.classList.toggle("active", which === "login");
    signupForm.hidden = which !== "signup";
    loginForm.hidden = which !== "login";
  }
  if (tabSignup && tabLogin) {
    tabSignup.addEventListener("click", () => showTab("signup"));
    tabLogin.addEventListener("click", () => showTab("login"));
  }

  function getUsers() {
    try {
      return JSON.parse(localStorage.getItem("cc_users") || "[]");
    } catch {
      return [];
    }
  }
  function saveUsers(users) {
    localStorage.setItem("cc_users", JSON.stringify(users));
  }

  function setLoggedIn(user) {
    localStorage.setItem("cc_current_user", user.email);
    renderAccountState();
  }

  function renderAccountState() {
    const currentEmail = localStorage.getItem("cc_current_user");
    const user = getUsers().find(u => u.email === currentEmail);
    const navLink = document.getElementById("navSignupLink");

    if (user) {
      signupTabs.hidden = true;
      signupForm.hidden = true;
      loginForm.hidden = true;
      accountPanel.hidden = false;
      document.getElementById("accountName").textContent = user.name;
      document.getElementById("accountFirm").textContent = `· targeting ${FIRM_NAME[user.firm] || user.firm}`;
      if (navLink) {
        navLink.textContent = `Hi, ${user.name.split(" ")[0]}`;
      }
    } else {
      signupTabs.hidden = false;
      accountPanel.hidden = true;
      showTab("signup");
      if (navLink) navLink.textContent = "Sign Up Free";
    }
  }

  if (signupForm) {
    signupForm.addEventListener("submit", e => {
      e.preventDefault();
      const name = document.getElementById("suName").value.trim();
      const email = document.getElementById("suEmail").value.trim().toLowerCase();
      const firm = document.getElementById("suFirm").value;
      const password = document.getElementById("suPassword").value;
      const msg = document.getElementById("signupMsg");

      const users = getUsers();
      if (users.some(u => u.email === email)) {
        msg.textContent = "An account with that email already exists — try logging in instead.";
        msg.className = "form-msg err";
        return;
      }
      users.push({ name, email, firm, password });
      saveUsers(users);
      msg.textContent = "";
      setLoggedIn({ name, email, firm });
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", e => {
      e.preventDefault();
      const email = document.getElementById("liEmail").value.trim().toLowerCase();
      const password = document.getElementById("liPassword").value;
      const msg = document.getElementById("loginMsg");

      const user = getUsers().find(u => u.email === email && u.password === password);
      if (!user) {
        msg.textContent = "No matching account found. Check your email/password or sign up above.";
        msg.className = "form-msg err";
        return;
      }
      msg.textContent = "";
      setLoggedIn(user);
    });
  }

  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("cc_current_user");
      renderAccountState();
    });
  }

  renderAccountState();
}
