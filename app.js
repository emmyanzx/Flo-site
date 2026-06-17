/* =
   FlowDesk — app.js
   Interactive features powered by vanilla JS
   = */

/* -------- DARK MODE TOGGLE --------- */
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

themeToggle.addEventListener('click', () => {
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  themeToggle.textContent = isDark ? '🌙' : '☀️';
  showToast(isDark ? 'Light mode on ☀️' : 'Dark mode on 🌙');
});

/* ---------- MOBILE HAMBURGER MENU ---------- */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('active', open);
});

function closeMobileMenu() {
  mobileMenu.classList.remove('open');
  hamburger.classList.remove('active');
}

/* ---------- STICKY NAV SHADOW ON SCROLL ---------- */
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  navbar.classList.toggle('scrolled', window.scrollY > 20);

  // Active nav highlight
  const sections = document.querySelectorAll('header[id], section[id]');
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
  });
  document.querySelectorAll('.nav-anchor').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
  });

  // Scroll reveal
  revealOnScroll();
});

/* --- SCROLL REVEAL --- */ 
function revealOnScroll() {
  document.querySelectorAll('.reveal').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      el.classList.add('visible');
    }
  });
}
// Run once on load
revealOnScroll();

/* ---------- LIVE DATE IN DASHBOARD ---------- */
const liveDate = document.getElementById('liveDate');
if (liveDate) {
  const now = new Date();
  liveDate.textContent = now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

/* ---------- ANIMATED STAT COUNTERS ---------- */
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-count'));
  if (isNaN(target)) return;
  let current = 0;
  const step = Math.ceil(target / 20);
  const interval = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = current;
    if (current >= target) clearInterval(interval);
  }, 50);
}

// Trigger counters when hero visual comes into view
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.stat-num[data-count]').forEach(animateCounter);
      observer.disconnect();
    }
  });
}, { threshold: 0.3 });

const heroVisual = document.querySelector('.hero-visual');
if (heroVisual) observer.observe(heroVisual);

/* ---------- TOAST NOTIFICATION ---------- */
let toastTimeout;
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 3000);
}

/* ---------- SIGNUP MODAL ---------- */
function openModal() {
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
  setTimeout(() => document.getElementById('signupName').focus(), 100);
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalOverlay').addEventListener('click', e => {
  if (e.target === e.currentTarget) closeModal();
});

document.getElementById('modalSubmit').addEventListener('click', () => {
  const name = document.getElementById('signupName').value.trim();
  const email = document.getElementById('signupEmail').value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name) return showToast('Please enter your name 👋');
  if (!emailRegex.test(email)) return showToast('Please enter a valid email 📧');

  const btn = document.getElementById('modalSubmit');
  btn.textContent = 'Creating account...';
  btn.disabled = true;

  setTimeout(() => {
    closeModal();
    showToast(`Welcome aboard, ${name}! 🎉`);
    btn.textContent = 'Create my account →';
    btn.disabled = false;
    document.getElementById('signupName').value = '';
    document.getElementById('signupEmail').value = '';
  }, 1500);
});

// Allow Enter key in modal inputs
document.getElementById('signupEmail').addEventListener('keydown', e => {
  if (e.key === 'Enter') document.getElementById('modalSubmit').click();
});

/* ---------- DEMO MODAL ---------- */
function openDemo() {
  document.getElementById('demoOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeDemo() {
  document.getElementById('demoOverlay').classList.remove('open');
  document.body.style.overflow = '';
  clearInterval(focusTimer);
  focusRunning = false;
  document.getElementById('focusStart').textContent = '▶ Start';
}

document.getElementById('demoClose').addEventListener('click', closeDemo);
document.getElementById('demoOverlay').addEventListener('click', e => {
  if (e.target === e.currentTarget) closeDemo();
});

// Demo tabs
document.querySelectorAll('.demo-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.demo-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    document.querySelectorAll('.demo-panel').forEach(p => p.style.display = 'none');
    document.getElementById(`tab-${tab.dataset.tab}`).style.display = 'block';
  });
});

// Demo add task
document.getElementById('demoAddTask').addEventListener('click', () => {
  const row = document.getElementById('demoAddRow');
  row.style.display = row.style.display === 'none' ? 'flex' : 'none';
  if (row.style.display === 'flex') document.getElementById('demoTaskInput').focus();
}); 

function submitDemoTask() {
  const input = document.getElementById('demoTaskInput');
  const val = input.value.trim();
  if (!val) return;
  const list = document.getElementById('demoTaskList');
  const li = document.createElement('li');
  li.className = 'demo-task-item';
  li.innerHTML = `
    <input type="checkbox" onchange="toggleDemoTask(this)" />
    <span>${val}</span>
    <span class="demo-priority low">Low</span>
  `;
  list.appendChild(li);
  input.value = '';
  document.getElementById('demoAddRow').style.display = 'none';
  showToast('Task added! ✅');
}

document.getElementById('demoTaskInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') submitDemoTask();
});

function toggleDemoTask(checkbox) {
  checkbox.parentElement.classList.toggle('done', checkbox.checked);
}

/* ---------- FOCUS TIMER ---------- */
let focusSeconds = 25 * 60;
let focusTimer = null;
let focusRunning = false;

function formatTime(s) {
  const m = Math.floor(s / 60).toString().padStart(2, '0');
  const sec = (s % 60).toString().padStart(2, '0');
  return `${m}:${sec}`;
}

document.getElementById('focusStart').addEventListener('click', () => {
  if (focusRunning) {
    clearInterval(focusTimer);
    focusRunning = false;
    document.getElementById('focusStart').textContent = '▶ Start';
  } else {
    focusRunning = true;
    document.getElementById('focusStart').textContent = '⏸ Pause';
    focusTimer = setInterval(() => {
      if (focusSeconds <= 0) {
        clearInterval(focusTimer);
        focusRunning = false;
        document.getElementById('focusStart').textContent = '▶ Start';
        showToast('Focus session complete! Great work 🎉');
        return;
      }
      focusSeconds--;
      document.getElementById('focusClock').textContent = formatTime(focusSeconds);
    }, 1000);
  }
});

document.getElementById('focusReset').addEventListener('click', () => {
  clearInterval(focusTimer);
  focusRunning = false;
  focusSeconds = 25 * 60;
  document.getElementById('focusClock').textContent = '25:00';
  document.getElementById('focusStart').textContent = '▶ Start';
});

/* ---------- DASHBOARD TASK INTERACTIONS ---------- */
function toggleDashTask(checkbox) {
  const row = checkbox.closest('.task-row');
  const tag = row.querySelector('.task-tag');
  if (checkbox.checked) {
    row.classList.add('task-completed');
    tag.textContent = 'Done';
    tag.className = 'task-tag tag-done';
    showToast('Task marked as done ✅');
    updateDashCount(1);
  } else {
    row.classList.remove('task-completed');
    tag.textContent = 'In progress';
    tag.className = 'task-tag tag-progress';
    updateDashCount(-1);
  }
}

function updateDashCount(delta) {
  const counter = document.querySelector('.stat-num[data-count]');
  if (counter) {
    const val = parseInt(counter.textContent) + delta;
    counter.textContent = Math.max(0, val);
  }
}

function addDashTask() {
  const input = document.getElementById('dashNewTask');
  const val = input.value.trim();
  if (!val) { showToast('Type a task name first!'); return; }

  const container = document.getElementById('dashboardTasks');
  const row = document.createElement('div');
  row.className = 'task-row';
  row.innerHTML = `
    <input type="checkbox" class="task-check" onchange="toggleDashTask(this)" />
    <span class="task-name">${val}</span>
    <span class="task-tag tag-later">Later</span>
  `;
  container.appendChild(row);
  input.value = '';
  showToast('Task added to dashboard 📋');
}

document.getElementById('dashNewTask').addEventListener('keydown', e => {
  if (e.key === 'Enter') addDashTask();
});

/* ---------- FEATURE CARD EXPAND ---------- */
function expandFeature(card) {
  const expanded = card.classList.toggle('expanded');
  const btn = card.querySelector('.feature-learn-btn');
  if (btn) btn.textContent = expanded ? 'Show less ↑' : 'Learn more ↓';
}

/* ---------- PRICING BILLING TOGGLE ---------- */
function toggleBilling() {
  const isAnnual = document.getElementById('billingToggle').checked;
  document.querySelectorAll('.price-amount').forEach(el => {
    const val = isAnnual ? el.dataset.annual : el.dataset.monthly;
    el.textContent = val === '0' ? 'Free' : `$${val}`;
  });
  showToast(isAnnual ? 'Annual billing — 20% saved! 🎉' : 'Switched to monthly billing');
}

/* ---- NAV CTA & BUTTON (all .btn-primary) ---- */
document.querySelectorAll('.nav-cta').forEach(btn => {
  btn.addEventListener('click', openModal);
});

/* ------- KEYBOARD ACESSIBILITY ----- */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeModal();
    closeDemo();
    closeMobileMenu();
  } 
});

 /* --- SMOOTH SCROLL FOR NAV ANCHORS ---- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// /* --- SMOOTH SCROLL FOR LINKS AND ANCHORS ---/

document.querySelectorAll('a[href^"#"]').forEach(anchor => {anchor.addEventListener
  ('click',function(e){const target = document.querySelectot(this.getAttribute('href'));
    if(target){
     e.preventDefault(); 
     target.scrollIntoView({ behaviour: 'inline', block: 'start',});
    }
  });
});