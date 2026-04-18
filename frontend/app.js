(() => {
  const STORAGE_KEYS = {
    user: "vf_user",
    tradeUser: "tv_user",
    feedback: "vf_feedback",
  };

  const page = (window.location.pathname.split("/").pop() || "").toLowerCase();
  const protectedPages = new Set([
    "dashboard.html",
    "student-info.html",
    "university-info.html",
    "financial-conditions.html",
    "career-goals.html",
    "set-goal.html",
    "activity.html",
    "feedback.html",
    "apply-loan.html",
    "future-simulator.html",
    "ai-blogs.html",
  ]);
  const gameProtectedPages = new Set([
    "game-home.html",
    "game-hub.html",
    "game-trade.html",
    "game-profile.html",
  ]);

  const notify = (message) => window.alert(message);
  const readJSON = (key) => {
    try {
      return JSON.parse(localStorage.getItem(key) || "null");
    } catch (_) {
      return null;
    }
  };
  const writeJSON = (key, value) => localStorage.setItem(key, JSON.stringify(value));

  if (protectedPages.has(page) && !readJSON(STORAGE_KEYS.user)) {
    window.location.replace("login.html");
    return;
  }
  if (gameProtectedPages.has(page) && !readJSON(STORAGE_KEYS.tradeUser)) {
    window.location.replace("game-login.html");
    return;
  }

  const loginForm = document.querySelector('form[data-auth="login"]');
  if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = loginForm.querySelector('input[type="email"]')?.value.trim();
      const password = loginForm.querySelector('input[type="password"]')?.value.trim();
      if (!email || !password) {
        notify("Please enter both email and password.");
        return;
      }
      writeJSON(STORAGE_KEYS.user, { email, name: email.split("@")[0] || "Student" });
      window.location.href = "dashboard.html";
    });
  }

  const registerForm = document.querySelector('form[data-auth="register"]');
  if (registerForm) {
    registerForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = registerForm.querySelector('input[type="text"]')?.value.trim();
      const email = registerForm.querySelector('input[type="email"]')?.value.trim();
      const password = registerForm.querySelector('input[type="password"]')?.value.trim();
      const accepted = document.getElementById("terms");
      if (!name || !email || !password) {
        notify("Please complete all required fields.");
        return;
      }
      if (accepted && !accepted.checked) {
        notify("Please accept terms and privacy policy to continue.");
        return;
      }
      writeJSON(STORAGE_KEYS.user, { name, email });
      window.location.href = "student-info.html";
    });
  }

  const gameLoginForm = document.querySelector('form[data-auth="game-login"]');
  if (gameLoginForm) {
    gameLoginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = gameLoginForm.querySelector('input[type="email"]')?.value.trim();
      const password = gameLoginForm.querySelector('input[type="password"]')?.value.trim();
      if (!email || !password) {
        notify("Please enter your TradeVerse credentials.");
        return;
      }
      writeJSON(STORAGE_KEYS.tradeUser, { email, alias: "Trader" });
      window.location.href = "game-home.html";
    });
  }

  document.querySelectorAll("[data-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.getAttribute("data-action");
      const map = {
        chatbot: "AI assistant is ready. This demo opens the chat module next.",
        estimator: "Estimator complete: eligible range $8,000-$22,000 at 7.2%-11.8% APR.",
        offers: "3 matched loan offers are now available for your profile.",
        tracker: "Application tracker loaded with your latest status updates.",
        recommend: "Top matches generated. Opening recommendations module next.",
        roi: "ROI simulation complete with a 4.3 year average payback period.",
        applications: "University applications synced and ready to manage.",
        history: "Simulation history loaded with your recent scenarios.",
        trade-market: "Market study module linked to Trade screen.",
        referral: "Referral code copied: TRD-XYZ987",
      };
      notify(map[action] || "Action completed.");
    });
  });

  document.querySelectorAll("[data-logout]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      if (button.getAttribute("data-logout") === "game") {
        localStorage.removeItem(STORAGE_KEYS.tradeUser);
        window.location.href = "game-login.html";
      } else {
        localStorage.removeItem(STORAGE_KEYS.user);
        window.location.href = "login.html";
      }
    });
  });

  const feedbackForm = document.querySelector('form[data-feedback="true"]');
  if (feedbackForm) {
    feedbackForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const category = feedbackForm.querySelector("select")?.value || "General Feedback";
      const message = feedbackForm.querySelector("textarea")?.value.trim() || "";
      const payload = {
        at: new Date().toISOString(),
        category,
        message,
      };
      const current = readJSON(STORAGE_KEYS.feedback) || [];
      current.unshift(payload);
      writeJSON(STORAGE_KEYS.feedback, current.slice(0, 20));
      notify("Thanks! Your feedback was submitted successfully.");
      window.location.href = "dashboard.html";
    });
  }

  const activityFilterButtons = document.querySelectorAll("[data-filter]");
  if (activityFilterButtons.length) {
    const rows = Array.from(document.querySelectorAll("[data-kind]"));
    activityFilterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const kind = btn.getAttribute("data-filter");
        activityFilterButtons.forEach((other) => {
          other.classList.remove("bg-primary", "text-white", "border-primary");
          other.classList.add("bg-surface", "text-primary");
        });
        btn.classList.add("bg-primary", "text-white", "border-primary");
        rows.forEach((row) => {
          row.style.display = kind === "all" || row.getAttribute("data-kind") === kind ? "" : "none";
        });
      });
    });
  }
})();
