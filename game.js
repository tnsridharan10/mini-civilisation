(() => {
  "use strict";

  const canvas = document.querySelector("#game-canvas");
  const startButton = document.querySelector("#start-button");
  const restartButton = document.querySelector("#restart-button");
  const settlementStatus = document.querySelector("#settlement-status span:last-child");
  const worldStatus = document.querySelector("#world-status");
  const levelTitle = document.querySelector("#level-title");
  const levelList = document.querySelector("#level-list");
  const scoreValue = document.querySelector("#score-value");
  const currentLevelLabel = document.querySelector(".live-indicator");
  const levelProgress = document.querySelector("#level-progress");
  const levelProgressFill = document.querySelector("#level-progress-fill");
  const levelCount = document.querySelector("#level-count");
  const resourceValues = {
    food: document.querySelector("#food-value"),
    wood: document.querySelector("#wood-value"),
    stone: document.querySelector("#stone-value")
  };
  const context = canvas.getContext("2d");

  const world = { width: 1000, height: 680 };
  const initialResources = { food: 120, wood: 80, stone: 60 };
  const levels = [
    { number: 1, title: "Beginner Civilization", lockedText: "Available now" },
    { number: 2, title: "Growing Settlement", lockedText: "Complete Level 1 first" },
    { number: 3, title: "Emerging Society", lockedText: "Locked" },
    { number: 4, title: "Thriving Civilization", lockedText: "Locked" },
    { number: 5, title: "Grand Civilization", lockedText: "Locked" }
  ];
  const state = {
    started: false,
    currentLevel: 1,
    score: 0,
    resources: { ...initialResources },
    animationFrame: 0,
    lastTime: 0
  };
  const trees = [
    [86, 112, 1.05], [166, 209, 0.8], [244, 110, 0.75], [348, 170, 0.82],
    [845, 111, 1.03], [918, 224, 0.86], [778, 206, 0.75], [911, 431, 1.02],
    [795, 516, 0.88], [152, 523, 1.1], [66, 409, 0.82], [298, 543, 0.72],
    [704, 91, 0.62], [386, 534, 0.62], [585, 112, 0.6], [951, 328, 0.7]
  ];
  const rocks = [[291, 294, 1], [731, 336, 0.9], [244, 440, 0.75], [671, 516, 0.8], [884, 292, 0.65]];
  const flowers = [
    [126, 313, "#f1d98b"], [194, 371, "#f2e8bc"], [342, 324, "#eccb7d"],
    [833, 385, "#e8d18c"], [773, 276, "#f4e8b7"], [605, 538, "#e7d18d"],
    [489, 139, "#e9d596"], [400, 424, "#f3e7ae"], [565, 441, "#f3d986"]
  ];

  function renderLevelTitle() {
    const level = levels.find((entry) => entry.number === state.currentLevel);
    if (!level) return;

    const titleWords = level.title.toUpperCase().split(" ");
    const dash = document.createElement("span");
    dash.textContent = "—";
    levelTitle.replaceChildren(
      document.createTextNode(`LEVEL ${level.number} `),
      dash,
      document.createElement("br"),
      document.createTextNode(titleWords[0]),
      document.createElement("br"),
      document.createTextNode(titleWords.slice(1).join(" "))
    );
    currentLevelLabel.textContent = `●  LEVEL ${level.number}`;
    levelProgress.setAttribute("aria-label", `Level ${level.number} of ${levels.length}`);
    levelProgressFill.style.width = `${(state.currentLevel / levels.length) * 100}%`;
    const separator = document.createElement("span");
    separator.textContent = "/";
    levelCount.replaceChildren(
      document.createTextNode(String(state.currentLevel).padStart(2, "0") + " "),
      separator,
      document.createTextNode(` ${String(levels.length).padStart(2, "0")}`)
    );
  }

  function renderLevelPath() {
    const items = levels.map((level) => {
      const isCurrent = level.number === state.currentLevel;
      const isCompleted = level.number < state.currentLevel;
      const item = document.createElement("li");
      item.className = `level-item${isCurrent ? " current-level" : ""}${isCompleted ? " completed-level" : ""}${!isCurrent && !isCompleted ? " locked-level" : ""}`;

      const node = document.createElement("span");
      node.className = "level-node";
      node.textContent = String(level.number);

      const details = document.createElement("span");
      const title = document.createElement("strong");
      title.textContent = level.title;
      const description = document.createElement("small");
      description.textContent = isCurrent ? "Available now" : isCompleted ? "Completed" : level.lockedText;
      details.append(title, description);

      const status = document.createElement("span");
      if (isCurrent) {
        status.className = "level-state";
        status.textContent = "NOW";
      } else if (isCompleted) {
        status.className = "level-state";
        status.textContent = "DONE";
      } else {
        status.className = "level-lock";
        status.setAttribute("aria-label", "Locked");
        status.textContent = "⌑";
      }

      item.append(node, details, status);
      return item;
    });

    levelList.replaceChildren(...items);
  }

  function renderGameState() {
    scoreValue.textContent = String(state.score);
    Object.entries(state.resources).forEach(([resource, amount]) => {
      resourceValues[resource].textContent = String(amount);
    });
    renderLevelTitle();
    renderLevelPath();
  }

  function resizeCanvas() {
    const bounds = canvas.getBoundingClientRect();
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(bounds.width * pixelRatio);
    canvas.height = Math.round(bounds.height * pixelRatio);
    context.setTransform(pixelRatio * bounds.width / world.width, 0, 0, pixelRatio * bounds.height / world.height, 0, 0);
    drawWorld(state.lastTime);
  }

  function roundedRect(x, y, width, height, radius, fill) {
    context.fillStyle = fill;
    context.beginPath();
    context.roundRect(x, y, width, height, radius);
    context.fill();
  }

  function drawTree(x, y, scale, time) {
    const sway = Math.sin(time / 1600 + x) * 1.7;
    context.save();
    context.translate(x, y);
    context.scale(scale, scale);
    context.fillStyle = "rgba(25, 50, 29, 0.2)";
    context.beginPath();
    context.ellipse(6, 12, 28, 12, -0.2, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#79583a";
    roundedRect(-3, -19, 7, 27, 3, "#79583a");
    const canopy = [[0, -39, 20, "#347047"], [-12, -28, 15, "#3d814e"], [12, -27, 15, "#468958"], [0, -20, 16, "#4b8d55"]];
    canopy.forEach(([cx, cy, radius, color], index) => {
      context.fillStyle = color;
      context.beginPath();
      context.arc(cx + (index === 0 ? sway : sway * 0.65), cy, radius, 0, Math.PI * 2);
      context.fill();
    });
    context.restore();
  }

  function drawRock(x, y, scale) {
    context.save();
    context.translate(x, y);
    context.scale(scale, scale);
    context.fillStyle = "rgba(26, 42, 31, 0.2)";
    context.beginPath();
    context.ellipse(3, 5, 22, 9, 0, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#a9aa91";
    context.beginPath();
    context.moveTo(-20, 0);
    context.lineTo(-14, -12);
    context.lineTo(-1, -17);
    context.lineTo(13, -11);
    context.lineTo(21, 0);
    context.lineTo(13, 7);
    context.lineTo(-13, 7);
    context.closePath();
    context.fill();
    context.fillStyle = "rgba(239, 230, 187, 0.38)";
    context.beginPath();
    context.moveTo(-13, -10);
    context.lineTo(-1, -15);
    context.lineTo(5, -10);
    context.lineTo(-2, -8);
    context.closePath();
    context.fill();
    context.restore();
  }

  function drawHut(x, y, scale, roofColor) {
    context.save();
    context.translate(x, y);
    context.scale(scale, scale);
    context.fillStyle = "rgba(36, 47, 28, 0.22)";
    context.beginPath();
    context.ellipse(2, 8, 41, 12, 0, 0, Math.PI * 2);
    context.fill();
    roundedRect(-27, -29, 54, 35, 3, "#d4bd86");
    context.fillStyle = roofColor;
    context.beginPath();
    context.moveTo(-35, -27);
    context.lineTo(0, -54);
    context.lineTo(35, -27);
    context.closePath();
    context.fill();
    roundedRect(-7, -17, 14, 23, 2, "#6d5135");
    context.fillStyle = "rgba(255, 242, 188, 0.45)";
    context.fillRect(-21, -19, 8, 8);
    context.restore();
  }

  function drawWorld(time) {
    const ctx = context;
    ctx.clearRect(0, 0, world.width, world.height);

    const grass = ctx.createLinearGradient(0, 0, 900, 680);
    grass.addColorStop(0, "#729b55");
    grass.addColorStop(0.52, "#82a85c");
    grass.addColorStop(1, "#668e4d");
    ctx.fillStyle = grass;
    ctx.fillRect(0, 0, world.width, world.height);

    ctx.fillStyle = "rgba(199, 207, 123, 0.10)";
    ctx.beginPath();
    ctx.ellipse(510, 346, 285, 219, -0.06, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(231, 220, 157, 0.38)";
    ctx.beginPath();
    ctx.ellipse(501, 367, 205, 145, -0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(197, 181, 120, 0.35)";
    ctx.beginPath();
    ctx.ellipse(501, 367, 170, 117, -0.08, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.globalAlpha = 0.16;
    for (let i = 0; i < 68; i += 1) {
      const x = (i * 127 + 41) % world.width;
      const y = (i * 83 + 29) % world.height;
      ctx.fillStyle = i % 2 ? "#294f37" : "#e4d994";
      ctx.beginPath();
      ctx.ellipse(x, y, 2 + (i % 3), 1.2, (i % 5) * 0.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    flowers.forEach(([x, y, color]) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, 2.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(239, 235, 190, 0.65)";
      ctx.beginPath();
      ctx.arc(x + 4, y + 3, 1.5, 0, Math.PI * 2);
      ctx.fill();
    });

    trees.slice(0, 8).forEach(([x, y, scale]) => drawTree(x, y, scale, time));
    rocks.forEach(([x, y, scale]) => drawRock(x, y, scale));

    ctx.fillStyle = "rgba(104, 121, 69, 0.34)";
    ctx.beginPath();
    ctx.ellipse(500, 372, 71, 51, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(239, 221, 163, 0.68)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(500, 369, 38, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#b9824f";
    ctx.beginPath();
    ctx.arc(500, 370, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#e3c177";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(500, 376);
    ctx.lineTo(500, 363);
    ctx.moveTo(495, 371);
    ctx.lineTo(505, 371);
    ctx.stroke();

    drawHut(423, 304, 0.8, "#956542");
    drawHut(579, 303, 0.76, "#a27448");
    drawHut(425, 446, 0.72, "#926943");
    drawHut(578, 443, 0.78, "#a3774a");
    trees.slice(8).forEach(([x, y, scale]) => drawTree(x, y, scale, time));

    ctx.fillStyle = "rgba(31, 64, 40, 0.64)";
    ctx.font = "600 12px 'DM Sans', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("GATHERING PLACE", 500, 427);
    ctx.textAlign = "start";

    const vignette = ctx.createRadialGradient(500, 335, 175, 500, 335, 620);
    vignette.addColorStop(0, "rgba(19, 43, 26, 0)");
    vignette.addColorStop(1, "rgba(20, 46, 28, 0.23)");
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, world.width, world.height);
  }

  function animate(timestamp) {
    if (!state.started) return;
    if (timestamp - state.lastTime > 55) {
      state.lastTime = timestamp;
      drawWorld(timestamp);
    }
    state.animationFrame = window.requestAnimationFrame(animate);
  }

  function startGame() {
    if (state.started) return;
    state.started = true;
    startButton.innerHTML = '<span aria-hidden="true">✓</span> Civilization Started';
    startButton.disabled = true;
    startButton.setAttribute("aria-label", "Civilization started");
    settlementStatus.textContent = "Your civilization has begun";
    worldStatus.textContent = "Your story begins here";
    state.animationFrame = window.requestAnimationFrame(animate);
  }

  function restartGame() {
    state.started = false;
    window.cancelAnimationFrame(state.animationFrame);
    state.currentLevel = 1;
    state.score = 0;
    state.resources = { ...initialResources };
    startButton.innerHTML = '<span aria-hidden="true">▶</span> Start Game';
    startButton.disabled = false;
    startButton.removeAttribute("aria-label");
    settlementStatus.textContent = "Awaiting your first move";
    worldStatus.textContent = "A quiet valley awaits";
    state.lastTime = 0;
    renderGameState();
    drawWorld(0);
  }

  startButton.addEventListener("click", startGame);
  restartButton.addEventListener("click", restartGame);
  window.addEventListener("resize", resizeCanvas, { passive: true });

  if ("ResizeObserver" in window) {
    new ResizeObserver(resizeCanvas).observe(canvas);
  }
  renderGameState();
  resizeCanvas();
})();
