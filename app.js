/* ==========================================================================
   Harshit Choudhary — Interactive Pixel-Retro Portfolio Script
   Pure Vanilla JS (Canvas Pixel Room, 8-Bit Mini-Game, CLI, QR Lab, Modals)
   ========================================================================== */

(() => {
  "use strict";

  // --------------------------------------------------------------------------
  // 1. Optional 8-Bit Web Audio Sound Effects
  // --------------------------------------------------------------------------
  let sfxEnabled = false;
  let audioCtx = null;

  function playTone(freq, duration = 0.08, type = "square", gainVal = 0.04) {
    if (!sfxEnabled) return;
    try {
      if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        audioCtx = new AudioContextClass();
      }
      if (audioCtx.state === "suspended") audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch {
      // Ignore audio errors if blocked by browser policy
    }
  }

  // --------------------------------------------------------------------------
  // 2. HUD Toggles, Mobile Drawer & Active Nav
  // --------------------------------------------------------------------------
  const soundToggle = document.getElementById("soundToggle");
  const crtToggle = document.getElementById("crtToggle");
  const crtOverlay = document.getElementById("crtOverlay");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  soundToggle.addEventListener("click", () => {
    sfxEnabled = !sfxEnabled;
    soundToggle.setAttribute("aria-pressed", String(sfxEnabled));
    soundToggle.querySelector(".hud-label").textContent = sfxEnabled ? "SFX: ON" : "SFX: OFF";
    if (sfxEnabled) playTone(523.25, 0.09);
  });

  crtToggle.addEventListener("click", () => {
    const isOn = crtToggle.getAttribute("aria-pressed") === "true";
    const next = !isOn;
    crtToggle.setAttribute("aria-pressed", String(next));
    crtOverlay.classList.toggle("is-off", !next);
    playTone(next ? 440 : 330, 0.06);
  });

  mobileMenuBtn.addEventListener("click", () => {
    const expanded = mobileMenuBtn.getAttribute("aria-expanded") === "true";
    mobileMenuBtn.setAttribute("aria-expanded", String(!expanded));
    mobileDrawer.hidden = expanded;
    playTone(480, 0.05);
  });

  mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileDrawer.hidden = true;
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });

  // Scroll spy for nav links
  const navLinks = Array.from(document.querySelectorAll(".main-nav .nav-link"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  function updateActiveNav() {
    const scrollPos = window.scrollY + 130;
    let activeId = sections[0]?.id || "room";
    for (const sec of sections) {
      if (sec.offsetTop <= scrollPos) activeId = sec.id;
    }
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
    });
  }
  window.addEventListener("scroll", updateActiveNav, { passive: true });

  // --------------------------------------------------------------------------
  // 3. Project Case Study Data & Modal
  // --------------------------------------------------------------------------
  const PROJECTS = {
    bharatqr: {
      file: "BHARAT_QR_SPEC.md",
      tag: "Full-Stack Prototype",
      title: "BharatQR: Unified Digital Identity & Payments",
      summary:
        "Architected a full-stack prototype utilizing Aadhar-inspired data structures to provide citizens with unified, secure access to health and utility records alongside a QR-based payment simulation.",
      bullets: [
        "Designed Aadhar-inspired structured citizen record models for health and utility access.",
        "Developed a QR-based payment interface enabling secure transaction simulations.",
        "Improved type safety, maintainability, and scalability across client/server flows using TypeScript."
      ],
      stack: ["TypeScript", "React", "Node.js", "Firebase"],
      github: "https://github.com/justnothing-h"
    },
    flight: {
      file: "FLIGHT_RDBMS_SPEC.md",
      tag: "Java & Systems",
      title: "Flight Management System",
      summary:
        "Built a robust relational database management system (RDBMS) to manage complex airline data entities including flight schedules and passenger manifests across 1,000+ simulated records.",
      bullets: [
        "Modeled normalized relational tables for flights, schedules, bookings, and passenger manifests.",
        "Implemented automated CRUD operations via Java JDBC connected to MySQL.",
        "Reduced manual record management errors and enabled real-time booking and cancellation workflows."
      ],
      stack: ["Java", "JDBC", "MySQL", "OOP", "SQL"],
      github: "https://github.com/justnothing-h"
    },
    vicharanashala: {
      file: "VICHARANASHALA_ARCH.md",
      tag: "IIT Ropar Internship",
      title: "Modular Web Component Engine — Vicharanashala",
      summary:
        "Virtual Internship at Vicharanashala (IIT Ropar, March 2026 – Present), engineering scalable modular web components with a focus on high-performance frontend architecture.",
      bullets: [
        "Engineered reusable web components in TypeScript and JavaScript using modular design patterns.",
        "Applied Meta Programming and Functional Architecture principles to reduce code redundancy by 25%.",
        "Optimized client-side rendering performance and debugged complex logic flows in virtual sprint cycles."
      ],
      stack: ["TypeScript", "JavaScript", "Meta Programming", "Functional Architecture"],
      github: null
    },
    ecell: {
      file: "NEC_2025_DESIGN_OPS.md",
      tag: "E-Cell, IIT Bombay",
      title: "NEC 2025 Visual Design & Ops System",
      summary:
        "Visual Designer role at E-Cell, IIT Bombay (December 2025) & Finalist at NEC 2025 — leading a cross-functional team of designers and managers to execute entrepreneurship initiatives.",
      bullets: [
        "Founded and led a cross-functional team of designers and managers for NEC 2025.",
        "Implemented structured project management frameworks aligning cross-department vision with 100% milestone delivery.",
        "Directed recruitment and onboarding for technical and creative roles to optimize team workflows."
      ],
      stack: ["Visual Design", "Leadership", "Project Management", "Onboarding"],
      github: null
    }
  };

  const caseModal = document.getElementById("caseModal");
  const modalFile = document.getElementById("modalFile");
  const modalTag = document.getElementById("modalTag");
  const modalTitle = document.getElementById("modalTitle");
  const modalSummary = document.getElementById("modalSummary");
  const modalBullets = document.getElementById("modalBullets");
  const modalStack = document.getElementById("modalStack");
  const modalFooter = document.getElementById("modalFooter");
  const modalClose = document.getElementById("modalClose");

  function openCaseModal(projectId) {
    const data = PROJECTS[projectId];
    if (!data) return;

    modalFile.textContent = data.file;
    modalTag.textContent = data.tag;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;

    modalBullets.innerHTML = "";
    data.bullets.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      modalBullets.appendChild(li);
    });

    modalStack.innerHTML = "";
    data.stack.forEach((tech) => {
      const span = document.createElement("span");
      span.className = "chip";
      span.textContent = tech;
      modalStack.appendChild(span);
    });

    modalFooter.innerHTML = "";
    if (data.github) {
      const a = document.createElement("a");
      a.href = data.github;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.className = "pixel-btn pixel-btn-primary";
      a.textContent = "Open GitHub Profile ↗";
      modalFooter.appendChild(a);
    }

    caseModal.hidden = false;
    modalClose.focus();
    playTone(587.33, 0.08);
  }

  function closeCaseModal() {
    caseModal.hidden = true;
    playTone(392, 0.06);
  }

  document.querySelectorAll(".open-case-btn").forEach((btn) => {
    btn.addEventListener("click", () => openCaseModal(btn.dataset.project));
  });

  modalClose.addEventListener("click", closeCaseModal);
  caseModal.addEventListener("click", (e) => {
    if (e.target === caseModal) closeCaseModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !caseModal.hidden) closeCaseModal();
  });

  // Project filtering
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      projectCards.forEach((card) => {
        const categories = (card.dataset.category || "").split(" ");
        const match = filter === "all" || categories.includes(filter);
        card.classList.toggle("is-hidden", !match);
      });
      playTone(493.88, 0.05);
    });
  });

  // --------------------------------------------------------------------------
  // 4. Interactive Pixel Room Canvas + Hotspots
  // --------------------------------------------------------------------------
  const roomCanvas = document.getElementById("pixelRoomCanvas");
  const roomCtx = roomCanvas.getContext("2d");
  const roomCoords = document.getElementById("roomCoords");
  const roomStage = document.getElementById("roomStage");
  const lampToggle = document.getElementById("lampToggle");
  const roomDialogue = document.getElementById("roomDialogue");
  const dialogueText = document.getElementById("dialogueText");

  let lampOn = true;
  let roomTick = 0;
  let dialogIndex = 0;
  let dialogTimer = null;

  const DIALOG_LINES = [
    "Hey! Click the left blue screen for BharatQR or the right screen for Flight RDBMS!",
    "Currently interning at Vicharanashala (IIT Ropar) — building modular TypeScript UI.",
    "Scroll down to the Arcade Cabinet to try beating my Bug Blaster high score!",
    "NEC 2025 & India Innovates Hackathon 2026 Finalist — check out the trophy shelf!"
  ];

  lampToggle.addEventListener("click", () => {
    lampOn = !lampOn;
    lampToggle.textContent = lampOn ? "LAMP: ON" : "LAMP: OFF";
    playTone(lampOn ? 659.25 : 329.63, 0.07);
  });

  roomStage.addEventListener("mousemove", (e) => {
    const rect = roomStage.getBoundingClientRect();
    const x = Math.max(0, Math.min(480, Math.round(((e.clientX - rect.left) / rect.width) * 480)));
    const y = Math.max(0, Math.min(340, Math.round(((e.clientY - rect.top) / rect.height) * 340)));
    roomCoords.textContent = `X:${String(x).padStart(3, "0")} Y:${String(y).padStart(3, "0")}`;
  });

  document.querySelectorAll(".room-hotspot").forEach((hs) => {
    hs.addEventListener("click", () => {
      const action = hs.dataset.action;
      if (action === "project") {
        openCaseModal(hs.dataset.project);
      } else if (action === "scroll") {
        playTone(523.25, 0.08);
        document.querySelector(hs.dataset.target)?.scrollIntoView({ behavior: "smooth" });
      } else if (action === "dialog") {
        playTone(622.25, 0.07);
        dialogueText.textContent = DIALOG_LINES[dialogIndex % DIALOG_LINES.length];
        dialogIndex += 1;
        roomDialogue.hidden = false;
        clearTimeout(dialogTimer);
        dialogTimer = setTimeout(() => {
          roomDialogue.hidden = true;
        }, 4500);
      }
    });
  });

  function px(ctx, x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  function drawPixelRoom() {
    const c = roomCtx;
    roomTick += 1;

    // Back wall & floor
    px(c, 0, 0, 480, 245, lampOn ? "#101932" : "#090e1c");
    px(c, 0, 245, 480, 95, lampOn ? "#18223d" : "#0e1529");
    px(c, 0, 243, 480, 4, "#2a3a63");

    // Floor grid tiles
    c.fillStyle = "rgba(56, 189, 248, 0.06)";
    for (let gx = 0; gx < 480; gx += 32) {
      c.fillRect(gx, 247, 1, 93);
    }
    for (let gy = 265; gy < 340; gy += 22) {
      c.fillRect(0, gy, 480, 1);
    }

    // Night Sky Window (left wall)
    px(c, 18, 92, 74, 102, "#2a3a63");
    px(c, 24, 98, 62, 90, "#071024");
    // Stars twinkling
    const starAlpha = 0.5 + 0.5 * Math.sin(roomTick * 0.06);
    c.fillStyle = `rgba(224, 242, 254, ${starAlpha.toFixed(2)})`;
    c.fillRect(34, 114, 3, 3);
    c.fillRect(68, 126, 2, 2);
    c.fillRect(46, 152, 2, 2);
    c.fillRect(72, 166, 3, 3);
    // Crescent moon
    px(c, 64, 108, 10, 10, "#fde68a");
    px(c, 67, 108, 7, 7, "#071024");
    // Window crossbars
    px(c, 54, 98, 3, 90, "#2a3a63");
    px(c, 24, 142, 62, 3, "#2a3a63");

    // Trophy Shelf (top left-center)
    px(c, 48, 86, 108, 8, "#4b382a");
    px(c, 52, 94, 6, 6, "#2c2018");
    px(c, 144, 94, 6, 6, "#2c2018");
    // Gold trophies (NEC 2025 & Hackathon)
    px(c, 62, 64, 14, 14, "#fbbf24");
    px(c, 66, 78, 6, 6, "#d97706");
    px(c, 63, 82, 12, 4, "#f59e0b");
    px(c, 92, 68, 12, 10, "#38bdf8");
    px(c, 96, 78, 4, 4, "#0284c7");
    px(c, 93, 82, 10, 4, "#7dd3fc");
    // Books
    px(c, 120, 62, 7, 24, "#ef4444");
    px(c, 128, 66, 7, 20, "#34d399");
    px(c, 136, 60, 8, 26, "#a78bfa");

    // Wall Poster (center-right)
    px(c, 212, 40, 84, 52, "#1c2848");
    px(c, 216, 44, 76, 44, "#0b142a");
    px(c, 224, 54, 24, 4, "#38bdf8");
    px(c, 224, 64, 52, 4, "#34d399");
    px(c, 224, 74, 38, 4, "#fbbf24");

    // Warm Desk Lamp Glow if lampOn
    if (lampOn) {
      const grad = c.createRadialGradient(132, 148, 8, 140, 175, 130);
      grad.addColorStop(0, "rgba(251, 191, 36, 0.22)");
      grad.addColorStop(1, "rgba(251, 191, 36, 0)");
      c.fillStyle = grad;
      c.fillRect(40, 60, 260, 210);
    }

    // Desk
    px(c, 106, 192, 214, 12, "#3f2e21");
    px(c, 106, 204, 214, 4, "#291d14");
    px(c, 116, 208, 12, 62, "#241911");
    px(c, 298, 208, 12, 62, "#241911");

    // Desk Lamp (left side of desk)
    px(c, 114, 184, 16, 8, "#64748b");
    px(c, 120, 152, 4, 32, "#94a3b8");
    px(c, 116, 144, 18, 10, lampOn ? "#fbbf24" : "#475569");

    // LEFT BLUE MONITOR (BharatQR)
    px(c, 134, 132, 74, 50, "#1e293b");
    px(c, 138, 136, 66, 40, "#1459e8");
    px(c, 167, 182, 8, 10, "#334155");
    px(c, 157, 190, 28, 3, "#475569");
    // Animated blue screen UI (QR + status lines)
    px(c, 144, 142, 18, 18, "#e0f2fe");
    px(c, 147, 145, 4, 4, "#1459e8");
    px(c, 155, 145, 4, 4, "#1459e8");
    px(c, 147, 153, 4, 4, "#1459e8");
    px(c, 168, 144, 28, 4, "#7dd3fc");
    px(c, 168, 152, 22, 4, "#34d399");
    const barW = 14 + Math.round(10 * Math.abs(Math.sin(roomTick * 0.05)));
    px(c, 144, 166, barW, 4, "#fde68a");

    // RIGHT BLUE MONITOR (Flight RDBMS)
    px(c, 220, 126, 78, 54, "#1e293b");
    px(c, 224, 130, 70, 44, "#1d4ed8");
    px(c, 255, 180, 8, 12, "#334155");
    px(c, 245, 190, 28, 3, "#475569");
    // Animated scrolling code/table lines
    const lineOffset = Math.floor((roomTick / 16) % 4);
    for (let i = 0; i < 4; i++) {
      const ly = 137 + i * 8;
      const lw = ((i + lineOffset) % 3) * 12 + 24;
      px(c, 231, ly, lw, 4, i === 0 ? "#fbbf24" : "#93c5fd");
    }

    // Coffee Mug with animated steam
    px(c, 300, 180, 11, 12, "#e2e8f0");
    px(c, 311, 183, 3, 6, "#cbd5e1");
    const steamY = (roomTick % 36) / 6;
    c.fillStyle = "rgba(226, 232, 240, 0.55)";
    c.fillRect(303, 174 - steamY, 2, 4);
    c.fillRect(307, 172 - ((steamY + 3) % 6), 2, 4);

    // Pixel Avatar of Harshit (center-front of desk)
    const bob = Math.sin(roomTick * 0.08) > 0.4 ? 1 : 0;
    const ax = 194;
    const ay = 186 + bob;
    // Chair back
    px(c, ax - 4, ay + 14, 38, 36, "#1e293b");
    px(c, ax, ay + 18, 30, 28, "#2e7bff");
    // Head & Hair
    px(c, ax + 5, ay - 8, 20, 20, "#f1c27d");
    px(c, ax + 3, ay - 12, 24, 8, "#1e1b2e");
    px(c, ax + 3, ay - 6, 4, 6, "#1e1b2e");
    // Eyes (blink periodically)
    const blink = roomTick % 140 > 134;
    px(c, ax + 9, ay + 1, 3, blink ? 1 : 3, "#0f172a");
    px(c, ax + 18, ay + 1, 3, blink ? 1 : 3, "#0f172a");
    // Hoodie torso
    px(c, ax + 2, ay + 12, 26, 24, "#2563eb");
    px(c, ax + 10, ay + 14, 10, 12, "#38bdf8");
    // Chair base
    px(c, ax + 13, ay + 50, 4, 18, "#64748b");
    px(c, ax + 5, ay + 66, 20, 4, "#475569");

    // ARCADE CABINET (right side)
    px(c, 358, 114, 78, 134, "#1e293b");
    px(c, 362, 118, 70, 20, "#2e7bff");
    px(c, 370, 124, 54, 8, "#fde68a"); // Marquee banner
    // Arcade CRT screen
    px(c, 366, 144, 62, 46, "#060b18");
    const shipX = 376 + Math.round(18 + 16 * Math.sin(roomTick * 0.08));
    px(c, shipX, 178, 10, 6, "#34d399");
    px(c, 380, 154 + ((roomTick >> 2) % 18), 6, 6, "#f87171");
    px(c, 408, 152 + (((roomTick >> 2) + 9) % 18), 6, 6, "#38bdf8");
    // Joystick & buttons deck
    px(c, 354, 192, 86, 14, "#334155");
    px(c, 372, 186, 4, 8, "#ef4444");
    px(c, 370, 184, 8, 4, "#f87171");
    px(c, 402, 194, 6, 4, "#38bdf8");
    px(c, 412, 194, 6, 4, "#fbbf24");
    // Coin door
    px(c, 384, 214, 26, 24, "#0f172a");
    px(c, 391, 220, 4, 8, "#fbbf24");

    requestAnimationFrame(drawPixelRoom);
  }
  drawPixelRoom();

  // Mini Pixel Avatar in About Section
  const miniCanvas = document.getElementById("avatarMiniCanvas");
  if (miniCanvas) {
    const mc = miniCanvas.getContext("2d");
    px(mc, 0, 0, 72, 72, "#0b142a");
    // Grid backdrop
    px(mc, 8, 8, 56, 56, "#132245");
    // Shoulders / hoodie
    px(mc, 16, 48, 40, 24, "#2563eb");
    px(mc, 28, 50, 16, 22, "#38bdf8");
    // Head
    px(mc, 22, 18, 28, 28, "#f1c27d");
    // Hair
    px(mc, 20, 12, 32, 10, "#1e1b2e");
    px(mc, 20, 18, 5, 10, "#1e1b2e");
    px(mc, 47, 18, 5, 8, "#1e1b2e");
    // Glasses / Eyes
    px(mc, 26, 28, 8, 6, "#0f172a");
    px(mc, 38, 28, 8, 6, "#0f172a");
    px(mc, 34, 30, 4, 2, "#0f172a");
    px(mc, 29, 30, 2, 2, "#7dd3fc");
    px(mc, 41, 30, 2, 2, "#7dd3fc");
    // Smile
    px(mc, 31, 39, 10, 3, "#92400e");
  }

  // --------------------------------------------------------------------------
  // 5. Playable 8-Bit Mini-Game: BUG BLASTER (Catch Commits, Dodge Bugs)
  // --------------------------------------------------------------------------
  const gameCanvas = document.getElementById("gameCanvas");
  const gCtx = gameCanvas.getContext("2d");
  const gameOverlay = document.getElementById("gameOverlay");
  const gameOverlayTitle = document.getElementById("gameOverlayTitle");
  const gameOverlaySub = document.getElementById("gameOverlaySub");
  const startGameBtn = document.getElementById("startGameBtn");
  const gameScoreEl = document.getElementById("gameScore");
  const gameLivesEl = document.getElementById("gameLives");
  const highScoreEl = document.getElementById("highScore");
  const btnLeft = document.getElementById("btnLeft");
  const btnRight = document.getElementById("btnRight");

  const HI_KEY = "harshit_portfolio_hiscore";
  let highScore = Number(localStorage.getItem(HI_KEY) || 0);
  highScoreEl.textContent = String(highScore).padStart(3, "0");

  const gameState = {
    running: false,
    score: 0,
    lives: 3,
    playerX: 196,
    playerW: 48,
    playerH: 14,
    keys: { left: false, right: false },
    items: [],
    spawnTimer: 0,
    lastTime: 0
  };

  function resetGame() {
    gameState.running = true;
    gameState.score = 0;
    gameState.lives = 3;
    gameState.playerX = 196;
    gameState.items = [];
    gameState.spawnTimer = 0;
    gameState.lastTime = performance.now();
    gameScoreEl.textContent = "0";
    gameLivesEl.textContent = "3";
    gameOverlay.hidden = true;
    playTone(523.25, 0.09);
    requestAnimationFrame(gameLoop);
  }

  function endGame() {
    gameState.running = false;
    if (gameState.score > highScore) {
      highScore = gameState.score;
      localStorage.setItem(HI_KEY, String(highScore));
      highScoreEl.textContent = String(highScore).padStart(3, "0");
    }
    gameOverlayTitle.textContent = `GAME OVER // SCORE: ${gameState.score}`;
    gameOverlaySub.textContent =
      gameState.score >= highScore && gameState.score > 0
        ? "New High Score! Ready for another sprint?"
        : "Watch out for those red runtime bugs!";
    startGameBtn.textContent = "PLAY AGAIN";
    gameOverlay.hidden = false;
    playTone(196, 0.2, "sawtooth", 0.05);
  }

  function spawnItem() {
    const roll = Math.random();
    let kind = "commit"; // +10 blue
    if (roll < 0.34) kind = "bug"; // -1 life red
    else if (roll > 0.88) kind = "gold"; // +25 amber
    gameState.items.push({
      x: 16 + Math.random() * (gameCanvas.width - 36),
      y: -16,
      size: 16,
      speed: 95 + Math.min(130, gameState.score * 0.45) + Math.random() * 40,
      kind
    });
  }

  function gameLoop(now) {
    if (!gameState.running) return;
    const dt = Math.min(0.05, (now - gameState.lastTime) / 1000);
    gameState.lastTime = now;

    // Move player
    const moveSpeed = 270;
    if (gameState.keys.left) gameState.playerX -= moveSpeed * dt;
    if (gameState.keys.right) gameState.playerX += moveSpeed * dt;
    gameState.playerX = Math.max(8, Math.min(gameCanvas.width - gameState.playerW - 8, gameState.playerX));

    // Spawn falling items
    gameState.spawnTimer += dt;
    const interval = Math.max(0.32, 0.85 - gameState.score * 0.002);
    if (gameState.spawnTimer >= interval) {
      gameState.spawnTimer = 0;
      spawnItem();
    }

    // Update items & collisions
    const playerY = gameCanvas.height - 26;
    for (let i = gameState.items.length - 1; i >= 0; i--) {
      const it = gameState.items[i];
      it.y += it.speed * dt;

      const hitX = it.x < gameState.playerX + gameState.playerW && it.x + it.size > gameState.playerX;
      const hitY = it.y + it.size >= playerY && it.y <= playerY + gameState.playerH;

      if (hitX && hitY) {
        if (it.kind === "bug") {
          gameState.lives -= 1;
          gameLivesEl.textContent = String(gameState.lives);
          playTone(150, 0.14, "sawtooth", 0.05);
          if (gameState.lives <= 0) {
            endGame();
            return;
          }
        } else {
          const pts = it.kind === "gold" ? 25 : 10;
          gameState.score += pts;
          gameScoreEl.textContent = String(gameState.score);
          playTone(it.kind === "gold" ? 880 : 659.25, 0.07);
        }
        gameState.items.splice(i, 1);
        continue;
      }

      if (it.y > gameCanvas.height + 20) {
        gameState.items.splice(i, 1);
      }
    }

    // Render frame
    gCtx.fillStyle = "#050914";
    gCtx.fillRect(0, 0, gameCanvas.width, gameCanvas.height);

    // Subtle grid
    gCtx.fillStyle = "rgba(46, 123, 255, 0.08)";
    for (let x = 0; x < gameCanvas.width; x += 28) gCtx.fillRect(x, 0, 1, gameCanvas.height);
    for (let y = 0; y < gameCanvas.height; y += 28) gCtx.fillRect(0, y, gameCanvas.width, 1);

    // Draw falling items
    gameState.items.forEach((it) => {
      if (it.kind === "bug") {
        gCtx.fillStyle = "#f87171";
        gCtx.fillRect(it.x, it.y + 2, it.size, it.size - 4);
        gCtx.fillStyle = "#050914";
        gCtx.fillRect(it.x + 3, it.y + 5, 3, 3);
        gCtx.fillRect(it.x + 10, it.y + 5, 3, 3);
      } else if (it.kind === "gold") {
        gCtx.fillStyle = "#fbbf24";
        gCtx.fillRect(it.x, it.y, it.size, it.size);
        gCtx.fillStyle = "#fef3c7";
        gCtx.fillRect(it.x + 4, it.y + 4, 8, 8);
      } else {
        gCtx.fillStyle = "#38bdf8";
        gCtx.fillRect(it.x, it.y, it.size, it.size);
        gCtx.fillStyle = "#e0f2fe";
        gCtx.fillRect(it.x + 4, it.y + 4, 8, 8);
      }
    });

    // Draw player paddle (dev terminal)
    gCtx.fillStyle = "#2e7bff";
    gCtx.fillRect(gameState.playerX, playerY, gameState.playerW, gameState.playerH);
    gCtx.fillStyle = "#7dd3fc";
    gCtx.fillRect(gameState.playerX + 4, playerY + 3, gameState.playerW - 8, 4);

    requestAnimationFrame(gameLoop);
  }

  startGameBtn.addEventListener("click", resetGame);

  window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") gameState.keys.left = true;
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") gameState.keys.right = true;
  });
  window.addEventListener("keyup", (e) => {
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") gameState.keys.left = false;
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") gameState.keys.right = false;
  });

  function bindTouchHold(el, dirKey) {
    const start = (e) => {
      e.preventDefault();
      gameState.keys[dirKey] = true;
    };
    const stop = () => {
      gameState.keys[dirKey] = false;
    };
    el.addEventListener("pointerdown", start);
    el.addEventListener("pointerup", stop);
    el.addEventListener("pointerleave", stop);
    el.addEventListener("pointercancel", stop);
  }
  bindTouchHold(btnLeft, "left");
  bindTouchHold(btnRight, "right");

  // --------------------------------------------------------------------------
  // 6. Interactive Terminal (HARSHIT_SH)
  // --------------------------------------------------------------------------
  const terminalOutput = document.getElementById("terminalOutput");
  const terminalForm = document.getElementById("terminalForm");
  const terminalInput = document.getElementById("terminalInput");

  const CLI_RESPONSES = {
    help: "Commands: whoami, skills, projects, exp, certs, contact, clear",
    whoami: "Harshit Choudhary | B.Tech CSE (IIST, 2024-2028) | CGPA: 7.5",
    skills: "Java (Expert), TypeScript, JS, Python, SQL, React, Node.js, Spring, JDBC, Firebase",
    projects: "1) BharatQR (TS/React/Node/Firebase)  2) Flight Management System (Java/JDBC/MySQL)",
    exp: "Vicharanashala IIT Ropar (Mar 2026-Present) | E-Cell IIT Bombay Visual Designer (Dec 2025)",
    certs: "Oracle AI, Amazon Developer, Deloitte Virtual Internship, Udemy Java | Finalist: NEC 2025 & IIH 2026",
    contact: "Email: harshit.choudhary0715@gmail.com | GitHub: github.com/justnothing-h | +91 6299708536"
  };

  function appendTermLine(text, className = "") {
    const div = document.createElement("div");
    div.className = `term-line ${className}`.trim();
    div.textContent = text;
    terminalOutput.appendChild(div);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  terminalForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const raw = terminalInput.value.trim();
    if (!raw) return;
    const cmd = raw.toLowerCase();

    const cmdLine = document.createElement("div");
    cmdLine.className = "term-line";
    cmdLine.innerHTML = `<span class="term-prompt">harshit@dev:~$</span> `;
    cmdLine.appendChild(document.createTextNode(raw));
    terminalOutput.appendChild(cmdLine);

    if (cmd === "clear") {
      terminalOutput.innerHTML = "";
    } else if (CLI_RESPONSES[cmd]) {
      appendTermLine(CLI_RESPONSES[cmd], "term-muted");
    } else {
      appendTermLine(`Command not found: '${raw}'. Type 'help' for available commands.`, "term-muted");
    }

    terminalInput.value = "";
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
    playTone(554.37, 0.05);
  });

  // --------------------------------------------------------------------------
  // 7. BharatQR Deterministic Pixel Matrix Generator
  // --------------------------------------------------------------------------
  const qrCanvas = document.getElementById("qrCanvas");
  const qrCtx = qrCanvas.getContext("2d");
  const qrSeedInput = document.getElementById("qrSeedInput");

  function renderPixelQR(seed) {
    const grid = 15;
    const cell = qrCanvas.width / grid;
    qrCtx.fillStyle = "#060a14";
    qrCtx.fillRect(0, 0, qrCanvas.width, qrCanvas.height);

    // Deterministic hash from seed string
    let h = 2166136261;
    for (let i = 0; i < seed.length; i++) {
      h ^= seed.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }

    function drawFinder(ox, oy) {
      qrCtx.fillStyle = "#38bdf8";
      qrCtx.fillRect(ox * cell, oy * cell, 4 * cell, 4 * cell);
      qrCtx.fillStyle = "#060a14";
      qrCtx.fillRect((ox + 1) * cell, (oy + 1) * cell, 2 * cell, 2 * cell);
      qrCtx.fillStyle = "#34d399";
      qrCtx.fillRect((ox + 1.4) * cell, (oy + 1.4) * cell, 1.2 * cell, 1.2 * cell);
    }

    for (let y = 1; y < grid - 1; y++) {
      for (let x = 1; x < grid - 1; x++) {
        const inFinder =
          (x < 5 && y < 5) ||
          (x > grid - 6 && y < 5) ||
          (x < 5 && y > grid - 6);
        if (inFinder) continue;

        h ^= (x * 73856093) ^ (y * 19349663);
        h = Math.imul(h, 16777619);
        if ((h >>> 0) % 2 === 0) {
          qrCtx.fillStyle = (h >>> 1) % 7 === 0 ? "#34d399" : "#e0f2fe";
          qrCtx.fillRect(x * cell, y * cell, cell, cell);
        }
      }
    }

    drawFinder(1, 1);
    drawFinder(grid - 5, 1);
    drawFinder(1, grid - 5);
  }

  qrSeedInput.addEventListener("input", (e) => renderPixelQR(e.target.value || "bharatqr"));
  document.querySelectorAll(".qr-preset").forEach((btn) => {
    btn.addEventListener("click", () => {
      qrSeedInput.value = btn.dataset.seed;
      renderPixelQR(btn.dataset.seed);
      playTone(698.46, 0.05);
    });
  });
  renderPixelQR(qrSeedInput.value);

  // --------------------------------------------------------------------------
  // 8. Copy Email Action
  // --------------------------------------------------------------------------
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const copyFeedback = document.getElementById("copyFeedback");
  const EMAIL = "harshit.choudhary0715@gmail.com";

  copyEmailBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      copyFeedback.textContent = "Copied harshit.choudhary0715@gmail.com to clipboard!";
    } catch {
      copyFeedback.textContent = `Email: ${EMAIL}`;
    }
    playTone(783.99, 0.08);
    setTimeout(() => {
      copyFeedback.textContent = "";
    }, 3500);
  });
})();
