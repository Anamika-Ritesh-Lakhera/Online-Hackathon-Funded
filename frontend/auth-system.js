(() => {
  const STORAGE_KEYS = {
    user: "vf_user",
    tradeUser: "tv_user",
    bankUser: "bank_user",
    feedback: "vf_feedback",
  };

  const page = (window.location.pathname.split("/").pop() || "").toLowerCase();
  
  // Updated protected pages with all new pages
  const protectedPages = new Set([
    "dashboard-fixed.html",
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
    "roi-calculator.html",
    "university-tracking.html",
    "university-recommendation.html",
    "simulation-tracking.html"
  ]);
  
  const gameProtectedPages = new Set([
    "game-home.html",
    "game-hub.html",
    "game-trade.html",
    "game-profile.html",
  ]);
  
  const bankProtectedPages = new Set([
    "bank-dashboard.html",
    "bank-applications.html",
    "bank-verification.html",
    "bank-disbursement.html",
    "bank-analytics.html"
  ]);

  const notify = (message) => {
    // Create a better notification system
    const notification = document.createElement('div');
    notification.className = 'fixed top-4 right-4 bg-blue-600 text-white px-6 py-3 rounded-lg shadow-lg z-50';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.remove();
    }, 3000);
  };

  const readJSON = (key) => {
    try {
      return JSON.parse(localStorage.getItem(key) || "null");
    } catch (_) {
      return null;
    }
  };

  const writeJSON = (key, value) => localStorage.setItem(key, JSON.stringify(value));

  // Authentication checks
  if (protectedPages.has(page) && !readJSON(STORAGE_KEYS.user)) {
    window.location.replace("login-fixed.html");
    return;
  }
  
  if (gameProtectedPages.has(page) && !readJSON(STORAGE_KEYS.tradeUser)) {
    window.location.replace("game-login.html");
    return;
  }
  
  if (bankProtectedPages.has(page) && !readJSON(STORAGE_KEYS.bankUser)) {
    window.location.replace("role-selection.html");
    return;
  }

  // Enhanced login form handler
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
      
      // Store user with enhanced data
      const userData = {
        email: email,
        name: email.split("@")[0] || "Student",
        loginTime: new Date().toISOString(),
        sessionId: Math.random().toString(36).substr(2, 9)
      };
      
      writeJSON(STORAGE_KEYS.user, userData);
      notify("Login successful! Redirecting to dashboard...");
      setTimeout(() => {
        window.location.href = "dashboard-fixed.html";
      }, 1000);
    });
  }

  // Enhanced register form handler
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
      
      const userData = {
        name: name,
        email: email,
        registrationTime: new Date().toISOString(),
        sessionId: Math.random().toString(36).substr(2, 9)
      };
      
      writeJSON(STORAGE_KEYS.user, userData);
      notify("Registration successful! Redirecting to student info...");
      setTimeout(() => {
        window.location.href = "student-info.html";
      }, 1000);
    });
  }

  // Game login handler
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
      
      const gameData = {
        email: email,
        alias: "Trader",
        loginTime: new Date().toISOString(),
        sessionId: Math.random().toString(36).substr(2, 9)
      };
      
      writeJSON(STORAGE_KEYS.tradeUser, gameData);
      notify("Game login successful! Redirecting to game hub...");
      setTimeout(() => {
        window.location.href = "game-home.html";
      }, 1000);
    });
  }

  // Bank login handler (simple form without data-auth)
  const bankLoginForm = document.querySelector('#bankLoginForm');
  if (bankLoginForm) {
    bankLoginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = bankLoginForm.querySelector('input[type="email"]')?.value.trim();
      const password = bankLoginForm.querySelector('input[type="password"]')?.value.trim();
      
      if (!email || !password) {
        notify("Please enter bank credentials.");
        return;
      }
      
      const bankData = {
        email: email,
        role: "bank",
        loginTime: new Date().toISOString(),
        sessionId: Math.random().toString(36).substr(2, 9)
      };
      
      writeJSON(STORAGE_KEYS.bankUser, bankData);
      notify("Bank login successful! Redirecting to dashboard...");
      setTimeout(() => {
        window.location.href = "bank-dashboard.html";
      }, 1000);
    });
  }

  // Enhanced action buttons
  document.querySelectorAll("[data-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.getAttribute("data-action");
      const actionMessages = {
        chatbot: "AI assistant is ready. This demo opens the chat module next.",
        estimator: "Estimator complete: eligible range $8,000-$22,000 at 7.2%-11.8% APR.",
        offers: "3 matched loan offers are now available for your profile.",
        tracker: "Application tracker loaded with your latest status updates.",
        recommend: "Top matches generated. Opening recommendations module next.",
        roi: "ROI simulation complete with a 4.3 year average payback period.",
        applications: "University applications synced and ready to manage.",
        history: "Simulation history loaded with your recent scenarios.",
        "trade-market": "Market study module linked to Trade screen.",
        referral: "Referral code copied: TRD-XYZ987",
      };
      
      notify(actionMessages[action] || "Action completed.");
    });
  });

  // Enhanced logout handlers
  document.querySelectorAll("[data-logout]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      const logoutType = button.getAttribute("data-logout");
      
      if (logoutType === "game") {
        localStorage.removeItem(STORAGE_KEYS.tradeUser);
        notify("Logged out from trading game successfully!");
        window.location.href = "game-login.html";
      } else if (logoutType === "bank") {
        localStorage.removeItem(STORAGE_KEYS.bankUser);
        notify("Bank user logged out successfully!");
        window.location.href = "role-selection.html";
      } else {
        localStorage.removeItem(STORAGE_KEYS.user);
        notify("Logged out successfully!");
        window.location.href = "index-fixed.html";
      }
    });
  });

  // Enhanced feedback form handler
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
        userId: readJSON(STORAGE_KEYS.user)?.sessionId || 'anonymous'
      };
      
      const current = readJSON(STORAGE_KEYS.feedback) || [];
      current.unshift(payload);
      writeJSON(STORAGE_KEYS.feedback, current.slice(0, 20));
      
      notify("Thanks! Your feedback was submitted successfully.");
      setTimeout(() => {
        window.location.href = "dashboard-fixed.html";
      }, 1000);
    });
  }

  // Enhanced activity filter
  const activityFilterButtons = document.querySelectorAll("[data-filter]");
  if (activityFilterButtons.length) {
    const rows = Array.from(document.querySelectorAll("[data-kind]"));
    
    activityFilterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const kind = btn.getAttribute("data-filter");
        
        // Update button styles
        activityFilterButtons.forEach((other) => {
          other.classList.remove("bg-primary", "text-white", "border-primary");
          other.classList.add("bg-surface", "text-primary");
        });
        btn.classList.add("bg-primary", "text-white", "border-primary");
        
        // Filter rows
        rows.forEach((row) => {
          row.style.display = kind === "all" || row.getAttribute("data-kind") === kind ? "" : "none";
        });
      });
    });
  }

  // Auto-logout after inactivity (30 minutes)
  let inactivityTimer;
  const resetTimer = () => {
    clearTimeout(inactivityTimer);
    inactivityTimer = setTimeout(() => {
      if (readJSON(STORAGE_KEYS.user)) {
        notify("Session expired due to inactivity. Please login again.");
        localStorage.removeItem(STORAGE_KEYS.user);
        window.location.href = "login-fixed.html";
      }
    }, 30 * 60 * 1000); // 30 minutes
  };

  // Set up activity listeners
  ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'].forEach(event => {
    document.addEventListener(event, resetTimer, true);
  });

  // Initialize timer
  resetTimer();

})();
