// ===== Helpers & Data (Objects / Arrays / HOF) =====
const pwdRules = [
  { id: 'len8', test: (s) => s.length >= 8, text: 'At least 8 characters' },
  { id: 'num',  test: (s) => /\d/.test(s),   text: 'Contains a number' },
  { id: 'sym',  test: (s) => /[^A-Za-z0-9]/.test(s), text: 'Contains a symbol' }
];

const tips = [
  'Use a unique password for this site.',
  'Avoid using personal information.',
  'Enable Night Mode if the page is too bright.'
];

// Render tips (Array + map)
function renderTips() {
  const ul = document.getElementById('pwdTips');
  if (!ul) return;
  ul.innerHTML = tips.map(t => `<li>${t}</li>`).join('');
}

// Greeting via switch
function setGreeting() {
  const el = document.getElementById('greeting');
  if (!el) return;
  const hour = new Date().getHours();
  let msg = 'Welcome!';
  switch (true) {
    case hour >= 5 && hour < 12: msg = 'Good morning! Sign in or register to continue.'; break;
    case hour >= 12 && hour < 18: msg = 'Good afternoon! Sign in or register to continue.'; break;
    default: msg = 'Good evening! Sign in or register to continue.';
  }
  el.textContent = msg;
}



// Play sound
const clickSound = new Audio('assets/sounds/click.mp3'); // положи файл или поменяй путь
const successSound = new Audio('assets/sounds/success.mp3');

// Toggle password visibility
function bindPwdToggle(btnId, inputId) {
  const btn = document.getElementById(btnId);
  const input = document.getElementById(inputId);
  if (!btn || !input) return;
  btn.addEventListener('click', () => {
    const isPwd = input.getAttribute('type') === 'password';
    input.setAttribute('type', isPwd ? 'text' : 'password');
    btn.textContent = isPwd ? 'Hide' : 'Show';
  });
}

// Shake helper
function shake(el) {
  if (!el) return;
  el.classList.remove('shake');
  void el.offsetWidth; // reflow
  el.classList.add('shake');
}

// ===== DOMContentLoaded =====
document.addEventListener('DOMContentLoaded', () => {
  // Initial renders
  renderTips();
  setGreeting();
  applySavedTheme();
  bindThemeToggle();

  // Theme toggle (DOM style change)
function applySavedTheme() {
  const saved = localStorage.getItem('theme');
  const themeBtn = document.getElementById('themeToggle');
  const isDark = saved === 'dark';

  if (isDark) {
    document.body.classList.add('theme-dark');
    if (themeBtn) {
      themeBtn.textContent = '☀️ Day Mode';
      themeBtn.setAttribute('aria-pressed', 'true');
    }
  } else {
    document.body.classList.remove('theme-dark');
    if (themeBtn) {
      themeBtn.textContent = '🌙 Night Mode';
      themeBtn.setAttribute('aria-pressed', 'false');
    }
  }
}

function bindThemeToggle() {
  const themeBtn = document.getElementById('themeToggle');
  if (!themeBtn) return;

  themeBtn.addEventListener('click', () => {
    const nowDark = document.body.classList.toggle('theme-dark');

    themeBtn.textContent = nowDark ? '☀️ Day Mode' : '🌙 Night Mode';
    themeBtn.setAttribute('aria-pressed', nowDark ? 'true' : 'false');

    localStorage.setItem('theme', nowDark ? 'dark' : 'light');

    clickSound.play().catch(() => {});
  });
}



  // Show/Hide Register card (no layout change to your HTML, just hidden attribute)
  const registerCard = document.getElementById('register-card');
  const showRegisterBtn = document.getElementById('show-register');
  const showLoginBtn = document.getElementById('show-login');

  if (showRegisterBtn && registerCard) {
    showRegisterBtn.addEventListener('click', () => {
      registerCard.hidden = false;
      registerCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
      clickSound.play().catch(() => {});
    });
  }
  if (showLoginBtn && registerCard) {
    showLoginBtn.addEventListener('click', () => {
      registerCard.hidden = true;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      clickSound.play().catch(() => {});
    });
  }

  // Password toggles
  bindPwdToggle('toggleLoginPwd', 'login-password');
  bindPwdToggle('toggleRegPwd', 'reg-confirm');

  // ===== Login validation (kept from your code, cleaned) =====
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    const emailEl = document.getElementById('login-email');
    const pwdEl = document.getElementById('login-password');
    const emailErr = document.getElementById('emailError');
    const pwdErr = document.getElementById('passwordError');
    const clearBtn = document.getElementById('clearLogin');

    // Keyboard: Enter submits, Esc clears
    loginForm.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        loginForm.reset();
        emailErr.style.display = 'none';
        pwdErr.style.display = 'none';
      }
    });

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        loginForm.reset();
        emailErr.style.display = 'none';
        pwdErr.style.display = 'none';
      });
    }

    loginForm.addEventListener('submit', (event) => {
      let valid = true;
      emailErr.style.display = 'none';
      pwdErr.style.display = 'none';

      const email = emailEl.value.trim();
      const pwd = pwdEl.value;

      if (!email || !email.includes('@')) {
        valid = false;
        emailErr.style.display = 'block';
      }
      if (!pwd || pwd.length < 8) {
        valid = false;
        pwdErr.style.display = 'block';
      }

      if (!valid) {
        event.preventDefault();
        shake(loginForm.closest('.card'));
        return;
      }

      // Success UX
      successSound.play().catch(() => {});
      // Здесь может быть реальный submit или fetch:
      event.preventDefault();
      alert('Logged in successfully (demo).');
    });
  }

  // ===== Register validation with HOF rules =====
  const regBtn = document.getElementById('register-btn');
  if (regBtn) {
    regBtn.addEventListener('click', (event) => {
      const name = document.getElementById('reg-name');
      const email = document.getElementById('reg-email');
      const pwd = document.getElementById('reg-password');
      const confirm = document.getElementById('reg-confirm');

      const nameErr = document.getElementById('nameError');
      const emailErr = document.getElementById('regEmailError');
      const pwdErr = document.getElementById('regPasswordError');
      const confirmErr = document.getElementById('confirmPasswordError');

      // reset
      [nameErr, emailErr, pwdErr, confirmErr].forEach(el => el.style.display = 'none');

      let valid = true;
      if (!name.value.trim()) { nameErr.style.display = 'block'; valid = false; }
      if (!email.value.trim() || !email.value.includes('@')) { emailErr.style.display = 'block'; valid = false; }

      // Apply pwd rules using .every()
      const ruleOk = pwdRules.every(r => r.test(pwd.value));
      if (!ruleOk) { pwdErr.style.display = 'block'; valid = false; }

      if (pwd.value !== confirm.value) { confirmErr.style.display = 'block'; valid = false; }

      if (!valid) {
        event.preventDefault();
        shake(document.getElementById('register-card')?.querySelector('.card'));
        return;
      }

      // Demo async callback (fetch mock)
      // Здесь могла бы быть отправка данных на сервер
      successSound.play().catch(() => {});
      alert('Registered successfully (demo).');
    });

    // Keyboard UX in register
    document.getElementById('register-card')?.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.getElementById('show-login')?.click();
      }
    });
  }
});
