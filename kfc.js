(() => {
  // Tips (arrays + map)
  const tips = [
    "Use Night Mode if the page is too bright.",
    "Filter menu by price to find best deals.",
    "Click stars to rate your experience!"
  ];

  // --- SOUND SETUP ---
  const clickSound = new Audio("assets/sounds/click.mp3");
  const successSound = new Audio("assets/sounds/success.mp3");
  const safePlay = (a) => a && a.play && a.play().catch(() => {});
 
  function beep(f = 600, t = 0.08){
    try {
      const actx = new (window.AudioContext || window.webkitAudioContext)();
      const o = actx.createOscillator();
      const g = actx.createGain();
      o.connect(g); g.connect(actx.destination);
      o.frequency.value = f; o.type = "sine"; g.gain.value = 0.06;
      o.start(); setTimeout(()=>{o.stop(); actx.close();}, t*1000);
    } catch(_) {}
  }

  // Switch greeting
  function setGreeting() {
    const hour = new Date().getHours();
    const title = document.getElementById("heroTitle");
    const sub = document.getElementById("heroSubtitle");
    if (!title || !sub) return;
    switch (true) {
      case hour < 12:
        title.textContent = "Good morning!";
        sub.textContent = "Start your day with crispy freshness.";
        break;
      case hour < 18:
        title.textContent = "Good afternoon!";
        sub.textContent = "Grab a hot meal and keep going.";
        break;
      default:
        title.textContent = "Good evening!";
        sub.textContent = "Treat yourself to something tasty.";
    }
  }

  function renderTips() {
    const list = document.getElementById("tipsList");
    if (list) list.innerHTML = tips.map(t => `<li>${t}</li>`).join("");
  }

  function applySavedTheme() {
  const btn = document.getElementById("themeToggle");
  const saved = localStorage.getItem("theme");
  if (saved === "dark") {
    document.body.classList.add("theme-dark");
    if (btn) {
      btn.textContent = "☀️ Day Mode";
      btn.setAttribute("aria-pressed", "true");
    }
  } else {
    document.body.classList.remove("theme-dark");
    if (btn) {
      btn.textContent = "🌙 Night Mode";
      btn.setAttribute("aria-pressed", "false");
    }
  }
}

function applySavedTheme() {
  const btn = document.getElementById("themeToggle");
  const saved = localStorage.getItem("theme");
  if (saved === "dark") {
    document.body.classList.add("theme-dark");
    if (btn) {
      btn.textContent = "☀️ Day Mode";
      btn.setAttribute("aria-pressed", "true");
    }
  } else {
    document.body.classList.remove("theme-dark");
    if (btn) {
      btn.textContent = "🌙 Night Mode";
      btn.setAttribute("aria-pressed", "false");
    }
  }
}

function bindThemeToggle() {
  const btn = document.getElementById("themeToggle");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const nowDark = document.body.classList.toggle("theme-dark");
    btn.textContent = nowDark ? "☀️ Day Mode" : "🌙 Night Mode";
    btn.setAttribute("aria-pressed", nowDark ? "true" : "false");
    localStorage.setItem("theme", nowDark ? "dark" : "light");
    safePlay(clickSound) || beep();
  });
}


  function bindReadMore() {
    const btn = document.getElementById("readMoreBtn");
    const more = document.getElementById("heroMore");
    if (!btn || !more) return;
    btn.addEventListener("click", () => {
      const hidden = more.hasAttribute("hidden");
      if (hidden) more.removeAttribute("hidden"); else more.setAttribute("hidden", "");
      btn.textContent = hidden ? "Read less" : "Read more";
      safePlay(clickSound) || beep();
    });
  }

  // Background changer
  function bindBackgroundChanger() {
    const btn = document.getElementById("change-bg-btn");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const colors = ["#FF5733", "#33FF57", "#3357FF"];
      document.body.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      safePlay(clickSound) || beep();
    });
  }

  // Live time
  function startClock() {
    const time = document.getElementById("time");
    if (!time) return;
    const tick = () => time.textContent = new Date().toLocaleString();
    tick();
    setInterval(tick, 1000);
  }

  // Price filter (HOF)
  function bindPriceFilter() {
    const select = document.getElementById("priceFilter");
    const cards = document.querySelectorAll(".menu-item.card, .menu-item");
    if (!select) return;
    select.addEventListener("change", () => {
      const v = select.value;
      cards.forEach(card => {
        const p = parseFloat(card.getAttribute("data-price") || "0");
        const show = (v === "all")
          || (v === "under10" && p < 10)
          || (v === "10to20" && p >= 10 && p <= 20)
          || (v === "over20" && p > 20);
        card.style.display = show ? "" : "none";
      });
      safePlay(clickSound) || beep();
    });
  }

  // Rating
  function bindRating() {
    const stars = document.querySelectorAll("#rating .star");
    const text = document.getElementById("ratingText");
    let val = 0;
    stars.forEach(s => {
      s.addEventListener("click", () => {
        val = +s.dataset.value;
        stars.forEach(x => x.classList.toggle("active", +x.dataset.value <= val));
        if (text) text.textContent = `Thanks! You rated ${val}/5`;
        safePlay(successSound) || beep(900, 0.08);
      });
    });
  }

  // Buy buttons (+ bump animation)
  function bindBuyButtons() {
    document.querySelectorAll(".buy-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        btn.classList.remove("bump"); void btn.offsetWidth; btn.classList.add("bump");
        safePlay(successSound) || beep(900, 0.08);
      });
    });
  }

  // Keyboard nav
  function bindNavbarKeys() {
    const items = document.querySelectorAll(".kfc-nav-item");
    items.forEach((el, i) => {
      el.setAttribute("tabindex", "0");
      el.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") items[Math.min(i + 1, items.length - 1)].focus();
        if (e.key === "ArrowLeft")  items[Math.max(i - 1, 0)].focus();
      });
    });
  }

  // Contact (async callback)
  function bindContactForm() {
    const form = document.getElementById("contactForm");
    const out = document.getElementById("contactResult");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (out) out.textContent = "Sending...";
      safePlay(clickSound) || beep();
      setTimeout(() => {
        if (out) out.textContent = "Message sent successfully!";
        safePlay(successSound) || beep(900, 0.08);
      }, 700);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    setGreeting();
    renderTips();
    applySavedTheme();
    bindThemeToggle();
    bindReadMore();
    bindBackgroundChanger();
    startClock();
    bindPriceFilter();
    bindRating();
    bindBuyButtons();
    bindNavbarKeys();
    bindContactForm();
  });
})();
