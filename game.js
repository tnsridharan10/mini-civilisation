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
  const playerMotionStatus = document.querySelector("#player-motion-status");
  const playerPosition = document.querySelector("#player-position");
  const crystalCount = document.querySelector("#crystal-count");
  const selectedObjectName = document.querySelector("#selected-object-name");
  const inventoryCount = document.querySelector("#inventory-count");
  const inventoryEmpty = document.querySelector("#inventory-empty");
  const inventoryList = document.querySelector("#inventory-list");
  const challengeTitle = document.querySelector("#challenge-title");
  const challengeStatus = document.querySelector("#challenge-status");
  const challengeGoal = document.querySelector("#challenge-goal");
  const challengeTimer = document.querySelector("#challenge-timer");
  const challengeProgressLabel = document.querySelector("#challenge-progress-label");
  const challengeBonusValue = document.querySelector("#challenge-bonus-value");
  const challengeTimeProgress = document.querySelector("#challenge-time-progress");
  const challengeTimeFill = document.querySelector("#challenge-time-fill");
  const challengeProgress = document.querySelector("#challenge-progress");
  const challengeProgressFill = document.querySelector("#challenge-progress-fill");
  const challengeMessage = document.querySelector("#challenge-message");
  const challengeResult = document.querySelector("#challenge-result");
  const challengeResultMessage = document.querySelector("#challenge-result-message");
  const challengeFinalScore = document.querySelector("#challenge-final-score");
  const challengeTotalScore = document.querySelector("#challenge-total-score");
  const retryChallengeButton = document.querySelector("#retry-challenge-button");
  const continueChallengeButton = document.querySelector("#continue-challenge-button");
  const challengePanel = document.querySelector(".challenge-panel");
  const challengeStartButton = document.querySelector("#challenge-start-button");
  const levelMeta = document.querySelector("#level-meta");
  const levelNotification = document.querySelector("#level-notification");
  const levelResult = document.querySelector("#level-result");
  const levelResultMessage = document.querySelector("#level-result-message");
  const levelFinalScore = document.querySelector("#level-final-score");
  const levelCollectedCount = document.querySelector("#level-collected-count");
  const nextLevelButton = document.querySelector("#next-level-button");
  const replayLevelButton = document.querySelector("#replay-level-button");
  const musicToggle = document.querySelector("#music-toggle");
  const effectsToggle = document.querySelector("#effects-toggle");
  const musicToggleState = document.querySelector("#music-toggle-state");
  const effectsToggleState = document.querySelector("#effects-toggle-state");
  const audioVolume = document.querySelector("#audio-volume");
  const audioVolumeValue = document.querySelector("#audio-volume-value");
  const audioStatus = document.querySelector("#audio-status");
  const resourceValues = {
    food: document.querySelector("#food-value"),
    wood: document.querySelector("#wood-value"),
    stone: document.querySelector("#stone-value")
  };
  const context = canvas.getContext("2d");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const world = { width: 1000, height: 680 };
  const playerRadius = 22;
  const playerSpeed = 230;
  const initialPlayerPosition = { x: 500, y: 500 };
  const saveKey = "mini-civilization-progress";
  const audioSaveKey = "mini-civilization-audio";
  const initialResources = { food: 120, wood: 80, stone: 60 };
  const levels = [
    { number: 1, title: "Beginner Civilization", difficulty: "Easy", target: 5 },
    { number: 2, title: "Growing Settlement", difficulty: "Easy", target: 7 },
    { number: 3, title: "Emerging Society", difficulty: "Normal", target: 9 },
    { number: 4, title: "Thriving Civilization", difficulty: "Normal", target: 11 },
    { number: 5, title: "Grand Civilization", difficulty: "Medium", target: 13 },
    { number: 6, title: "Crystal Confluence", difficulty: "Medium", target: 15 },
    { number: 7, title: "Geode Frontier", difficulty: "Hard", target: 18 },
    { number: 8, title: "Prismatic Basin", difficulty: "Hard", target: 21 },
    { number: 9, title: "Heart of the Valley", difficulty: "Expert", target: 23 },
    { number: 10, title: "Geode Pantograph", difficulty: "Expert", target: 25 }
  ];
  const challenges = [
    { number: 1, target: 5, seconds: 120, bonus: 50 },
    { number: 2, target: 10, seconds: 110, bonus: 75 },
    { number: 3, target: 15, seconds: 100, bonus: 100 },
    { number: 4, target: 20, seconds: 90, bonus: 150 },
    { number: 5, target: 25, seconds: 80, bonus: 200 }
  ];
  const challengeStatuses = ["ready", "active", "success", "expired", "complete"];
  const crystalTypes = [
    { id: "ruby", name: "Ruby Crystal", description: "A vivid red gem from warm, iron-rich stone.", rarity: "Uncommon", points: 10, bonus: 2, color: "#ec5366" },
    { id: "sapphire", name: "Sapphire Crystal", description: "A deep blue crystal formed in cool geode pockets.", rarity: "Rare", points: 12, bonus: 5, color: "#5b9cff" },
    { id: "emerald", name: "Emerald Crystal", description: "A bright green shard carrying the valley's natural energy.", rarity: "Uncommon", points: 10, bonus: 2, color: "#55d48b" },
    { id: "amethyst", name: "Amethyst Crystal", description: "A violet crystal prized for its clear faceted glow.", rarity: "Rare", points: 15, bonus: 5, color: "#b78cff" },
    { id: "diamond", name: "Diamond Crystal", description: "A brilliant, exceptionally rare crystal from the deepest seam.", rarity: "Legendary", points: 25, bonus: 15, color: "#d8f6ff" },
    { id: "legacy-amethyst", name: "Amethyst", description: "A purple crystal discovered in the original geode valley.", rarity: "Rare", points: 10, bonus: 0, color: "#b78cff" },
    { id: "legacy-rose-quartz", name: "Rose Quartz", description: "A soft pink mineral from the valley floor.", rarity: "Common", points: 10, bonus: 0, color: "#f08cbd" },
    { id: "legacy-citrine", name: "Citrine", description: "A golden stone warmed by the valley sun.", rarity: "Common", points: 10, bonus: 0, color: "#f4ce69" },
    { id: "legacy-aquamarine", name: "Aquamarine", description: "A cool blue-green crystal from a hidden spring.", rarity: "Uncommon", points: 10, bonus: 0, color: "#67d6d1" },
    { id: "legacy-geode-heart", name: "Geode Heart", description: "A luminous cluster gathered from the central geode.", rarity: "Rare", points: 20, bonus: 0, color: "#9b8cff" },
    { id: "legacy-moonstone", name: "Moonstone", description: "A pale crystal with a gentle pearly sheen.", rarity: "Uncommon", points: 10, bonus: 0, color: "#b9e5e8" }
  ];
  const crystalTypesById = new Map(crystalTypes.map((type) => [type.id, type]));
  function createCrystal(id, typeId, x, y, size, phase) {
    const type = crystalTypesById.get(typeId);
    if (!type) throw new Error(`Unknown crystal type: ${typeId}`);
    return {
      id,
      typeId,
      name: type.name,
      x,
      y,
      size,
      color: type.color,
      reward: type.points + type.bonus,
      bonus: type.bonus,
      phase
    };
  }

  const crystalDefinitions = [
    createCrystal("amethyst", "legacy-amethyst", 330, 242, 29, 0.4),
    createCrystal("rose-quartz", "legacy-rose-quartz", 687, 242, 25, 1.8),
    createCrystal("citrine", "legacy-citrine", 322, 492, 27, 2.7),
    createCrystal("aquamarine", "legacy-aquamarine", 735, 455, 30, 0.9),
    createCrystal("geode-heart", "legacy-geode-heart", 500, 202, 35, 2.1),
    createCrystal("moonstone", "legacy-moonstone", 510, 550, 24, 3.4),
    createCrystal("ruby-east", "ruby", 165, 315, 25, 0.8),
    createCrystal("ruby-west", "ruby", 842, 386, 23, 2.4),
    createCrystal("sapphire-east", "sapphire", 285, 166, 26, 1.1),
    createCrystal("sapphire-west", "sapphire", 778, 155, 24, 2.9),
    createCrystal("emerald-east", "emerald", 110, 272, 25, 1.7),
    createCrystal("emerald-west", "emerald", 865, 545, 26, 3.1),
    createCrystal("amethyst-north", "amethyst", 392, 211, 25, 0.2),
    createCrystal("amethyst-south", "amethyst", 608, 211, 27, 2.2),
    createCrystal("diamond-east", "diamond", 220, 560, 24, 1.3),
    createCrystal("diamond-west", "diamond", 755, 565, 28, 3.6),
    createCrystal("ruby-north", "ruby", 100, 190, 24, 1.5),
    createCrystal("sapphire-north", "sapphire", 900, 155, 25, 2.5),
    createCrystal("emerald-north", "emerald", 300, 600, 25, 0.6),
    createCrystal("emerald-south", "emerald", 430, 600, 24, 1.9),
    createCrystal("amethyst-east", "amethyst", 630, 600, 27, 2.8),
    createCrystal("diamond-north", "diamond", 950, 500, 25, 1.2),
    createCrystal("ruby-south", "ruby", 60, 320, 24, 3.2),
    createCrystal("sapphire-south", "sapphire", 940, 270, 25, 0.3),
    createCrystal("diamond-south", "diamond", 480, 95, 26, 2.7)
  ];
  const crystalDefinitionsById = new Map(crystalDefinitions.map((crystal) => [crystal.id, crystal]));
  const savedProgress = loadProgress();
  const audioSettings = loadAudioPreferences();
  const state = {
    started: false,
    currentLevel: savedProgress.currentLevel,
    score: savedProgress.score,
    resources: savedProgress.resources,
    collectedCrystalIds: new Set(savedProgress.collectedCrystalIds),
    player: { ...savedProgress.player, facingX: 0, facingY: -1, isMoving: false },
    challenge: { ...savedProgress.challenge, completedChallengeIds: new Set(savedProgress.challenge.completedChallengeIds), timerId: 0, remainingSeconds: 0 },
    levelProgress: {
      unlockedLevel: savedProgress.levelProgress.unlockedLevel,
      completedLevelIds: new Set(savedProgress.levelProgress.completedLevelIds),
      highScores: { ...savedProgress.levelProgress.highScores },
      runs: new Map(Object.entries(savedProgress.levelProgress.runs).map(([number, run]) => [
        Number(number),
        { ...run, collectedCrystalIds: new Set(run.collectedCrystalIds) }
      ]))
    },
    levelRun: null,
    keysDown: new Set(),
    selectedCrystalId: null,
    selectedObjectName: "",
    collectionEffects: [],
    progressNeedsSave: false,
    animationFrame: 0,
    lastTime: 0,
    lastUpdateTime: 0,
    resizeObserver: null,
    resizeTimeout: 0
  };
  state.levelRun = state.levelProgress.runs.get(state.currentLevel) || {
    runNumber: 0,
    collectedCrystalIds: new Set(),
    status: "ready",
    startScore: state.score,
    finalScore: 0
  };
  state.levelProgress.runs.set(state.currentLevel, state.levelRun);
  if (savedProgress.challenge.status === "active" && state.levelRun.status === "ready") {
    state.levelRun.status = "active";
    state.levelRun.startScore = state.score;
  }
  state.started = state.levelRun.status === "active";
  let audioContext = null;
  let masterGain = null;
  let musicGain = null;
  let effectsGain = null;
  let musicIntervalId = 0;
  let musicNoteIndex = 0;
  let lastFootstepAt = 0;
  let audioUnavailable = false;
  let warningPlayed = savedProgress.challenge.status === "active" &&
    Math.ceil((savedProgress.challenge.deadline - Date.now()) / 1000) <= 30;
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

  function loadAudioPreferences() {
    let serialized;
    try {
      serialized = window.localStorage.getItem(audioSaveKey);
    } catch (error) {
      console.warn("Could not read saved audio preferences.", error);
      return { musicEnabled: true, effectsEnabled: true, volume: 0.45 };
    }

    if (!serialized) return { musicEnabled: true, effectsEnabled: true, volume: 0.45 };

    let saved;
    try {
      saved = JSON.parse(serialized);
    } catch (error) {
      console.warn("Ignoring malformed audio preferences.", error);
      return { musicEnabled: true, effectsEnabled: true, volume: 0.45 };
    }
    if (!saved || typeof saved !== "object") {
      console.warn("Ignoring invalid audio preferences.");
      return { musicEnabled: true, effectsEnabled: true, volume: 0.45 };
    }

    return {
      musicEnabled: typeof saved.musicEnabled === "boolean" ? saved.musicEnabled : true,
      effectsEnabled: typeof saved.effectsEnabled === "boolean" ? saved.effectsEnabled : true,
      volume: Number.isFinite(saved.volume) && saved.volume >= 0 && saved.volume <= 1
        ? saved.volume
        : 0.45
    };
  }

  function saveAudioPreferences() {
    try {
      window.localStorage.setItem(audioSaveKey, JSON.stringify(audioSettings));
    } catch (error) {
      console.error("Could not save audio preferences.", error);
    }
  }

  function createLegacyLevelProgress(currentLevel, score, collectedCrystalIds) {
    const completedLevelIds = Array.from(
      { length: Math.max(0, currentLevel - 1) },
      (_, index) => index + 1
    );
    if (collectedCrystalIds.length >= levels[0].target && !completedLevelIds.includes(1)) {
      completedLevelIds.push(1);
    }

    const runs = {};
    completedLevelIds.forEach((number) => {
      runs[number] = {
        runNumber: 0,
        collectedCrystalIds: [],
        status: "complete",
        startScore: score,
        finalScore: 0
      };
    });
    const levelOneComplete = completedLevelIds.includes(1);
    runs[1] = {
      runNumber: 0,
      collectedCrystalIds: currentLevel === 1 ? collectedCrystalIds : [],
      status: levelOneComplete ? "complete" : "ready",
      startScore: score,
      finalScore: levelOneComplete ? score : 0
    };

    const highScores = {};
    levels.forEach((level) => {
      highScores[level.number] = level.number === 1 && levelOneComplete ? score : 0;
    });

    return {
      unlockedLevel: Math.min(
        levels.length,
        Math.max(currentLevel, levelOneComplete ? 2 : 1)
      ),
      completedLevelIds,
      highScores,
      runs
    };
  }

  function isValidLevelProgress(progress, knownCrystalIds) {
    if (
      !progress ||
      !Number.isInteger(progress.unlockedLevel) ||
      progress.unlockedLevel < 1 ||
      progress.unlockedLevel > levels.length ||
      !Array.isArray(progress.completedLevelIds) ||
      !progress.highScores ||
      typeof progress.highScores !== "object" ||
      !progress.runs ||
      typeof progress.runs !== "object"
    ) {
      return false;
    }

    const validCompleted = progress.completedLevelIds.every((number) =>
      Number.isInteger(number) && number >= 1 && number <= levels.length
    );
    const validScores = Object.entries(progress.highScores).every(([number, score]) =>
      Number.isInteger(Number(number)) &&
      Number(number) >= 1 &&
      Number(number) <= levels.length &&
      Number.isSafeInteger(score) &&
      score >= 0
    );
    const validRuns = Object.entries(progress.runs).every(([number, run]) =>
      Number.isInteger(Number(number)) &&
      Number(number) >= 1 &&
      Number(number) <= levels.length &&
      run &&
      Number.isSafeInteger(run.runNumber) &&
      run.runNumber >= 0 &&
      Array.isArray(run.collectedCrystalIds) &&
      run.collectedCrystalIds.every((id) => knownCrystalIds.has(id)) &&
      ["ready", "active", "complete"].includes(run.status) &&
      Number.isSafeInteger(run.startScore) &&
      run.startScore >= 0 &&
      Number.isSafeInteger(run.finalScore) &&
      run.finalScore >= 0
    );

    return validCompleted && validScores && validRuns;
  }

  function normalizeLevelProgress(progress, saved, knownCrystalIds, collectedCrystalIds) {
    if (!progress || !isValidLevelProgress(progress, knownCrystalIds)) {
      if (progress) console.warn("Ignoring invalid level progression data.");
      return createLegacyLevelProgress(saved.currentLevel, saved.score, collectedCrystalIds);
    }

    const completedLevelIds = Array.from(new Set(progress.completedLevelIds));
    const unlockedLevel = Math.min(
      levels.length,
      Math.max(progress.unlockedLevel, ...completedLevelIds.map((number) => number + 1))
    );
    const highScores = {};
    levels.forEach((level) => {
      highScores[level.number] = progress.highScores[level.number] || 0;
    });
    const runs = {};
    Object.entries(progress.runs).forEach(([number, run]) => {
      runs[number] = {
        runNumber: run.runNumber,
        collectedCrystalIds: Array.from(new Set(run.collectedCrystalIds)),
        status: run.status,
        startScore: run.startScore,
        finalScore: run.finalScore
      };
    });

    completedLevelIds.forEach((number) => {
      if (!runs[number]) {
        runs[number] = {
          runNumber: 0,
          collectedCrystalIds: [],
          status: "complete",
          startScore: saved.score,
          finalScore: 0
        };
      }
    });

    return { unlockedLevel, completedLevelIds, highScores, runs };
  }

  function defaultProgress() {
    return {
      currentLevel: 1,
      score: 0,
      resources: { ...initialResources },
      collectedCrystalIds: [],
      player: { ...initialPlayerPosition },
      levelProgress: createLegacyLevelProgress(1, 0, []),
      challenge: {
        currentIndex: 0,
        status: "ready",
        deadline: 0,
        completedChallengeIds: [],
        lastResultScore: 0
      }
    };
  }

  function loadProgress() {
    let serialized;
    try {
      serialized = window.localStorage.getItem(saveKey);
    } catch (error) {
      console.error("Could not read saved civilization progress.", error);
      return defaultProgress();
    }

    if (!serialized) return defaultProgress();

    let saved;
    try {
      saved = JSON.parse(serialized);
    } catch (error) {
      console.warn("Ignoring malformed civilization progress.", error);
      return defaultProgress();
    }

    const validResources = saved && saved.resources &&
      Object.keys(initialResources).every((resource) =>
        Number.isSafeInteger(saved.resources[resource]) && saved.resources[resource] >= 0
      );
    const validProgress = saved &&
      Number.isInteger(saved.currentLevel) &&
      saved.currentLevel >= 1 &&
      saved.currentLevel <= levels.length &&
      Number.isSafeInteger(saved.score) &&
      saved.score >= 0 &&
      validResources &&
      Array.isArray(saved.collectedCrystalIds) &&
      (!saved.player || (
        Number.isFinite(saved.player.x) &&
        Number.isFinite(saved.player.y) &&
        saved.player.x >= playerRadius &&
        saved.player.x <= world.width - playerRadius &&
        saved.player.y >= playerRadius &&
        saved.player.y <= world.height - playerRadius
      )) &&
      (!saved.challenge || (
        Number.isInteger(saved.challenge.currentIndex) &&
        saved.challenge.currentIndex >= 0 &&
        saved.challenge.currentIndex < challenges.length &&
        challengeStatuses.includes(saved.challenge.status) &&
        Number.isFinite(saved.challenge.deadline) &&
        saved.challenge.deadline >= 0 &&
        Array.isArray(saved.challenge.completedChallengeIds) &&
        saved.challenge.completedChallengeIds.every((id) =>
          Number.isInteger(id) && id >= 1 && id <= challenges.length
        ) &&
        Number.isSafeInteger(saved.challenge.lastResultScore) &&
        saved.challenge.lastResultScore >= 0
      ));

    if (!validProgress) {
      console.warn("Ignoring invalid civilization progress.");
      return defaultProgress();
    }

    const knownCrystalIds = new Set(crystalDefinitions.map((crystal) => crystal.id));
    const collectedCrystalIds = Array.from(new Set(
      saved.collectedCrystalIds.filter((id) => knownCrystalIds.has(id))
    ));
    const levelProgress = normalizeLevelProgress(
      saved.levelProgress,
      saved,
      knownCrystalIds,
      collectedCrystalIds
    );
    const savedChallenge = saved.challenge || defaultProgress().challenge;
    const challenge = {
      currentIndex: savedChallenge.currentIndex,
      status: savedChallenge.status,
      deadline: savedChallenge.deadline,
      completedChallengeIds: Array.from(new Set(savedChallenge.completedChallengeIds)),
      lastResultScore: savedChallenge.lastResultScore
    };
    if (challenge.status === "active" && challenge.deadline <= Date.now()) {
      challenge.status = "expired";
      challenge.deadline = 0;
      challenge.lastResultScore = 0;
    }

    return {
      currentLevel: Math.min(saved.currentLevel, levelProgress.unlockedLevel),
      score: saved.score,
      resources: Object.fromEntries(
        Object.keys(initialResources).map((resource) => [resource, saved.resources[resource]])
      ),
      collectedCrystalIds,
      player: saved.player ? { x: saved.player.x, y: saved.player.y } : { ...initialPlayerPosition },
      levelProgress,
      challenge
    };
  }

  function saveProgress() {
    const progress = {
      currentLevel: state.currentLevel,
      score: state.score,
      resources: state.resources,
      collectedCrystalIds: Array.from(state.collectedCrystalIds),
      player: { x: state.player.x, y: state.player.y },
      levelProgress: {
        unlockedLevel: state.levelProgress.unlockedLevel,
        completedLevelIds: Array.from(state.levelProgress.completedLevelIds),
        highScores: state.levelProgress.highScores,
        runs: Object.fromEntries(Array.from(state.levelProgress.runs, ([number, run]) => [
          number,
          {
            runNumber: run.runNumber,
            collectedCrystalIds: Array.from(run.collectedCrystalIds),
            status: run.status,
            startScore: run.startScore,
            finalScore: run.finalScore
          }
        ]))
      },
      challenge: {
        currentIndex: state.challenge.currentIndex,
        status: state.challenge.status,
        deadline: state.challenge.deadline,
        completedChallengeIds: Array.from(state.challenge.completedChallengeIds),
        lastResultScore: state.challenge.lastResultScore
      }
    };

    try {
      window.localStorage.setItem(saveKey, JSON.stringify(progress));
      state.progressNeedsSave = false;
    } catch (error) {
      console.error("Could not save civilization progress.", error);
    }
  }

  function getCurrentLevel() {
    return levels.find((level) => level.number === state.currentLevel);
  }

  function renderLevelResult() {
    const level = getCurrentLevel();
    const run = state.levelRun;
    const isComplete = run.status === "complete";
    levelResult.hidden = !isComplete;
    if (!isComplete) return;

    levelResultMessage.textContent = `${level.title} complete!`;
    levelFinalScore.textContent = String(run.finalScore);
    levelCollectedCount.textContent = String(run.collectedCrystalIds.size);
    const hasNextLevel = state.currentLevel < levels.length &&
      state.levelProgress.unlockedLevel > state.currentLevel;
    nextLevelButton.hidden = !hasNextLevel;
  }

  function renderLevelTitle() {
    const level = getCurrentLevel();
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
    levelMeta.textContent = `${level.difficulty} · Collect ${level.target} crystals · Highest score ${state.levelProgress.highScores[level.number]}`;
    currentLevelLabel.textContent = `●  LEVEL ${level.number}`;
    levelProgress.setAttribute("aria-label", `Level ${level.number} of ${levels.length}`);
    levelProgressFill.style.width = `${(state.levelProgress.completedLevelIds.size / levels.length) * 100}%`;
    const separator = document.createElement("span");
    separator.textContent = "/";
    levelCount.replaceChildren(
      document.createTextNode(String(state.currentLevel).padStart(2, "0") + " "),
      separator,
      document.createTextNode(` ${String(levels.length).padStart(2, "0")}`)
    );
    startButton.disabled = state.levelRun.status === "complete" ||
      (state.levelRun.status === "active" && state.started);
    startButton.innerHTML = state.levelRun.status === "active"
      ? `<span aria-hidden="true">▶</span> ${state.started ? "Level in Progress" : "Resume Level"}`
      : '<span aria-hidden="true">▶</span> Start Level';
    levelResult.hidden = state.levelRun.status !== "complete";
    renderLevelResult();
  }

  function renderLevelPath() {
    const items = levels.map((level) => {
      const isCurrent = level.number === state.currentLevel;
      const isCompleted = state.levelProgress.completedLevelIds.has(level.number);
      const isUnlocked = level.number <= state.levelProgress.unlockedLevel;
      const item = document.createElement("li");
      item.className = `level-item${isCurrent ? " current-level" : ""}${isCompleted ? " completed-level" : ""}${!isUnlocked ? " locked-level" : ""}`;

      const card = document.createElement("button");
      card.className = "level-card";
      card.type = "button";
      card.disabled = !isUnlocked;
      card.dataset.level = String(level.number);
      card.setAttribute("aria-label", `Level ${level.number}, ${level.title}, ${level.difficulty}, collect ${level.target} crystals, ${isCompleted ? "completed" : isUnlocked ? "unlocked" : "locked"}, highest score ${state.levelProgress.highScores[level.number]}`);
      if (isCurrent) card.setAttribute("aria-current", "step");

      const node = document.createElement("span");
      node.className = "level-node";
      node.textContent = isCompleted ? "✓" : String(level.number);

      const details = document.createElement("span");
      const title = document.createElement("strong");
      title.textContent = level.title;
      const description = document.createElement("small");
      description.textContent = `${level.difficulty} · Target ${level.target} · Best ${state.levelProgress.highScores[level.number]}`;
      details.append(title, description);

      const status = document.createElement("span");
      if (!isUnlocked) {
        status.className = "level-lock";
        status.setAttribute("aria-label", "Locked");
        status.textContent = "🔒";
      } else if (isCompleted) {
        status.className = "level-state";
        status.textContent = "DONE";
      } else if (isCurrent) {
        status.className = "level-state";
        status.textContent = "NOW";
      } else {
        status.className = "level-state";
        status.textContent = "OPEN";
      }

      card.append(node, details, status);
      item.append(card);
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
    renderLevelResult();
    renderPlayerStatus();
    renderInventory();
    renderChallenge();
  }

  function renderPlayerStatus() {
    const collected = state.collectedCrystalIds.size;
    playerMotionStatus.textContent = state.player.isMoving ? "Moving" : "Idle";
    playerPosition.textContent = `${Math.round(state.player.x)}, ${Math.round(state.player.y)}`;
    crystalCount.textContent = `${collected} / ${crystalDefinitions.length}`;
    selectedObjectName.textContent = state.selectedObjectName || "No crystal selected";
  }

  function renderInventory() {
    const quantities = new Map();
    state.collectedCrystalIds.forEach((crystalId) => {
      const crystal = crystalDefinitionsById.get(crystalId);
      if (crystal) {
        quantities.set(crystal.typeId, (quantities.get(crystal.typeId) || 0) + 1);
      }
    });

    const items = crystalTypes
      .filter((type) => quantities.has(type.id))
      .map((type) => {
        const item = document.createElement("li");
        item.className = "inventory-item";

        const icon = document.createElement("span");
        icon.className = "inventory-gem";
        icon.setAttribute("aria-hidden", "true");
        icon.style.setProperty("--gem-color", type.color);
        icon.textContent = "◆";

        const details = document.createElement("div");
        details.className = "inventory-details";
        const topline = document.createElement("div");
        topline.className = "inventory-topline";
        const name = document.createElement("strong");
        name.textContent = type.name;
        const rarity = document.createElement("small");
        rarity.textContent = type.rarity;
        topline.append(name, rarity);

        const description = document.createElement("p");
        description.className = "inventory-description";
        description.textContent = type.description;

        const facts = document.createElement("div");
        facts.className = "inventory-facts";
        const quantity = document.createElement("span");
        quantity.textContent = `Quantity: ${quantities.get(type.id)}`;
        const value = document.createElement("span");
        value.textContent = `Value: ${type.points} points${type.bonus ? ` + ${type.bonus} rarity bonus` : ""}`;
        facts.append(quantity, value);

        details.append(topline, description, facts);
        item.append(icon, details);
        return item;
      });

    const total = state.collectedCrystalIds.size;
    inventoryCount.textContent = `${total} ${total === 1 ? "crystal" : "crystals"}`;
    inventoryEmpty.hidden = total > 0;
    inventoryList.hidden = total === 0;
    inventoryList.replaceChildren(...items);
  }

  function renderAudioPreferences() {
    musicToggle.setAttribute("aria-pressed", String(audioSettings.musicEnabled));
    musicToggle.setAttribute("aria-label", `${audioSettings.musicEnabled ? "Pause" : "Resume"} background music`);
    musicToggleState.textContent = audioSettings.musicEnabled ? "ON" : "OFF";
    musicToggle.classList.toggle("audio-enabled", audioSettings.musicEnabled);
    effectsToggle.setAttribute("aria-pressed", String(audioSettings.effectsEnabled));
    effectsToggle.setAttribute("aria-label", `${audioSettings.effectsEnabled ? "Turn off" : "Turn on"} sound effects`);
    effectsToggleState.textContent = audioSettings.effectsEnabled ? "ON" : "OFF";
    effectsToggle.classList.toggle("audio-enabled", audioSettings.effectsEnabled);
    audioVolume.value = String(Math.round(audioSettings.volume * 100));
    audioVolumeValue.textContent = `${audioVolume.value}%`;

    const audioSupported = typeof window.AudioContext === "function" ||
      typeof window.webkitAudioContext === "function";
    audioStatus.textContent = !audioSupported || audioUnavailable
      ? "Audio is unavailable in this browser."
      : musicIntervalId
        ? "Ambient music is playing."
        : audioSettings.musicEnabled
          ? state.started
            ? "Music resumes after your next interaction."
            : "Music starts when the game begins."
          : "Music is paused.";
  }

  function applyAudioLevels() {
    if (!audioContext) return;
    const now = audioContext.currentTime;
    masterGain.gain.setTargetAtTime(audioSettings.volume, now, 0.04);
    musicGain.gain.setTargetAtTime(audioSettings.musicEnabled && musicIntervalId ? 0.16 : 0, now, 0.08);
    effectsGain.gain.setTargetAtTime(audioSettings.effectsEnabled ? 0.72 : 0, now, 0.04);
  }

  function ensureAudioContext() {
    if (audioUnavailable) return false;
    if (!audioContext) {
      const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
      if (typeof AudioContextConstructor !== "function") {
        audioUnavailable = true;
        renderAudioPreferences();
        return false;
      }

      try {
        audioContext = new AudioContextConstructor();
        masterGain = audioContext.createGain();
        musicGain = audioContext.createGain();
        effectsGain = audioContext.createGain();
        musicGain.connect(masterGain);
        effectsGain.connect(masterGain);
        masterGain.connect(audioContext.destination);
        applyAudioLevels();
      } catch (error) {
        audioContext = null;
        masterGain = null;
        musicGain = null;
        effectsGain = null;
        audioUnavailable = true;
        console.warn("Web Audio could not be initialized.", error);
        renderAudioPreferences();
        return false;
      }
    }

    if (audioContext.state === "suspended") {
      try {
        audioContext.resume().catch((error) => {
          console.warn("Web Audio could not be resumed.", error);
        });
      } catch (error) {
        console.warn("Web Audio could not be resumed.", error);
      }
    }
    return true;
  }

  function playTone(frequency, offset, duration, waveform, volume, endFrequency) {
    if (!audioContext || !effectsGain) return;
    const startAt = audioContext.currentTime + offset;
    const oscillator = audioContext.createOscillator();
    const envelope = audioContext.createGain();
    oscillator.type = waveform;
    oscillator.frequency.setValueAtTime(frequency, startAt);
    if (endFrequency) {
      oscillator.frequency.exponentialRampToValueAtTime(endFrequency, startAt + duration);
    }
    envelope.gain.setValueAtTime(0.0001, startAt);
    envelope.gain.exponentialRampToValueAtTime(volume, startAt + Math.min(0.025, duration / 3));
    envelope.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
    oscillator.connect(envelope);
    envelope.connect(effectsGain);
    oscillator.start(startAt);
    oscillator.stop(startAt + duration + 0.02);
  }

  function playSound(sound, crystalType) {
    if (!audioSettings.effectsEnabled || !ensureAudioContext()) return;

    if (sound === "click") {
      playTone(680, 0, 0.075, "sine", 0.12);
    } else if (sound === "step") {
      playTone(105, 0, 0.07, "triangle", 0.09, 72);
    } else if (sound === "crystal") {
      const isLegendary = crystalType && crystalType.rarity === "Legendary";
      const isRare = crystalType && crystalType.rarity === "Rare";
      const base = isLegendary ? 740 : isRare ? 620 : 520;
      playTone(base, 0, 0.32, "sine", 0.2);
      playTone(base * 1.25, 0.06, 0.38, "triangle", 0.13);
      if (isRare || isLegendary) playTone(base * 1.5, 0.16, 0.48, "sine", 0.12);
    } else if (sound === "reward") {
      playTone(784, 0, 0.24, "triangle", 0.18);
      playTone(1046.5, 0.12, 0.42, "sine", 0.17);
      playTone(1318.5, 0.25, 0.48, "sine", 0.11);
    } else if (sound === "challenge") {
      playTone(523.25, 0, 0.42, "sine", 0.18);
      playTone(659.25, 0.12, 0.48, "sine", 0.16);
      playTone(783.99, 0.25, 0.65, "triangle", 0.16);
    } else if (sound === "level") {
      playTone(392, 0, 0.35, "triangle", 0.16);
      playTone(523.25, 0.14, 0.42, "sine", 0.17);
      playTone(659.25, 0.28, 0.5, "sine", 0.17);
      playTone(783.99, 0.42, 0.72, "triangle", 0.14);
    } else if (sound === "warning") {
      playTone(880, 0, 0.12, "sine", 0.14);
      playTone(880, 0.22, 0.12, "sine", 0.14);
    } else if (sound === "game-over") {
      playTone(440, 0, 0.35, "triangle", 0.17, 330);
      playTone(330, 0.2, 0.55, "sine", 0.15, 220);
    }
  }

  function playAmbientNote(frequency) {
    if (!audioContext || !musicGain) return;
    const startAt = audioContext.currentTime;
    [frequency, frequency * 1.5].forEach((note, index) => {
      const oscillator = audioContext.createOscillator();
      const envelope = audioContext.createGain();
      oscillator.type = index === 0 ? "sine" : "triangle";
      oscillator.frequency.setValueAtTime(note, startAt);
      envelope.gain.setValueAtTime(0.0001, startAt);
      envelope.gain.exponentialRampToValueAtTime(index === 0 ? 0.28 : 0.07, startAt + 0.2);
      envelope.gain.exponentialRampToValueAtTime(0.0001, startAt + 1.65);
      oscillator.connect(envelope);
      envelope.connect(musicGain);
      oscillator.start(startAt);
      oscillator.stop(startAt + 1.7);
    });
  }

  function playNextMusicNote() {
    const notes = [261.63, 329.63, 392, 329.63, 293.66, 349.23, 440, 349.23];
    playAmbientNote(notes[musicNoteIndex % notes.length]);
    musicNoteIndex += 1;
  }

  function startMusic() {
    if (!audioSettings.musicEnabled || !ensureAudioContext() || musicIntervalId) return;
    musicGain.gain.setTargetAtTime(audioSettings.volume > 0 ? 0.16 : 0, audioContext.currentTime, 0.08);
    playNextMusicNote();
    musicIntervalId = window.setInterval(playNextMusicNote, 1800);
    renderAudioPreferences();
  }

  function stopMusic() {
    if (musicIntervalId) {
      window.clearInterval(musicIntervalId);
      musicIntervalId = 0;
    }
    applyAudioLevels();
    renderAudioPreferences();
  }

  function handleAudioGesture() {
    if (state.started && audioSettings.musicEnabled) startMusic();
    else if (audioContext && audioContext.state === "suspended") ensureAudioContext();
  }

  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainder = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
  }

  function renderChallenge() {
    const challenge = challenges[state.challenge.currentIndex];
    if (!challenge) return;

    const collected = state.collectedCrystalIds.size;
    const progress = Math.min(collected, challenge.target);
    const remaining = state.challenge.status === "active"
      ? Math.max(0, Math.ceil((state.challenge.deadline - Date.now()) / 1000))
      : state.challenge.status === "ready"
        ? challenge.seconds
        : state.challenge.remainingSeconds;
    const isWarning = state.challenge.status === "active" && remaining <= 30;

    challengeTitle.textContent = `Challenge ${challenge.number} of ${challenges.length}`;
    challengeStatus.textContent = {
      ready: "READY",
      active: "IN PROGRESS",
      success: "COMPLETE",
      expired: "TIME UP",
      complete: "ALL COMPLETE"
    }[state.challenge.status];
    challengeGoal.textContent = `Collect ${challenge.target} unique crystals total within ${formatTime(challenge.seconds)}.`;
    challengeTimer.textContent = formatTime(remaining);
    challengeTimer.classList.toggle("warning", isWarning);
    challengeBonusValue.textContent = `+${challenge.bonus}`;
    challengeProgressLabel.textContent = `${progress} / ${challenge.target}`;
    challengeProgress.setAttribute("aria-valuemax", String(challenge.target));
    challengeProgress.setAttribute("aria-valuenow", String(progress));
    challengeProgressFill.style.width = `${(progress / challenge.target) * 100}%`;
    challengeTimeProgress.setAttribute("aria-valuemax", String(challenge.seconds));
    challengeTimeProgress.setAttribute("aria-valuenow", String(remaining));
    challengeTimeFill.style.width = `${(remaining / challenge.seconds) * 100}%`;
    challengePanel.classList.toggle("time-warning", isWarning);

    if (state.challenge.status === "active") {
      challengeMessage.textContent = isWarning
        ? `Only ${formatTime(remaining)} left — find the remaining crystals!`
        : "Explore the valley and collect unique crystals before time runs out.";
    } else if (state.challenge.status === "expired") {
      challengeMessage.textContent = "Time is up. Your crystals and score are safe; retry when ready.";
    } else if (state.challenge.status === "success" || state.challenge.status === "complete") {
      challengeMessage.textContent = "Milestone reached — your challenge reward has been saved.";
    } else if (collected >= challenge.target) {
      challengeMessage.textContent = "Your saved discoveries meet this target. Start to claim the reward.";
    } else {
      challengeMessage.textContent = "Start a timed challenge when you are ready.";
    }

    const hasResult = ["success", "expired", "complete"].includes(state.challenge.status);
    challengeResult.hidden = !hasResult;
    retryChallengeButton.hidden = state.challenge.status !== "expired";
    continueChallengeButton.hidden =
      state.challenge.status !== "success" || state.challenge.currentIndex >= challenges.length - 1;
    challengeResultMessage.textContent = state.challenge.status === "expired"
      ? `Time is up! You reached ${progress} of ${challenge.target} crystals.`
      : state.challenge.status === "complete"
        ? "All five challenges are complete. Your civilization has mastered the geode valley!"
        : "Challenge complete! The bonus points have been added to your score.";
    challengeFinalScore.textContent = String(state.challenge.lastResultScore);
    challengeTotalScore.textContent = String(state.score);

    challengeStartButton.disabled = state.challenge.status !== "ready" ||
      state.levelRun.status === "complete";
    challengeStartButton.textContent = state.challenge.status === "active"
      ? "Challenge in Progress"
      : state.challenge.status === "expired"
        ? "Challenge Time Up"
        : state.challenge.status === "complete"
          ? "All Challenges Complete"
          : "Start Timed Challenge";
  }

  function clearChallengeTimer() {
    if (state.challenge.timerId) {
      window.clearInterval(state.challenge.timerId);
      state.challenge.timerId = 0;
    }
  }

  function completeChallenge() {
    const challenge = challenges[state.challenge.currentIndex];
    if (!challenge || state.challenge.status !== "active") return;

    playSound("challenge");
    playSound("reward");
    if (challenge.number === challenges.length) playSound("level");
    clearChallengeTimer();
    state.challenge.remainingSeconds = Math.max(
      0,
      Math.ceil((state.challenge.deadline - Date.now()) / 1000)
    );
    state.challenge.deadline = 0;
    state.challenge.completedChallengeIds.add(challenge.number);
    state.challenge.lastResultScore = challenge.bonus;
    state.score += challenge.bonus;
    state.challenge.status = challenge.number === challenges.length ? "complete" : "success";
    if (state.challenge.status === "complete") stopMusic();
    saveProgress();
    renderGameState();
    renderChallenge();
    settlementStatus.textContent = `Challenge ${challenge.number} complete! +${challenge.bonus} bonus points`;
    worldStatus.textContent = `Challenge complete — +${challenge.bonus} bonus points`;
  }

  function expireChallenge() {
    if (state.challenge.status !== "active") return;

    playSound("game-over");
    clearChallengeTimer();
    state.challenge.status = "expired";
    state.challenge.deadline = 0;
    state.challenge.remainingSeconds = 0;
    state.challenge.lastResultScore = 0;
    if (!state.started) stopMusic();
    saveProgress();
    renderChallenge();
    settlementStatus.textContent = "Challenge time is up — your progress is saved";
    worldStatus.textContent = "Time is up. Retry the challenge or keep your discoveries";
  }

  function updateChallengeTimer() {
    if (state.challenge.status !== "active") return;
    state.challenge.remainingSeconds = Math.max(
      0,
      Math.ceil((state.challenge.deadline - Date.now()) / 1000)
    );
    if (state.challenge.remainingSeconds === 0) {
      expireChallenge();
      return;
    }
    if (state.challenge.remainingSeconds <= 30 && !warningPlayed) {
      warningPlayed = true;
      playSound("warning");
    }
    renderChallenge();
  }

  function checkChallengeProgress() {
    const challenge = challenges[state.challenge.currentIndex];
    if (
      state.challenge.status === "active" &&
      challenge &&
      state.collectedCrystalIds.size >= challenge.target
    ) {
      completeChallenge();
    } else {
      renderChallenge();
    }
  }

  function beginChallenge() {
    const challenge = challenges[state.challenge.currentIndex];
    if (!challenge) return;
    if (!startLevelRun()) return;

    clearChallengeTimer();
    state.challenge.status = "active";
    state.challenge.deadline = Date.now() + challenge.seconds * 1000;
    state.challenge.remainingSeconds = challenge.seconds;
    state.challenge.lastResultScore = 0;
    state.started = true;
    warningPlayed = false;
    startMusic();
    state.challenge.timerId = window.setInterval(updateChallengeTimer, 1000);
    saveProgress();
    settlementStatus.textContent = `Challenge ${challenge.number} started — collect ${challenge.target} crystals`;
    worldStatus.textContent = `Challenge ${challenge.number}: collect ${challenge.target} unique crystals`;
    checkChallengeProgress();
  }

  function continueChallenge() {
    if (state.challenge.status !== "success") return;
    playSound("level");
    state.challenge.currentIndex += 1;
    state.challenge.status = "ready";
    state.challenge.deadline = 0;
    state.challenge.remainingSeconds = 0;
    state.challenge.lastResultScore = 0;
    saveProgress();
    renderChallenge();
    settlementStatus.textContent = `Challenge ${state.challenge.currentIndex + 1} is ready`;
    worldStatus.textContent = "Begin the next timed crystal challenge when ready";
  }

  function retryChallenge() {
    if (state.challenge.status !== "expired") return;
    state.challenge.status = "ready";
    state.challenge.deadline = 0;
    state.challenge.remainingSeconds = 0;
    state.challenge.lastResultScore = 0;
    saveProgress();
    beginChallenge();
  }

  function showRestoredProgress() {
    if (state.score === 0 && state.collectedCrystalIds.size === 0) return;

    const count = state.collectedCrystalIds.size;
    settlementStatus.textContent = `${count} crystal${count === 1 ? "" : "s"} discovered — progress restored`;
    worldStatus.textContent = `Welcome back. Your score of ${state.score} is saved`;
  }

  function resizeCanvas() {
    const bounds = canvas.getBoundingClientRect();
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(bounds.width * pixelRatio);
    canvas.height = Math.round(bounds.height * pixelRatio);
    context.setTransform(pixelRatio * bounds.width / world.width, 0, 0, pixelRatio * bounds.height / world.height, 0, 0);
    drawWorld(state.lastTime);
  }

  function syncCanvasSize() {
    const bounds = canvas.getBoundingClientRect();
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    if (
      canvas.width !== Math.round(bounds.width * pixelRatio) ||
      canvas.height !== Math.round(bounds.height * pixelRatio)
    ) {
      resizeCanvas();
    }
  }

  function scheduleCanvasResize() {
    window.requestAnimationFrame(resizeCanvas);
    window.clearTimeout(state.resizeTimeout);
    state.resizeTimeout = window.setTimeout(resizeCanvas, 100);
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

  function drawGeodeFormation(x, y, time) {
    const glint = 0.6 + Math.sin(time / 650) * 0.15;
    context.save();
    context.translate(x, y);

    context.fillStyle = "rgba(35, 29, 57, 0.28)";
    context.beginPath();
    context.ellipse(0, 17, 86, 20, 0, 0, Math.PI * 2);
    context.fill();

    const stone = context.createLinearGradient(0, -48, 0, 27);
    stone.addColorStop(0, "#777185");
    stone.addColorStop(1, "#454457");
    context.fillStyle = stone;
    context.beginPath();
    context.moveTo(-78, 8);
    context.lineTo(-67, -18);
    context.lineTo(-44, -33);
    context.lineTo(-26, -27);
    context.lineTo(-12, -46);
    context.lineTo(13, -40);
    context.lineTo(34, -47);
    context.lineTo(59, -24);
    context.lineTo(78, 7);
    context.lineTo(49, 25);
    context.lineTo(-49, 25);
    context.closePath();
    context.fill();

    context.fillStyle = "#28243f";
    context.beginPath();
    context.ellipse(0, -3, 43, 20, 0, 0, Math.PI * 2);
    context.fill();

    const shards = [
      [-26, -4, 20, "#8d6fe0"],
      [-8, -8, 31, "#c2a8ff"],
      [14, -5, 25, "#8874dc"],
      [29, 1, 16, "#68c9ce"]
    ];
    shards.forEach(([shardX, baseY, height, color], index) => {
      context.globalAlpha = glint + (index % 2) * 0.12;
      context.fillStyle = color;
      context.beginPath();
      context.moveTo(shardX - 8, baseY + 9);
      context.lineTo(shardX - 4, baseY - height * 0.55);
      context.lineTo(shardX + 1, baseY - height);
      context.lineTo(shardX + 8, baseY + 8);
      context.closePath();
      context.fill();
    });
    context.globalAlpha = 1;
    context.restore();
  }

  function drawCrystal(crystal, time) {
    if (state.levelRun.collectedCrystalIds.has(crystal.id)) return;

    const bob = Math.sin(time / 700 + crystal.phase) * 2.2;
    const pulse = 0.7 + Math.sin(time / 500 + crystal.phase) * 0.3;
    const size = crystal.size;
    context.save();
    context.translate(crystal.x, crystal.y + bob);

    context.globalAlpha = 0.18 + pulse * 0.12;
    context.fillStyle = crystal.color;
    context.shadowColor = crystal.color;
    context.shadowBlur = 24 * pulse;
    context.beginPath();
    context.ellipse(0, -size * 0.48, size * 0.72, size * 0.9, 0, 0, Math.PI * 2);
    context.fill();
    context.globalAlpha = 1;
    context.shadowBlur = 0;

    context.fillStyle = "rgba(39, 36, 54, 0.35)";
    context.beginPath();
    context.ellipse(0, 3, size * 0.68, size * 0.2, 0, 0, Math.PI * 2);
    context.fill();

    const facet = context.createLinearGradient(-size * 0.4, -size * 1.35, size * 0.5, 0);
    facet.addColorStop(0, "#fff5ff");
    facet.addColorStop(0.24, crystal.color);
    facet.addColorStop(1, "#5a527c");
    context.fillStyle = facet;
    context.beginPath();
    context.moveTo(-size * 0.58, 0);
    context.lineTo(-size * 0.42, -size * 0.58);
    context.lineTo(-size * 0.12, -size * 1.35);
    context.lineTo(size * 0.1, -size * 0.78);
    context.lineTo(size * 0.4, -size * 1.08);
    context.lineTo(size * 0.58, -size * 0.18);
    context.lineTo(size * 0.34, size * 0.08);
    context.lineTo(-size * 0.35, size * 0.08);
    context.closePath();
    context.fill();

    context.fillStyle = "rgba(255, 255, 255, 0.4)";
    context.beginPath();
    context.moveTo(-size * 0.42, -size * 0.58);
    context.lineTo(-size * 0.12, -size * 1.35);
    context.lineTo(-size * 0.08, -size * 0.1);
    context.closePath();
    context.fill();
    context.strokeStyle = "rgba(255, 255, 255, 0.56)";
    context.lineWidth = 1.5;
    context.beginPath();
    context.moveTo(-size * 0.12, -size * 1.2);
    context.lineTo(size * 0.1, -size * 0.78);
    context.lineTo(size * 0.4, -size * 1.08);
    context.stroke();

    if (state.selectedCrystalId === crystal.id) {
      context.strokeStyle = "rgba(255, 255, 232, 0.9)";
      context.lineWidth = 2;
      context.beginPath();
      context.ellipse(0, -size * 0.58, size * 0.82, size * 1.03, 0, 0, Math.PI * 2);
      context.stroke();
    }
    context.restore();
  }

  function drawCollectionEffects(time) {
    state.collectionEffects = state.collectionEffects.filter((effect) => time - effect.startedAt < 650);
    state.collectionEffects.forEach((effect) => {
      const progress = Math.max(0, Math.min(1, (time - effect.startedAt) / 650));
      context.save();
      context.globalAlpha = 1 - progress;
      context.strokeStyle = effect.color;
      context.lineWidth = 3;
      context.beginPath();
      context.arc(effect.x, effect.y, 10 + progress * 28, 0, Math.PI * 2);
      context.stroke();
      for (let index = 0; index < 8; index += 1) {
        const angle = (Math.PI * 2 * index) / 8;
        const distance = 8 + progress * 34;
        context.fillStyle = effect.color;
        context.beginPath();
        context.arc(
          effect.x + Math.cos(angle) * distance,
          effect.y + Math.sin(angle) * distance,
          2.5 * (1 - progress),
          0,
          Math.PI * 2
        );
        context.fill();
      }
      context.restore();
    });
  }

  function drawPlayer(time) {
    const bob = prefersReducedMotion
      ? 0
      : (state.player.isMoving ? Math.sin(time / 65) * 2 : Math.sin(time / 420) * 1.1);
    context.save();
    context.translate(state.player.x, state.player.y + bob);

    context.fillStyle = "rgba(27, 35, 44, 0.28)";
    context.beginPath();
    context.ellipse(0, 8, 15, 7, 0, 0, Math.PI * 2);
    context.fill();

    context.fillStyle = "#493b52";
    roundedRect(-8, 3, 5, 11, 2, "#493b52");
    roundedRect(3, 3, 5, 11, 2, "#493b52");
    context.fillStyle = "#5373a0";
    context.beginPath();
    context.ellipse(0, -1, 11, 13, 0, 0, Math.PI * 2);
    context.fill();

    context.fillStyle = "#e8c69f";
    context.beginPath();
    context.arc(0, -13, 6, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#43374a";
    context.beginPath();
    context.arc(0, -15, 6.5, Math.PI, Math.PI * 2);
    context.fill();

    const facingX = state.player.facingX;
    const facingY = state.player.facingY;
    context.fillStyle = "#fff0bc";
    context.beginPath();
    context.arc(facingX * 5, -13 + facingY * 4, 1.4, 0, Math.PI * 2);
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
    drawGeodeFormation(500, 207, time);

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
    crystalDefinitions.forEach((crystal) => drawCrystal(crystal, time));
    drawCollectionEffects(time);
    drawPlayer(time);

    ctx.fillStyle = "rgba(31, 64, 40, 0.64)";
    ctx.font = "600 12px 'DM Sans', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("GATHERING PLACE", 500, 427);
    ctx.fillStyle = "rgba(40, 39, 67, 0.8)";
    ctx.font = "700 10px 'DM Sans', sans-serif";
    ctx.fillText("GEODE GLADE", 500, 617);
    ctx.textAlign = "start";

    const vignette = ctx.createRadialGradient(500, 335, 175, 500, 335, 620);
    vignette.addColorStop(0, "rgba(19, 43, 26, 0)");
    vignette.addColorStop(1, "rgba(20, 46, 28, 0.23)");
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, world.width, world.height);
  }

  function updatePlayer(deltaSeconds) {
    if (!state.started) {
      state.player.isMoving = false;
      renderPlayerStatus();
      return;
    }

    const horizontal =
      (state.keysDown.has("ArrowRight") || state.keysDown.has("KeyD") ? 1 : 0) -
      (state.keysDown.has("ArrowLeft") || state.keysDown.has("KeyA") ? 1 : 0);
    const vertical =
      (state.keysDown.has("ArrowDown") || state.keysDown.has("KeyS") ? 1 : 0) -
      (state.keysDown.has("ArrowUp") || state.keysDown.has("KeyW") ? 1 : 0);
    const directionLength = Math.hypot(horizontal, vertical);

    if (directionLength === 0) {
      state.player.isMoving = false;
      renderPlayerStatus();
      return;
    }

    const directionX = horizontal / directionLength;
    const directionY = vertical / directionLength;
    state.player.facingX = directionX;
    state.player.facingY = directionY;

    const nextX = Math.max(
      playerRadius,
      Math.min(world.width - playerRadius, state.player.x + directionX * playerSpeed * deltaSeconds)
    );
    const nextY = Math.max(
      playerRadius,
      Math.min(world.height - playerRadius, state.player.y + directionY * playerSpeed * deltaSeconds)
    );
    state.player.isMoving = nextX !== state.player.x || nextY !== state.player.y;

    if (state.player.isMoving) {
      state.player.x = nextX;
      state.player.y = nextY;
      state.progressNeedsSave = true;
      const now = performance.now();
      if (now - lastFootstepAt >= 420) {
        lastFootstepAt = now;
        playSound("step");
      }
    }
    renderPlayerStatus();
  }

  function handleMovementKeyDown(event) {
    const movementKeys = [
      "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight",
      "KeyW", "KeyA", "KeyS", "KeyD"
    ];
    if (!movementKeys.includes(event.code)) return;
    if (event.target instanceof Element && event.target.closest("button, a, input, textarea, select, [contenteditable='true']")) return;

    event.preventDefault();
    state.keysDown.add(event.code);
    if (state.started && audioSettings.musicEnabled) startMusic();
    else if (audioSettings.effectsEnabled) ensureAudioContext();
  }

  function handleMovementKeyUp(event) {
    if (!state.keysDown.delete(event.code)) return;
    if (state.progressNeedsSave) saveProgress();
  }

  function stopPlayerMovement() {
    state.keysDown.clear();
    state.player.isMoving = false;
    renderPlayerStatus();
    if (state.progressNeedsSave) saveProgress();
  }

  function animate(timestamp) {
    syncCanvasSize();
    const deltaSeconds = state.lastUpdateTime
      ? Math.min((timestamp - state.lastUpdateTime) / 1000, 0.05)
      : 0;
    state.lastUpdateTime = timestamp;
    updatePlayer(deltaSeconds);
    if (timestamp - state.lastTime > 33) {
      state.lastTime = timestamp;
      drawWorld(timestamp);
    }
    state.animationFrame = window.requestAnimationFrame(animate);
  }

  function selectLevel(number) {
    if (!Number.isInteger(number) || number < 1 || number > state.levelProgress.unlockedLevel) return;
    state.started = false;
    state.keysDown.clear();
    state.currentLevel = number;
    state.levelRun = state.levelProgress.runs.get(number) || {
      runNumber: 0,
      collectedCrystalIds: new Set(),
      status: "ready",
      startScore: state.score,
      finalScore: 0
    };
    state.levelProgress.runs.set(number, state.levelRun);
    levelNotification.hidden = true;
    state.selectedCrystalId = null;
    state.selectedObjectName = "";
    saveProgress();
    renderGameState();
    drawWorld(state.lastTime);
  }

  function startLevelRun() {
    if (state.levelRun.status === "complete") return false;
    if (state.levelRun.status !== "active") {
      state.levelRun.runNumber += 1;
      state.levelRun.collectedCrystalIds = new Set();
      state.levelRun.startScore = state.score;
      state.levelRun.finalScore = 0;
      state.levelRun.status = "active";
    }
    state.started = true;
    saveProgress();
    renderGameState();
    drawWorld(state.lastTime);
    return true;
  }

  function startLevel() {
    if (!startLevelRun()) return;
    const level = getCurrentLevel();
    settlementStatus.textContent = `Level ${level.number} started — collect ${level.target} crystals`;
    worldStatus.textContent = `${level.title}: collect ${level.target} crystals to complete the level`;
    handleAudioGesture();
  }

  function completeLevel() {
    const level = getCurrentLevel();
    if (state.levelRun.status !== "active" || state.levelRun.collectedCrystalIds.size < level.target) return;

    const finalScore = Math.max(0, state.score - state.levelRun.startScore);
    state.levelRun.status = "complete";
    state.levelRun.finalScore = finalScore;
    state.levelProgress.completedLevelIds.add(level.number);
    state.levelProgress.highScores[level.number] = Math.max(
      state.levelProgress.highScores[level.number] || 0,
      finalScore
    );
    state.started = false;
    state.keysDown.clear();

    const unlockedNext = level.number < levels.length &&
      state.levelProgress.unlockedLevel === level.number;
    if (unlockedNext) state.levelProgress.unlockedLevel = level.number + 1;

    playSound("level");
    levelNotification.hidden = false;
    levelNotification.textContent = unlockedNext
      ? `Level ${level.number + 1} unlocked! ${levels[level.number].title} is ready.`
      : `Level ${level.number} complete! Your progress has been saved.`;
    settlementStatus.textContent = `${level.title} complete! Final score: ${finalScore}`;
    worldStatus.textContent = `Victory! ${level.target} crystals collected`;
    saveProgress();
    renderGameState();
    if (state.challenge.status !== "active") stopMusic();
  }

  function restartLevel() {
    state.levelRun.status = "ready";
    state.levelRun.collectedCrystalIds = new Set();
    state.levelRun.finalScore = 0;
    state.started = false;
    state.keysDown.clear();
    levelNotification.hidden = true;
    saveProgress();
    startLevel();
  }

  function restartGame() {
    const challengeWasRunning = state.challenge.status === "active";
    clearChallengeTimer();
    state.started = false;
    stopMusic();
    if (challengeWasRunning || state.challenge.status === "expired") {
      state.challenge.status = "ready";
      state.challenge.deadline = 0;
      state.challenge.remainingSeconds = 0;
      state.challenge.lastResultScore = 0;
    }
    saveProgress();
    renderGameState();
    renderChallenge();
    settlementStatus.textContent = "Progress saved — ready to explore";
    worldStatus.textContent = "Your score, crystals and challenge progress are saved";
    drawWorld(state.lastTime);
  }

  function crystalAtEvent(event) {
    const bounds = canvas.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * world.width;
    const y = ((event.clientY - bounds.top) / bounds.height) * world.height;
    return crystalDefinitions.find((crystal) =>
      !state.levelRun.collectedCrystalIds.has(crystal.id) &&
      Math.hypot(crystal.x - x, crystal.y - y) <= crystal.size * 1.5 + 8
    );
  }

  function updateCrystalSelection(event) {
    const crystal = crystalAtEvent(event);
    const selectedId = crystal ? crystal.id : null;
    if (selectedId === state.selectedCrystalId) return crystal;

    state.selectedCrystalId = selectedId;
    state.selectedObjectName = crystal ? crystal.name : "";
    renderPlayerStatus();
    drawWorld(state.lastTime);
    return crystal;
  }

  function handleCanvasClick(event) {
    if (!state.started || state.levelRun.status !== "active") {
      worldStatus.textContent = "Select an unlocked level and start it before collecting crystals";
      return;
    }

    const crystal = crystalAtEvent(event);
    if (!crystal) {
      worldStatus.textContent = "Click a glowing crystal to collect it";
      return;
    }

    const type = crystalTypesById.get(crystal.typeId);
    if (!type) throw new Error(`Missing crystal metadata: ${crystal.typeId}`);

    state.selectedCrystalId = crystal.id;
    state.selectedObjectName = crystal.name;
    if (state.levelRun.collectedCrystalIds.has(crystal.id)) {
      renderPlayerStatus();
      worldStatus.textContent = `${crystal.name} was already collected in this level`;
      return;
    }

    state.levelRun.collectedCrystalIds.add(crystal.id);
    state.collectedCrystalIds.add(crystal.id);
    state.score += crystal.reward;
    playSound("crystal", type);
    if (type.points >= 20) playSound("reward");
    state.collectionEffects.push({
      x: crystal.x,
      y: crystal.y,
      color: crystal.color,
      startedAt: performance.now()
    });
    saveProgress();
    renderGameState();
    const bonusMessage = crystal.bonus ? ` (${type.rarity} bonus: +${crystal.bonus})` : "";
    const message = `${crystal.name} collected! +${crystal.reward} points${bonusMessage}`;
    settlementStatus.textContent = message;
    worldStatus.textContent = message;
    checkChallengeProgress();
    completeLevel();
    drawWorld(state.lastTime);
  }

  startButton.addEventListener("click", startLevel);
  challengeStartButton.addEventListener("click", beginChallenge);
  restartButton.addEventListener("click", restartGame);
  levelList.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const card = event.target.closest("button[data-level]");
    if (!card || card.disabled) return;
    selectLevel(Number(card.dataset.level));
  });
  nextLevelButton.addEventListener("click", () => {
    if (state.currentLevel < state.levelProgress.unlockedLevel) {
      selectLevel(state.currentLevel + 1);
      startLevel();
    }
  });
  replayLevelButton.addEventListener("click", restartLevel);
  retryChallengeButton.addEventListener("click", retryChallenge);
  continueChallengeButton.addEventListener("click", continueChallenge);
  musicToggle.addEventListener("click", () => {
    audioSettings.musicEnabled = !audioSettings.musicEnabled;
    saveAudioPreferences();
    if (audioSettings.musicEnabled) startMusic();
    else stopMusic();
    renderAudioPreferences();
  });
  effectsToggle.addEventListener("click", () => {
    audioSettings.effectsEnabled = !audioSettings.effectsEnabled;
    saveAudioPreferences();
    applyAudioLevels();
    renderAudioPreferences();
  });
  audioVolume.addEventListener("input", () => {
    audioSettings.volume = Number(audioVolume.value) / 100;
    applyAudioLevels();
    renderAudioPreferences();
    saveAudioPreferences();
  });
  document.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("button")) {
      playSound("click");
    }
  });
  document.addEventListener("pointerdown", handleAudioGesture, { passive: true });
  window.addEventListener("keydown", handleMovementKeyDown);
  window.addEventListener("keyup", handleMovementKeyUp);
  window.addEventListener("blur", stopPlayerMovement);
  window.addEventListener("pagehide", stopPlayerMovement);
  canvas.addEventListener("click", handleCanvasClick);
  canvas.addEventListener("pointermove", (event) => {
    canvas.style.cursor = updateCrystalSelection(event) ? "pointer" : "crosshair";
  });
  window.addEventListener("resize", scheduleCanvasResize, { passive: true });
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", scheduleCanvasResize, { passive: true });
  }

  if ("ResizeObserver" in window) {
    state.resizeObserver = new ResizeObserver(resizeCanvas);
    state.resizeObserver.observe(canvas);
  }
  renderAudioPreferences();
  renderGameState();
  showRestoredProgress();
  resizeCanvas();
  if (state.challenge.status === "active") {
    updateChallengeTimer();
    if (state.challenge.status === "active") {
      state.challenge.timerId = window.setInterval(updateChallengeTimer, 1000);
    }
  }
  state.animationFrame = window.requestAnimationFrame(animate);
})();
