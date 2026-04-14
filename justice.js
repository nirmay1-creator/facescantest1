console.log("[JusticeFlowX] System Initializing...");

/* =========================
   SYSTEM PASSWORD
   ========================= */
const SYSTEM_PASSWORD = "justice123"; // change this safely

/* =========================
   UTILITIES
   ========================= */
function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

/* =========================
   CLOCK
   ========================= */
function startClock() {
  const el = document.getElementById("clockDisplay");
  if (!el) return;
  function tick() {
    const now = new Date();
    el.textContent = now.toTimeString().slice(0, 8);
  }
  tick();
  setInterval(tick, 1000);
}

/* =========================
   FAKE CPU METER
   ========================= */
function startCpuMeter() {
  const el = document.getElementById("cpuVal");
  if (!el) return;
  let base = 30;
  setInterval(() => {
    base = Math.max(10, Math.min(85, base + (Math.random() - 0.5) * 14));
    el.textContent = Math.round(base) + "%";
    el.style.color = base > 70 ? "var(--red)" : base > 50 ? "var(--warn)" : "var(--green)";
  }, 1800);
}

/* =========================
   MARQUEE TEXT
   ========================= */
function startMarquee() {
  const el = document.getElementById("marqueeText");
  if (!el) return;
  const msgs = [
    "⬢ JUSTICEFX BIOMETRIC AUTHENTICATION LAYER 2 ACTIVE  ◆  DATABASE NODES 14/14 CONNECTED  ◆  LAST BREACH ATTEMPT: 72H AGO — NEUTRALIZED  ◆  NEXT AUDIT: 06:00 UTC  ◆  ALL SUBSYSTEMS NOMINAL",
  ];
  el.textContent = msgs[0];
}

/* =========================
   HEX CANVAS BACKGROUND
   ========================= */
function initHexCanvas() {
  const canvas = document.getElementById("hexCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  const hexSize = 36;
  const cols = Math.ceil(window.innerWidth / (hexSize * 1.75)) + 2;
  const rows = Math.ceil(window.innerHeight / (hexSize * 1.55)) + 2;

  const hexagons = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      hexagons.push({
        x: c * hexSize * 1.75 + (r % 2 === 0 ? 0 : hexSize * 0.875),
        y: r * hexSize * 1.55,
        alpha: Math.random() * 0.15,
        pulseSpeed: randomBetween(0.002, 0.006),
        pulsePhase: Math.random() * Math.PI * 2,
        activated: false,
        activationTimer: 0,
      });
    }
  }

  // Randomly activate hexagons
  setInterval(() => {
    const h = hexagons[Math.floor(Math.random() * hexagons.length)];
    if (!h.activated) {
      h.activated = true;
      h.activationTimer = 60;
    }
  }, 180);

  function drawHex(x, y, size, alpha, bright) {
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI / 3) * i - Math.PI / 6;
      const px = x + size * Math.cos(angle);
      const py = y + size * Math.sin(angle);
      i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
    }
    ctx.closePath();
    if (bright) {
      ctx.strokeStyle = `rgba(0,245,255,${alpha * 3})`;
      ctx.lineWidth = 1.2;
    } else {
      ctx.strokeStyle = `rgba(0,180,200,${alpha})`;
      ctx.lineWidth = 0.6;
    }
    ctx.stroke();
  }

  let frame = 0;
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    frame++;
    hexagons.forEach(h => {
      h.pulsePhase += h.pulseSpeed;
      const pulse = 0.04 + Math.sin(h.pulsePhase) * 0.035;

      if (h.activated) {
        h.activationTimer--;
        if (h.activationTimer <= 0) h.activated = false;
        drawHex(h.x, h.y, hexSize - 2, pulse * 4, true);
      } else {
        drawHex(h.x, h.y, hexSize - 2, pulse, false);
      }
    });
    requestAnimationFrame(animate);
  }
  animate();
}

/* =========================
   DATA STREAMS
   ========================= */
function initDataStreams() {
  const container = document.getElementById("dataStreams");
  if (!container) return;

  for (let i = 0; i < 18; i++) {
    const stream = document.createElement("div");
    stream.className = "data-stream";
    stream.style.left = Math.random() * 100 + "vw";
    const dur = randomBetween(6, 18);
    stream.style.animationDuration = dur + "s";
    stream.style.animationDelay = randomBetween(0, 12) + "s";
    stream.style.height = randomBetween(80, 220) + "px";
    stream.style.opacity = randomBetween(0.1, 0.5);
    container.appendChild(stream);
  }
}

/* =========================
   PARTICLES
   ========================= */
function initParticles() {
  const colors = ["#00f5ff", "#7b2fff", "#00ff88", "#ffffff"];
  for (let i = 0; i < 45; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    const size = randomBetween(1.5, 4);
    p.style.width = size + "px";
    p.style.height = size + "px";
    p.style.left = Math.random() * 100 + "vw";
    p.style.bottom = "-10px";
    const dur = randomBetween(12, 28);
    p.style.animationDuration = dur + "s";
    p.style.animationDelay = randomBetween(0, 20) + "s";
    const color = colors[Math.floor(Math.random() * colors.length)];
    p.style.background = color;
    p.style.boxShadow = `0 0 6px ${color}`;
    document.body.appendChild(p);
  }
}

/* =========================
   ACCESS POPUP
   ========================= */
function showAccessPopup(granted, callback) {
  const popup = document.createElement("div");
  popup.className = "access-popup" + (granted ? " granted" : " denied");

  popup.innerHTML = `
    <span class="popup-icon">${granted ? "✓" : "✕"}</span>
    ${granted ? "ACCESS GRANTED" : "ACCESS DENIED"}
    <span class="popup-sub">${granted ? "IDENTITY VERIFIED — PROCEEDING" : "AUTHENTICATION FAILED"}</span>
  `;
  document.body.appendChild(popup);

  setTimeout(() => popup.classList.add("show"), 50);
  setTimeout(() => popup.classList.remove("show"), 2800);
  setTimeout(() => {
    popup.remove();
    if (granted && callback) callback();
  }, 3200);
}

/* =========================
   PASSWORD CHECK
   ========================= */
function requestPassword(onSuccess) {
  const password = prompt("🔐 Enter Security Password:");
  if (password === SYSTEM_PASSWORD) {
    showAccessPopup(true, onSuccess);
  } else {
    showAccessPopup(false);
  }
}

/* =========================
   SCAN OVERLAY
   ========================= */
function showScanOverlay(type, onComplete) {
  const overlay = document.createElement("div");
  overlay.className = "scan-overlay-full";

  const isFingerprint = type === "finger";
  const icon    = isFingerprint ? "bx bx-fingerprint" : "bx bx-scan";
  const label   = isFingerprint ? "FINGERPRINT ANALYSIS" : "FACIAL GEOMETRY SCAN";
  const steps   = isFingerprint
    ? ["Reading Ridge Patterns...", "Cross-referencing Database...", "Verifying Identity..."]
    : ["Mapping Facial Geometry...", "Analyzing 128 Landmarks...", "Verifying Identity..."];

  overlay.innerHTML = `
    <div class="scan-animation-wrap">
      <div class="scan-title-overlay">${label}</div>
      <div class="scan-visual">
        <i class="${icon}"></i>
        <div class="sv-ring"></div>
        <div class="sv-ring"></div>
        <div class="sv-ring"></div>
        <div class="sv-sweep"></div>
      </div>
      <div class="scan-progress-label" id="scanLabel">${steps[0]}</div>
      <div class="scan-bar-wrap">
        <div class="scan-bar-fill" id="scanBarFill"></div>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  const fill  = overlay.querySelector("#scanBarFill");
  const lbl   = overlay.querySelector("#scanLabel");
  const total = 2800;
  const start = performance.now();

  function updateProgress(now) {
    const elapsed = now - start;
    const pct     = Math.min((elapsed / total) * 100, 100);
    fill.style.width = pct + "%";

    const stepIdx = pct < 33 ? 0 : pct < 66 ? 1 : 2;
    lbl.textContent = steps[stepIdx];

    if (elapsed < total) {
      requestAnimationFrame(updateProgress);
    } else {
      overlay.remove();
      onComplete();
    }
  }
  requestAnimationFrame(updateProgress);
}

/* =========================
   BOOT SEQUENCE
   ========================= */
function runBootSequence(onComplete) {
  const bootOverlay = document.createElement("div");
  bootOverlay.id = "bootOverlay";
  bootOverlay.innerHTML = `
    <div class="boot-logo-area">JusticeFlowX</div>
    <div class="boot-subtitle">BIOMETRIC VERIFICATION SYSTEM v2.4</div>
    <div class="boot-progress-bar"><div class="boot-progress-fill" id="bootProgressFill"></div></div>
    <div id="bootLog"></div>
  `;
  document.body.appendChild(bootOverlay);

  const bootLog     = bootOverlay.querySelector("#bootLog");
  const progressFill = bootOverlay.querySelector("#bootProgressFill");

  const bootMessages = [
    { text: "Kernel handshake complete", type: "ok" },
    { text: "Initializing biometric subsystem...", type: "" },
    { text: "Fingerprint module — ONLINE", type: "ok" },
    { text: "Facial recognition engine — ONLINE", type: "ok" },
    { text: "Syncing criminal database [14,217 records]...", type: "" },
    { text: "Database sync complete", type: "ok" },
    { text: "Loading surveillance grid overlay...", type: "" },
    { text: "Encryption layer — 256-bit AES active", type: "ok" },
    { text: "Threat detection module updated", type: "ok" },
    { text: "All systems nominal — READY", type: "ok" },
  ];

  let idx = 0;
  const interval = setInterval(() => {
    if (idx < bootMessages.length) {
      const { text, type } = bootMessages[idx];
      const div = document.createElement("div");
      div.textContent = text;
      if (type) div.classList.add(type);
      bootLog.appendChild(div);
      bootLog.scrollTop = bootLog.scrollHeight;
      progressFill.style.width = ((idx + 1) / bootMessages.length * 100) + "%";
      idx++;
    } else {
      clearInterval(interval);
      setTimeout(() => {
        bootOverlay.style.transition = "opacity 0.6s ease";
        bootOverlay.style.opacity = "0";
        setTimeout(() => { bootOverlay.remove(); onComplete(); }, 650);
      }, 400);
    }
  }, 380);
}

/* =========================
   TERMINAL LOGS
   ========================= */
function startTerminal() {
  const termBody = document.getElementById("terminalBody");
  const termTime = document.getElementById("termTime");
  if (!termBody) return;

  const logs = [
    { text: "Fingerprint module ping — 2ms", type: "" },
    { text: "ALERT: Drone sector 7B activated", type: "alert" },
    { text: "Facial DB sync complete (14,217)", type: "ok" },
    { text: "Firewall scan — no anomalies", type: "ok" },
    { text: "ALERT: Unauthorized access blocked", type: "alert" },
    { text: "AI threat detection update pushed", type: "" },
    { text: "Biometric reader — standby mode", type: "" },
    { text: "WARN: Node 4C response degraded", type: "warn" },
    { text: "Encryption handshake verified", type: "ok" },
    { text: "Surveillance feed reconnected", type: "ok" },
    { text: "Case DB query completed (0.4ms)", type: "" },
    { text: "WARN: CPU spike — 78% peak", type: "warn" },
    { text: "Memory pool optimized", type: "ok" },
    { text: "Auth attempt from 192.168.1.44 — denied", type: "alert" },
  ];

  setInterval(() => {
    const { text, type } = logs[Math.floor(Math.random() * logs.length)];
    const div = document.createElement("div");
    div.textContent = text;
    if (type) div.classList.add(type);
    termBody.appendChild(div);
    if (termBody.children.length > 20) termBody.removeChild(termBody.firstChild);
    termBody.scrollTop = termBody.scrollHeight;
  }, 1600);

  setInterval(() => {
    if (termTime) termTime.textContent = new Date().toTimeString().slice(0, 8);
  }, 1000);
}

/* =========================
   STAT COUNTER ANIMATION
   ========================= */
function animateStats() {
  document.querySelectorAll(".stat-val").forEach(el => {
    const target = parseFloat(el.getAttribute("data-count"));
    const isDecimal = target % 1 !== 0;
    let start = 0;
    const duration = 1800;
    const startTime = performance.now();

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = start + (target - start) * eased;
      el.textContent = isDecimal ? val.toFixed(1) : Math.round(val);
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });
}

/* =========================
   BRAND GLITCH
   ========================= */
function initBrandGlitch() {
  const brand = document.querySelector(".brand");
  if (!brand) return;
  brand.setAttribute("data-text", brand.textContent);

  setInterval(() => {
    brand.style.transform = `translate(${(Math.random() - 0.5) * 3}px, ${(Math.random() - 0.5) * 2}px)`;
    brand.style.filter = `hue-rotate(${Math.random() * 30}deg)`;
    setTimeout(() => {
      brand.style.transform = "translate(0,0)";
      brand.style.filter = "";
    }, 100);
  }, 3000);
}

/* =========================
   HOVER SOUND
   ========================= */
function initHoverSound() {
  const scanSound = new Audio(
    "https://assets.mixkit.co/sfx/preview/mixkit-sci-fi-interface-zoom-890.mp3"
  );
  scanSound.volume = 0.4;

  document.querySelectorAll(".scan-btn").forEach(btn => {
    btn.addEventListener("mouseenter", () => {
      scanSound.currentTime = 0;
      scanSound.play().catch(() => {});
    });
  });
}

/* =========================
   SCAN BUTTON INTERACTIONS
   ========================= */
function initScanButtons() {
  document.querySelectorAll(".scan-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      e.preventDefault();
      const type = btn.getAttribute("data-type") || "finger";
      const href = btn.getAttribute("href");

      showScanOverlay(type, () => {
        requestPassword(() => {
          if (href) window.location.href = href;
        });
      });
    });
  });
}

/* =========================
   MENU DROPDOWN
   ========================= */
function initMenu() {
  const menuBtn  = document.getElementById("menuBtn");
  const dropdown = document.getElementById("menuDropdown");

  if (!menuBtn || !dropdown) return;

  menuBtn.addEventListener("click", e => {
    e.stopPropagation();
    dropdown.classList.toggle("show");
  });

  document.addEventListener("click", () => {
    dropdown.classList.remove("show");
  });
}

/* =========================
   LOGOUT
   ========================= */
function initLogout() {
  const logoutBtn = document.getElementById("logoutBtn");
  if (!logoutBtn) return;

  logoutBtn.addEventListener("click", e => {
    e.preventDefault();
    window.close();
    setTimeout(() => {
      alert("You have been logged out. Please close the tab manually if it didn't close automatically.");
      window.location.href = "about:blank";
    }, 100);
  });
}

/* =========================
   MAIN INIT
   ========================= */
document.addEventListener("DOMContentLoaded", () => {
  console.log("[JusticeFlowX] DOM Ready — Launching boot sequence");

  // Visual background systems
  initHexCanvas();
  initDataStreams();
  initParticles();

  // Boot sequence first, then rest
  runBootSequence(() => {
    startClock();
    startCpuMeter();
    startMarquee();
    initBrandGlitch();
    initHoverSound();
    initScanButtons();
    initMenu();
    initLogout();
    startTerminal();
    animateStats();
    console.log("[JusticeFlowX] All systems online.");
  });
});