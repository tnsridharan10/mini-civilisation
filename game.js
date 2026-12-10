(() => {
  "use strict";

  const canvas = document.querySelector("#game-canvas");
  const startButton = document.querySelector("#start-button");
  const pauseButton = document.querySelector("#pause-button");
  const restartButton = document.querySelector("#restart-button");
  const settlementStatus = document.querySelector("#settlement-status span:last-child");
  const worldStatus = document.querySelector("#world-status");
  const levelTitle = document.querySelector("#level-title");
  const worldEnvironmentTitle = document.querySelector("#world-environment-title");
  const worldEnvironmentName = document.querySelector("#world-environment-name");
  const worldCaptionTitle = document.querySelector("#world-caption-title");
  const levelList = document.querySelector("#level-list");
  const scoreValue = document.querySelector("#score-value");
  const levelRunTimer = document.querySelector("#level-run-timer");
  const currentLevelLabel = document.querySelector(".live-indicator");
  const levelProgress = document.querySelector("#level-progress");
  const levelProgressFill = document.querySelector("#level-progress-fill");
  const levelCount = document.querySelector("#level-count");
  const playerMotionStatus = document.querySelector("#player-motion-status");
  const playerPosition = document.querySelector("#player-position");
  const crystalCount = document.querySelector("#crystal-count");
  const selectedObjectName = document.querySelector("#selected-object-name");
  const powerUpInventory = document.querySelector("#power-up-inventory");
  const activePowerUpsStatus = document.querySelector("#active-power-ups");
  const powerUpMessage = document.querySelector("#power-up-message");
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
  const levelChallengePanel = document.querySelector(".level-challenge");
  const levelChallengeStatus = document.querySelector("#level-challenge-status");
  const levelChallengeName = document.querySelector("#level-challenge-name");
  const levelChallengeCopy = document.querySelector("#level-challenge-copy");
  const levelChallengeTimer = document.querySelector("#level-challenge-timer");
  const levelChallengeProgress = document.querySelector("#level-challenge-progress");
  const levelChallengeProgressFill = document.querySelector("#level-challenge-progress-fill");
  const levelNotification = document.querySelector("#level-notification");
  const levelResult = document.querySelector("#level-result");
  const levelResultMessage = document.querySelector("#level-result-message");
  const levelFinalScore = document.querySelector("#level-final-score");
  const levelCollectedCount = document.querySelector("#level-collected-count");
  const levelCrystalPoints = document.querySelector("#level-crystal-points");
  const levelTimeTaken = document.querySelector("#level-time-taken");
  const levelBonusPoints = document.querySelector("#level-bonus-points");
  const levelAchievementsUnlocked = document.querySelector("#level-achievements-unlocked");
  const nextLevelButton = document.querySelector("#next-level-button");
  const replayLevelButton = document.querySelector("#replay-level-button");
  const drawingCanvas = document.querySelector("#drawing-canvas");
  const drawingContext = drawingCanvas.getContext("2d", { willReadFrequently: true });
  const puzzleGuideCanvas = document.querySelector("#puzzle-guide-canvas");
  const puzzleGuideContext = puzzleGuideCanvas.getContext("2d");
  const puzzleList = document.querySelector("#puzzle-list");
  const puzzleSidebar = document.querySelector("#puzzle-sidebar");
  const puzzleNumber = document.querySelector("#puzzle-number");
  const puzzleTitle = document.querySelector("#puzzle-title");
  const puzzleInstructions = document.querySelector("#puzzle-instructions");
  const puzzleReward = document.querySelector("#puzzle-reward");
  const puzzleMessage = document.querySelector("#puzzle-message");
  const puzzleProgressLabel = document.querySelector("#puzzle-progress-label");
  const puzzleModeButton = document.querySelector("#puzzle-mode-button");
  const drawingModeButton = document.querySelector("#drawing-mode-button");
  const studioModeDescription = document.querySelector("#studio-mode-description");
  const boardBadge = document.querySelector("#board-badge");
  const drawingHint = document.querySelector("#drawing-hint");
  const submitPuzzleButton = document.querySelector("#submit-puzzle-button");
  const resetPuzzleButton = document.querySelector("#reset-puzzle-button");
  const patternSelect = document.querySelector("#pattern-select");
  const drawingColor = document.querySelector("#drawing-color");
  const brushSize = document.querySelector("#brush-size");
  const brushSizeValue = document.querySelector("#brush-size-value");
  const patternSize = document.querySelector("#pattern-size");
  const patternSizeValue = document.querySelector("#pattern-size-value");
  const drawingScale = document.querySelector("#drawing-scale");
  const drawingScaleValue = document.querySelector("#drawing-scale-value");
  const drawingCopies = document.querySelector("#drawing-copies");
  const drawingCopiesValue = document.querySelector("#drawing-copies-value");
  const drawingSymmetry = document.querySelector("#drawing-symmetry");
  const undoDrawingButton = document.querySelector("#undo-drawing-button");
  const redoDrawingButton = document.querySelector("#redo-drawing-button");
  const clearDrawingButton = document.querySelector("#clear-drawing-button");
  const missionDate = document.querySelector("#mission-date");
  const missionCompletionCount = document.querySelector("#mission-completion-count");
  const missionTotalReward = document.querySelector("#mission-total-reward");
  const dailyMissionList = document.querySelector("#daily-mission-list");
  const missionNotification = document.querySelector("#mission-notification");
  const achievementCount = document.querySelector("#achievement-count");
  const achievementRewardTotal = document.querySelector("#achievement-reward-total");
  const achievementList = document.querySelector("#achievement-list");
  const rewardToastContainer = document.querySelector("#reward-toast-container");
  const profileAvatar = document.querySelector("#profile-avatar");
  const gamePlayerAvatar = document.querySelector("#game-player-avatar");
  const gamePlayerName = document.querySelector("#game-player-name");
  const playerNameInput = document.querySelector("#player-name-input");
  const avatarPicker = document.querySelector("#avatar-picker");
  const profileSaveStatus = document.querySelector("#profile-save-status");
  const profileCurrentLevel = document.querySelector("#profile-current-level");
  const profileTotalScore = document.querySelector("#profile-total-score");
  const profileCrystalCount = document.querySelector("#profile-crystal-count");
  const profileCompletedLevels = document.querySelector("#profile-completed-levels");
  const profileMissionCount = document.querySelector("#profile-mission-count");
  const profileAchievementCount = document.querySelector("#profile-achievement-count");
  const profilePuzzleCount = document.querySelector("#profile-puzzle-count");
  const profileLatestReward = document.querySelector("#profile-latest-reward");
  const profileResetButton = document.querySelector("#profile-reset-button");
  const editProfileButton = document.querySelector("#edit-profile-button");
  const profileCustomization = document.querySelector("#profile-customization");
  const saveProfileButton = document.querySelector("#save-profile-button");
  const backToGameButton = document.querySelector("#back-to-game-button");
  const characterAppearance = document.querySelector("#character-appearance");
  const characterOutfit = document.querySelector("#character-outfit");
  const characterColor = document.querySelector("#character-color");
  const characterAccessory = document.querySelector("#character-accessory");
  const characterEffect = document.querySelector("#character-effect");
  const shopOpenButton = document.querySelector("#shop-open-button");
  const gameShopPanel = document.querySelector("#game-shop-panel");
  const shopBackButton = document.querySelector("#shop-back-button");
  const shopCategoryList = document.querySelector("#shop-category-list");
  const shopItemList = document.querySelector("#shop-item-list");
  const shopNotification = document.querySelector("#shop-notification");
  const shopWallet = document.querySelector("#shop-wallet");
  const shopInventoryList = document.querySelector("#shop-inventory-list");
  const shopPurchaseHistory = document.querySelector("#shop-purchase-history");
  const leaderboardOpenButton = document.querySelector("#leaderboard-open-button");
  const leaderboardPanel = document.querySelector("#leaderboard-panel");
  const leaderboardBackButton = document.querySelector("#leaderboard-back-button");
  const leaderboardCategoryList = document.querySelector("#leaderboard-category-list");
  const leaderboardEntryList = document.querySelector("#leaderboard-entry-list");
  const leaderboardRankIcon = document.querySelector("#leaderboard-rank-icon");
  const leaderboardRankTitle = document.querySelector("#leaderboard-current-rank-heading");
  const leaderboardRankNumber = document.querySelector("#leaderboard-rank-number");
  const leaderboardCurrentScore = document.querySelector("#leaderboard-current-score");
  const leaderboardPreviousRank = document.querySelector("#leaderboard-previous-rank");
  const leaderboardNextRankPoints = document.querySelector("#leaderboard-next-rank-points");
  const leaderboardProgressTrack = document.querySelector("#leaderboard-progress-track");
  const leaderboardProgressFill = document.querySelector("#leaderboard-progress-fill");
  const leaderboardProgressCopy = document.querySelector("#leaderboard-progress-copy");
  const leaderboardBadgeList = document.querySelector("#leaderboard-badge-list");
  const dailyRewardsPanel = document.querySelector("#daily-rewards-panel");
  const dailyRewardDayLabel = document.querySelector("#daily-reward-day-label");
  const dailyRewardFeatured = document.querySelector("#daily-reward-featured");
  const dailyRewardTitle = document.querySelector("#daily-reward-title");
  const dailyRewardDescription = document.querySelector("#daily-reward-description");
  const claimDailyRewardButton = document.querySelector("#claim-daily-reward");
  const dailyRewardCalendar = document.querySelector("#daily-reward-calendar");
  const weeklyRewardCount = document.querySelector("#weekly-reward-count");
  const weeklyRewardProgress = document.querySelector("#weekly-reward-progress");
  const weeklyRewardFill = document.querySelector("#weekly-reward-fill");
  const weeklyRewardCopy = document.querySelector("#weekly-reward-copy");
  const dailyRewardsTotal = document.querySelector("#daily-rewards-total");
  const dailyRewardStreak = document.querySelector("#daily-reward-streak");
  const dailyRewardWeeklyProgress = document.querySelector("#daily-reward-weekly-progress");
  const dailyRewardLast = document.querySelector("#daily-reward-last");
  const dailyRewardNext = document.querySelector("#daily-reward-next");
  const latestRewardsList = document.querySelector("#latest-rewards-list");
  const dailyRewardNotification = document.querySelector("#daily-reward-notification");
  const levelPerformanceList = document.querySelector("#level-performance-list");
  const crystalRecordList = document.querySelector("#crystal-record-list");
  const scoreChartLine = document.querySelector("#score-chart-line");
  const scoreChartElement = document.querySelector("#score-chart");
  const scoreChartCurrent = document.querySelector("#score-chart-current");
  const scoreChartCaption = document.querySelector("#score-chart-caption");
  const statisticElements = {
    gamesPlayed: document.querySelector("#stat-games-played"),
    levelsCompleted: document.querySelector("#stat-levels-completed"),
    totalCrystals: document.querySelector("#stat-total-crystals"),
    totalPoints: document.querySelector("#stat-total-points"),
    challengesCompleted: document.querySelector("#stat-challenges-completed"),
    puzzlesCompleted: document.querySelector("#stat-puzzles-completed"),
    drawingsCreated: document.querySelector("#stat-drawings-created"),
    missionsCompleted: document.querySelector("#stat-missions-completed"),
    achievementsUnlocked: document.querySelector("#stat-achievements-unlocked"),
    highestScore: document.querySelector("#stat-highest-score"),
    bestLevel: document.querySelector("#stat-best-level"),
    playingTime: document.querySelector("#stat-playing-time")
  };
  const progressChartElements = {
    crystals: {
      track: document.querySelector("#chart-crystals-progress"),
      fill: document.querySelector("#chart-crystals-fill"),
      label: document.querySelector("#chart-crystals-label")
    },
    levels: {
      track: document.querySelector("#chart-levels-progress"),
      fill: document.querySelector("#chart-levels-fill"),
      label: document.querySelector("#chart-levels-label")
    },
    missions: {
      track: document.querySelector("#chart-missions-progress"),
      fill: document.querySelector("#chart-missions-fill"),
      label: document.querySelector("#chart-missions-label")
    },
    achievements: {
      track: document.querySelector("#chart-achievements-progress"),
      fill: document.querySelector("#chart-achievements-fill"),
      label: document.querySelector("#chart-achievements-label")
    }
  };
  const musicToggle = document.querySelector("#music-toggle");
  const effectsToggle = document.querySelector("#effects-toggle");
  const musicToggleState = document.querySelector("#music-toggle-state");
  const effectsToggleState = document.querySelector("#effects-toggle-state");
  const musicVolume = document.querySelector("#music-volume");
  const musicVolumeValue = document.querySelector("#music-volume-value");
  const effectsVolume = document.querySelector("#effects-volume");
  const effectsVolumeValue = document.querySelector("#effects-volume-value");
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
    { number: 1, title: "Beginner Civilization", difficulty: "Easy", target: 5, environment: "Geode Valley", environmentId: "valley", advancedChallenge: { name: "First Facets", seconds: 180, reward: 50 } },
    { number: 2, title: "Growing Settlement", difficulty: "Easy", target: 7, environment: "Geode Valley", environmentId: "valley", advancedChallenge: { name: "Sapphire Sprint", seconds: 165, reward: 60 } },
    { number: 3, title: "Emerging Society", difficulty: "Normal", target: 9, environment: "Geode Valley", environmentId: "valley", advancedChallenge: { name: "Emerald Circuit", seconds: 150, reward: 75 } },
    { number: 4, title: "Thriving Civilization", difficulty: "Normal", target: 11, environment: "Geode Valley", environmentId: "valley", advancedChallenge: { name: "Amethyst Passage", seconds: 140, reward: 90 } },
    { number: 5, title: "Grand Civilization", difficulty: "Medium", target: 13, environment: "Geode Valley", environmentId: "valley", advancedChallenge: { name: "Ruby Gauntlet", seconds: 130, reward: 110 } },
    { number: 6, title: "Crystal Confluence", difficulty: "Medium", target: 15, environment: "Geode Valley", environmentId: "valley", advancedChallenge: { name: "Diamond Drift", seconds: 120, reward: 130 } },
    { number: 7, title: "Geode Frontier", difficulty: "Hard", target: 18, environment: "Geode Valley", environmentId: "valley", advancedChallenge: { name: "Falling Shards", seconds: 110, reward: 150 } },
    { number: 8, title: "Prismatic Basin", difficulty: "Hard", target: 21, environment: "Geode Valley", environmentId: "valley", advancedChallenge: { name: "Geode Maze", seconds: 100, reward: 175 } },
    { number: 9, title: "Heart of the Valley", difficulty: "Expert", target: 23, environment: "Geode Valley", environmentId: "valley", advancedChallenge: { name: "Prism Run", seconds: 90, reward: 200 } },
    { number: 10, title: "Geode Pantograph", difficulty: "Expert", target: 25, environment: "Geode Valley", environmentId: "valley", advancedChallenge: { name: "Pantograph Trial", seconds: 80, reward: 250 } },
    { number: 11, title: "Crystal Cave", difficulty: "Expert", target: 27, environment: "Crystal Cave", environmentId: "crystalCave", advancedChallenge: { name: "Cave of Echoes", seconds: 75, reward: 275 } },
    { number: 12, title: "Underground Mine", difficulty: "Expert", target: 29, environment: "Underground Mine", environmentId: "undergroundMine", advancedChallenge: { name: "Deep Vein Rush", seconds: 70, reward: 300 } },
    { number: 13, title: "Ice Crystal World", difficulty: "Expert", target: 31, environment: "Ice Crystal World", environmentId: "iceWorld", advancedChallenge: { name: "Frostline Run", seconds: 65, reward: 350 } },
    { number: 14, title: "Magical Forest", difficulty: "Expert", target: 33, environment: "Magical Forest", environmentId: "magicalForest", advancedChallenge: { name: "Moonlit Canopy", seconds: 60, reward: 400 } },
    { number: 15, title: "Diamond Kingdom", difficulty: "Expert", target: 35, environment: "Diamond Kingdom", environmentId: "diamondKingdom", advancedChallenge: { name: "Crown Jewel Trial", seconds: 55, reward: 500 } }
  ];
  const levelObstacleLayouts = [
    { walls: [{ x: 430, y: 350, width: 70, height: 14 }], rocks: [], movers: [{ x: 550, y: 325, axis: "x", range: 40, period: 2200, phase: 0, radius: 14 }] },
    { walls: [{ x: 440, y: 320, width: 18, height: 75 }, { x: 540, y: 320, width: 18, height: 75 }], rocks: [], movers: [{ x: 490, y: 290, axis: "x", range: 60, period: 2400, phase: 0.8, radius: 15 }] },
    { walls: [{ x: 420, y: 340, width: 70, height: 15 }, { x: 520, y: 375, width: 70, height: 15 }], rocks: [], movers: [{ x: 500, y: 300, axis: "y", range: 40, period: 2100, phase: 0.2, radius: 15 }, { x: 600, y: 340, axis: "y", range: 45, period: 2500, phase: 1.3, radius: 14 }] },
    { walls: [{ x: 430, y: 330, width: 95, height: 16 }, { x: 545, y: 350, width: 40, height: 16 }], rocks: [], movers: [{ x: 560, y: 300, axis: "x", range: 60, period: 2200, phase: 0.7, radius: 16 }] },
    { walls: [{ x: 420, y: 320, width: 16, height: 90 }, { x: 560, y: 320, width: 16, height: 90 }], rocks: [{ x: 500, y: 425, radius: 23 }], movers: [{ x: 490, y: 290, axis: "x", range: 75, period: 2200, phase: 0.3, radius: 15 }, { x: 575, y: 360, axis: "y", range: 45, period: 1900, phase: 1.1, radius: 14 }] },
    { walls: [{ x: 390, y: 340, width: 90, height: 16 }, { x: 520, y: 340, width: 90, height: 16 }], rocks: [{ x: 500, y: 445, radius: 24 }, { x: 600, y: 385, radius: 18 }], movers: [{ x: 500, y: 285, axis: "x", range: 80, period: 2100, phase: 0.6, radius: 16 }, { x: 600, y: 300, axis: "y", range: 50, period: 2300, phase: 1.4, radius: 15 }] },
    { walls: [{ x: 420, y: 300, width: 16, height: 115 }, { x: 560, y: 300, width: 16, height: 115 }], rocks: [{ x: 500, y: 450, radius: 26 }], movers: [{ x: 500, y: 280, axis: "x", range: 90, period: 2000, phase: 0.2, radius: 16 }, { x: 590, y: 350, axis: "y", range: 60, period: 2100, phase: 1.5, radius: 15 }] },
    { walls: [{ x: 390, y: 320, width: 110, height: 16 }, { x: 510, y: 365, width: 110, height: 16 }, { x: 480, y: 270, width: 16, height: 48 }], rocks: [{ x: 565, y: 420, radius: 20 }], movers: [{ x: 500, y: 290, axis: "y", range: 55, period: 1900, phase: 0.4, radius: 16 }, { x: 570, y: 345, axis: "x", range: 60, period: 2200, phase: 1.2, radius: 15 }] },
    { walls: [{ x: 400, y: 300, width: 16, height: 130 }, { x: 580, y: 300, width: 16, height: 130 }, { x: 460, y: 385, width: 65, height: 16 }], rocks: [{ x: 500, y: 455, radius: 26 }], movers: [{ x: 500, y: 270, axis: "x", range: 100, period: 1900, phase: 0.5, radius: 17 }, { x: 580, y: 350, axis: "y", range: 65, period: 2000, phase: 1.6, radius: 16 }, { x: 510, y: 410, axis: "x", range: 65, period: 2300, phase: 0.1, radius: 15 }] },
    { walls: [{ x: 365, y: 305, width: 16, height: 135 }, { x: 620, y: 305, width: 16, height: 135 }, { x: 430, y: 330, width: 65, height: 16 }, { x: 520, y: 390, width: 80, height: 16 }], rocks: [{ x: 500, y: 450, radius: 28 }], movers: [{ x: 500, y: 270, axis: "x", range: 110, period: 1800, phase: 0.3, radius: 17 }, { x: 570, y: 340, axis: "y", range: 70, period: 1900, phase: 1.1, radius: 16 }, { x: 490, y: 410, axis: "x", range: 90, period: 2100, phase: 1.8, radius: 16 }, { x: 600, y: 430, axis: "y", range: 45, period: 1700, phase: 0.8, radius: 15 }] },
    { walls: [{ x: 385, y: 285, width: 18, height: 150 }, { x: 600, y: 310, width: 18, height: 145 }, { x: 450, y: 355, width: 100, height: 16 }], rocks: [{ x: 530, y: 455, radius: 24 }], movers: [{ x: 500, y: 250, axis: "x", range: 125, period: 1750, phase: 0.4, radius: 18 }, { x: 550, y: 380, axis: "y", range: 70, period: 1850, phase: 1.2, radius: 17 }, { x: 420, y: 540, axis: "x", range: 45, period: 2100, phase: 0.7, radius: 15 }] },
    { walls: [{ x: 350, y: 300, width: 18, height: 180 }, { x: 635, y: 300, width: 18, height: 180 }, { x: 420, y: 315, width: 95, height: 15 }, { x: 500, y: 420, width: 110, height: 16 }], rocks: [{ x: 560, y: 565, radius: 24 }, { x: 590, y: 275, radius: 20 }], movers: [{ x: 500, y: 265, axis: "x", range: 145, period: 1650, phase: 0.9, radius: 18 }, { x: 570, y: 350, axis: "y", range: 90, period: 1800, phase: 1.1, radius: 17 }, { x: 390, y: 555, axis: "x", range: 65, period: 2050, phase: 1.7, radius: 16 }] },
    { walls: [{ x: 400, y: 280, width: 16, height: 180 }, { x: 585, y: 280, width: 16, height: 180 }, { x: 430, y: 360, width: 65, height: 16 }, { x: 510, y: 320, width: 65, height: 16 }], rocks: [{ x: 550, y: 560, radius: 26 }], movers: [{ x: 500, y: 255, axis: "x", range: 120, period: 1550, phase: 0.1, radius: 18 }, { x: 555, y: 365, axis: "y", range: 90, period: 1700, phase: 1.8, radius: 18 }, { x: 410, y: 560, axis: "x", range: 70, period: 1900, phase: 2.2, radius: 16 }, { x: 610, y: 470, axis: "y", range: 50, period: 1650, phase: 0.5, radius: 16 }] },
    { walls: [{ x: 360, y: 300, width: 16, height: 195 }, { x: 625, y: 300, width: 16, height: 195 }, { x: 410, y: 325, width: 95, height: 16 }, { x: 500, y: 390, width: 105, height: 16 }, { x: 445, y: 460, width: 110, height: 16 }], rocks: [{ x: 560, y: 585, radius: 27 }, { x: 560, y: 285, radius: 20 }], movers: [{ x: 500, y: 240, axis: "x", range: 150, period: 1450, phase: 0.6, radius: 19 }, { x: 550, y: 360, axis: "y", range: 100, period: 1600, phase: 1.4, radius: 18 }, { x: 400, y: 575, axis: "x", range: 60, period: 1850, phase: 2.1, radius: 17 }, { x: 610, y: 485, axis: "y", range: 55, period: 1500, phase: 0.9, radius: 16 }] },
    { walls: [{ x: 350, y: 270, width: 18, height: 200 }, { x: 632, y: 270, width: 18, height: 200 }, { x: 415, y: 315, width: 90, height: 16 }, { x: 510, y: 390, width: 100, height: 16 }, { x: 430, y: 435, width: 120, height: 16 }], rocks: [{ x: 500, y: 570, radius: 22 }, { x: 575, y: 255, radius: 21 }], movers: [{ x: 500, y: 235, axis: "x", range: 160, period: 1400, phase: 0.2, radius: 19 }, { x: 575, y: 350, axis: "y", range: 115, period: 1550, phase: 1.6, radius: 18 }, { x: 350, y: 540, axis: "x", range: 60, period: 1750, phase: 2.3, radius: 17 }, { x: 610, y: 500, axis: "y", range: 60, period: 1450, phase: 0.8, radius: 17 }] }
  ];
  const environmentLayouts = {
    crystalCave: { angle: -0.22, scaleX: 0.9, scaleY: 0.82 },
    undergroundMine: { angle: 0.48, scaleX: 0.86, scaleY: 0.9 },
    iceWorld: { angle: -0.72, scaleX: 0.92, scaleY: 0.88 },
    magicalForest: { angle: 1.08, scaleX: 0.84, scaleY: 0.9 },
    diamondKingdom: { angle: 1.82, scaleX: 0.9, scaleY: 0.84 }
  };
  const environmentThemes = {
    crystalCave: {
      sky: "#17142d", ground: "#312844", glow: "#9375ff", accent: "#c5a6ff",
      label: "CRYSTAL CAVE"
    },
    undergroundMine: {
      sky: "#30251f", ground: "#4b382d", glow: "#e9a64e", accent: "#f4ce79",
      label: "UNDERGROUND MINE"
    },
    iceWorld: {
      sky: "#173550", ground: "#39708d", glow: "#86e9ff", accent: "#d8f8ff",
      label: "ICE CRYSTAL WORLD"
    },
    magicalForest: {
      sky: "#163c35", ground: "#28634b", glow: "#70e6b2", accent: "#c8f29b",
      label: "MAGICAL FOREST"
    },
    diamondKingdom: {
      sky: "#191c48", ground: "#34477a", glow: "#a9eaff", accent: "#fff0a8",
      label: "DIAMOND KINGDOM"
    }
  };

  const powerUpDefinitions = [
    { id: "speed-boost", name: "Speed Boost", icon: "➤", color: "#f4ce69", durationSeconds: 12, description: "Move 60% faster for 12 seconds." },
    { id: "crystal-magnet", name: "Crystal Magnet", icon: "⌕", color: "#8ce8e0", durationSeconds: 14, description: "Automatically collect nearby crystals for 14 seconds." },
    { id: "shield", name: "Shield Power", icon: "⬡", color: "#8eb9ff", durationSeconds: 12, description: "Pass through moving hazards without collision penalties for 12 seconds." },
    { id: "time-bonus", name: "Time Bonus", icon: "◷", color: "#d3a0ff", durationSeconds: 0, timeBonusSeconds: 30, description: "Add 30 seconds to active game timers." },
    { id: "double-score", name: "Double Score", icon: "×2", color: "#ff9fbc", durationSeconds: 12, description: "Double gameplay points earned for 12 seconds." }
  ];
  const powerUpDefinitionsById = new Map(
    powerUpDefinitions.map((powerUp) => [powerUp.id, powerUp])
  );
  const powerUpPickups = [
    { id: "power-up-level-1", level: 1, type: "speed-boost", x: 120, y: 120 },
    { id: "power-up-level-2", level: 2, type: "crystal-magnet", x: 880, y: 560 },
    { id: "power-up-level-3", level: 3, type: "shield", x: 120, y: 560 },
    { id: "power-up-level-4", level: 4, type: "time-bonus", x: 880, y: 120 },
    { id: "power-up-level-5", level: 5, type: "double-score", x: 80, y: 350 },
    { id: "power-up-level-6", level: 6, type: "speed-boost", x: 920, y: 350 },
    { id: "power-up-level-7", level: 7, type: "crystal-magnet", x: 260, y: 110 },
    { id: "power-up-level-8", level: 8, type: "shield", x: 740, y: 570 },
    { id: "power-up-level-9", level: 9, type: "time-bonus", x: 100, y: 490 },
    { id: "power-up-level-10", level: 10, type: "double-score", x: 900, y: 200 },
    { id: "power-up-level-11", level: 11, type: "speed-boost", x: 150, y: 550 },
    { id: "power-up-level-12", level: 12, type: "crystal-magnet", x: 850, y: 130 },
    { id: "power-up-level-13", level: 13, type: "shield", x: 160, y: 150 },
    { id: "power-up-level-14", level: 14, type: "time-bonus", x: 840, y: 550 },
    { id: "power-up-level-15", level: 15, type: "double-score", x: 500, y: 120 }
  ].map((pickup) => ({ ...pickup, size: 22 }));
  const powerUpPickupIds = new Set(powerUpPickups.map((pickup) => pickup.id));

  function defaultPowerUpProgress() {
    return {
      inventory: Object.fromEntries(powerUpDefinitions.map((powerUp) => [powerUp.id, 0])),
      collectedPickupIds: [],
      usedIds: [],
      active: {}
    };
  }

  function normalizePowerUpProgress(progress, purchasedPowerUps = {}) {
    const defaults = defaultPowerUpProgress();
    const savedInventory = progress && progress.inventory && typeof progress.inventory === "object"
      ? progress.inventory
      : {};
    const pickupCounts = powerUpPickups.reduce((counts, pickup) => {
      counts[pickup.type] = (counts[pickup.type] || 0) + 1;
      return counts;
    }, {});
    let needsSave = !progress || typeof progress !== "object";
    const inventory = {};
    powerUpDefinitions.forEach((powerUp) => {
      const count = savedInventory[powerUp.id];
      const purchasedCount = Number.isSafeInteger(purchasedPowerUps[powerUp.id]) &&
        purchasedPowerUps[powerUp.id] >= 0
        ? purchasedPowerUps[powerUp.id]
        : 0;
      const inventoryLimit = (pickupCounts[powerUp.id] || 0) + purchasedCount;
      const normalizedCount = Number.isSafeInteger(count) && count >= 0
        ? Math.min(count, inventoryLimit)
        : 0;
      inventory[powerUp.id] = normalizedCount;
      if (normalizedCount !== count) needsSave = true;
    });

    const collectedPickupIds = Array.isArray(progress && progress.collectedPickupIds)
      ? Array.from(new Set(progress.collectedPickupIds.filter((id) => powerUpPickupIds.has(id))))
      : [];
    if (!Array.isArray(progress && progress.collectedPickupIds)) needsSave = true;

    const usedIds = Array.isArray(progress && progress.usedIds)
      ? Array.from(new Set(progress.usedIds.filter((id) => powerUpDefinitionsById.has(id))))
      : [];
    if (!Array.isArray(progress && progress.usedIds)) needsSave = true;

    const savedActive = progress && progress.active && typeof progress.active === "object"
      ? progress.active
      : {};
    const active = {};
    powerUpDefinitions.forEach((powerUp) => {
      const expiresAt = savedActive[powerUp.id];
      if (powerUp.durationSeconds > 0 && Number.isSafeInteger(expiresAt) && expiresAt > Date.now()) {
        active[powerUp.id] = expiresAt;
      } else if (expiresAt !== undefined) {
        needsSave = true;
      }
    });
    if (!progress || !progress.active || typeof progress.active !== "object") needsSave = true;

    return { ...defaults, inventory, collectedPickupIds, usedIds, active, needsSave };
  }

  function defaultLevelChallengeState(levelNumber, status = "ready") {
    const level = levels[levelNumber - 1];
    return {
      status,
      deadline: 0,
      remainingSeconds: level.advancedChallenge.seconds,
      bonusClaimed: status === "completed"
    };
  }

  function movingObstaclePosition(obstacle, time) {
    const offset = Math.sin(time / obstacle.period + obstacle.phase) * obstacle.range;
    return {
      x: obstacle.x + (obstacle.axis === "x" ? offset : 0),
      y: obstacle.y + (obstacle.axis === "y" ? offset : 0)
    };
  }

  function obstaclesForLevel(levelNumber, time = performance.now()) {
    const layout = levelObstacleLayouts[levelNumber - 1];
    return [
      ...layout.walls.map((wall) => ({ kind: "wall", ...wall })),
      ...layout.rocks.map((rock) => ({ kind: "rock", ...rock })),
      ...layout.movers.map((mover) => ({
        kind: "mover",
        ...movingObstaclePosition(mover, time),
        radius: mover.radius
      }))
    ];
  }

  function collisionPenetration(x, y, obstacles) {
    return obstacles.reduce((total, obstacle) => {
      if (obstacle.kind === "wall") {
        const right = obstacle.x + obstacle.width;
        const bottom = obstacle.y + obstacle.height;
        const closestX = Math.max(obstacle.x, Math.min(x, right));
        const closestY = Math.max(obstacle.y, Math.min(y, bottom));
        const distance = Math.hypot(x - closestX, y - closestY);
        const inside = x >= obstacle.x && x <= right && y >= obstacle.y && y <= bottom;
        const depth = inside
          ? playerRadius + Math.min(x - obstacle.x, right - x, y - obstacle.y, bottom - y)
          : playerRadius - distance;
        return total + Math.max(0, depth);
      }
      return total + Math.max(0, playerRadius + obstacle.radius - Math.hypot(x - obstacle.x, y - obstacle.y));
    }, 0);
  }

  function canMoveTo(x, y, fromX, fromY, obstacles) {
    const nextPenetration = collisionPenetration(x, y, obstacles);
    if (nextPenetration === 0) return true;
    return collisionPenetration(fromX, fromY, obstacles) - nextPenetration > 0.1;
  }
  const challenges = [
    { number: 1, target: 5, seconds: 120, bonus: 50 },
    { number: 2, target: 10, seconds: 110, bonus: 75 },
    { number: 3, target: 15, seconds: 100, bonus: 100 },
    { number: 4, target: 20, seconds: 90, bonus: 150 },
    { number: 5, target: 25, seconds: 80, bonus: 200 }
  ];
  const drawingPatterns = {
    circle: [Array.from({ length: 49 }, (_, index) => {
      const angle = (Math.PI * 2 * index) / 48;
      return [0.5 + Math.cos(angle) * 0.46, 0.5 + Math.sin(angle) * 0.46];
    })],
    triangle: [[[0.5, 0.04], [0.94, 0.88], [0.06, 0.88], [0.5, 0.04]]],
    square: [[[0.12, 0.12], [0.88, 0.12], [0.88, 0.88], [0.12, 0.88], [0.12, 0.12]]],
    diamond: [[[0.5, 0.04], [0.94, 0.5], [0.5, 0.96], [0.06, 0.5], [0.5, 0.04]]],
    star: [Array.from({ length: 11 }, (_, index) => {
      const angle = -Math.PI / 2 + (Math.PI * 2 * index) / 10;
      const radius = index % 2 === 0 ? 0.47 : 0.2;
      return [0.5 + Math.cos(angle) * radius, 0.5 + Math.sin(angle) * radius];
    })],
    flower: Array.from({ length: 7 }, (_, petalIndex) => {
      const centerX = petalIndex === 6 ? 0.5 : 0.5 + Math.cos((Math.PI * 2 * petalIndex) / 6) * 0.23;
      const centerY = petalIndex === 6 ? 0.5 : 0.5 + Math.sin((Math.PI * 2 * petalIndex) / 6) * 0.23;
      const radius = petalIndex === 6 ? 0.11 : 0.2;
      return Array.from({ length: 25 }, (_, index) => {
        const angle = (Math.PI * 2 * index) / 24;
        return [centerX + Math.cos(angle) * radius, centerY + Math.sin(angle) * radius];
      });
    }),
    crystal: [[[0.5, 0.03], [0.83, 0.25], [0.73, 0.75], [0.5, 0.97], [0.27, 0.75], [0.17, 0.25], [0.5, 0.03]]],
    geode: [
      Array.from({ length: 49 }, (_, index) => {
        const angle = (Math.PI * 2 * index) / 48;
        return [0.5 + Math.cos(angle) * 0.47, 0.5 + Math.sin(angle) * 0.47];
      }),
      Array.from({ length: 41 }, (_, index) => {
        const angle = (Math.PI * 2 * index) / 40;
        return [0.5 + Math.cos(angle) * 0.32, 0.5 + Math.sin(angle) * 0.32];
      }),
      [[0.24, 0.58], [0.38, 0.25], [0.49, 0.64], [0.64, 0.31], [0.76, 0.58], [0.69, 0.77], [0.5, 0.66], [0.33, 0.78], [0.24, 0.58]]
    ]
  };
  const puzzles = [
    {
      id: 1,
      title: "Crystal Facet",
      difficulty: "Easy",
      points: 100,
      accuracyBonus: 50,
      drawingSetup: { pattern: "crystal", patternSize: 210, copies: 0, symmetry: false },
      instructions: "Trace the six glowing facets of the crystal. Use Pencil to follow the outline or stamp a Crystal pattern at its center.",
      targets: [{ pattern: "crystal", x: 0.5, y: 0.5, size: 210 }]
    },
    {
      id: 2,
      title: "Geometric Orbit",
      difficulty: "Easy",
      points: 125,
      accuracyBonus: 60,
      drawingSetup: { pattern: "circle", patternSize: 330, copies: 0, symmetry: false },
      instructions: "Complete the nested circle, square, and diamond. Set Copies to 0 for each centered shape, then submit your geometric design.",
      targets: [
        { pattern: "circle", x: 0.5, y: 0.5, size: 330 },
        { pattern: "square", x: 0.5, y: 0.5, size: 255 },
        { pattern: "diamond", x: 0.5, y: 0.5, size: 180 }
      ]
    },
    {
      id: 3,
      title: "Mirror Bloom",
      difficulty: "Normal",
      points: 150,
      accuracyBonus: 75,
      drawingSetup: { pattern: "flower", patternSize: 150, copies: 1, symmetry: true },
      instructions: "Draw the flower on the left and reflect it across the center line. Turn on Mirror symmetry and stamp a Flower pattern to make a balanced design.",
      targets: [
        { pattern: "flower", x: 0.34, y: 0.5, size: 150 },
        { pattern: "flower", x: 0.66, y: 0.5, size: 150 }
      ]
    },
    {
      id: 4,
      title: "Crystal Echo",
      difficulty: "Hard",
      points: 175,
      accuracyBonus: 90,
      drawingSetup: { pattern: "crystal", patternSize: 125, copies: 2, symmetry: false },
      instructions: "Create a chain of three crystals. Set Copies to 2, leave Mirror symmetry off, and stamp a Crystal at the left marker.",
      targets: [
        { pattern: "crystal", x: 0.17, y: 0.5, size: 125 },
        { pattern: "crystal", x: 0.47, y: 0.5, size: 125 },
        { pattern: "crystal", x: 0.77, y: 0.5, size: 125 }
      ]
    },
    {
      id: 5,
      title: "Geode Heart",
      difficulty: "Expert",
      points: 200,
      accuracyBonus: 100,
      drawingSetup: { pattern: "geode", patternSize: 300, copies: 0, symmetry: false },
      instructions: "Trace the layered rings and inner facets of a geode. Stamp a Geode pattern in the center or draw each contour by hand.",
      targets: [{ pattern: "geode", x: 0.5, y: 0.5, size: 300 }]
    }
  ];
  const dailyMissionDefinitions = [
    { id: "collect-five-crystals", title: "Crystal Collector", description: "Collect 5 crystals today.", metric: "crystals", target: 5, reward: 25 },
    { id: "collect-ten-crystals", title: "Crystal Seeker", description: "Collect 10 crystals today.", metric: "crystals", target: 10, reward: 40 },
    { id: "complete-two-puzzles", title: "Geode Puzzle Solver", description: "Complete 2 different geode puzzles today.", metric: "puzzles", target: 2, reward: 50 },
    { id: "draw-three-patterns", title: "Pattern Practice", description: "Stamp 3 geometric patterns today.", metric: "patterns", target: 3, reward: 35 },
    { id: "earn-one-hundred-points", title: "Daily Score", description: "Earn 100 gameplay points today.", metric: "points", target: 100, reward: 40 }
  ];
  const achievementDefinitions = [
    { id: "first-crystal", title: "First Crystal", description: "Collect your first crystal.", icon: "✧", reward: 50 },
    { id: "crystal-hunter", title: "Crystal Hunter", description: "Collect all 25 crystals.", icon: "◆", reward: 150 },
    { id: "crystal-collector", title: "Crystal Collector", description: "Collect 10 crystals.", icon: "✦", reward: 100 },
    { id: "ruby-hunter", title: "Ruby Hunter", description: "Collect 10 Ruby crystals.", icon: "♥", reward: 125 },
    { id: "diamond-master", title: "Diamond Master", description: "Collect 5 Diamond crystals.", icon: "◇", reward: 175 },
    { id: "geode-master", title: "Geode Master", description: "Complete 10 puzzle attempts. Replays count.", icon: "◈", reward: 200 },
    { id: "pattern-artist", title: "Pattern Artist", description: "Create 10 drawings or pattern stamps.", icon: "✿", reward: 150 },
    { id: "score-champion", title: "Score Champion", description: "Earn 500 total game points.", icon: "★", reward: 250 },
    { id: "level-explorer", title: "Level Explorer", description: "Complete 5 levels.", icon: "⬡", reward: 150 },
    { id: "speed-champion", title: "Speed Champion", description: "Complete a level before its timer expires.", icon: "⚡", reward: 150 },
    { id: "power-up-expert", title: "Power-Up Expert", description: "Activate all five types of power-ups.", icon: "✧", reward: 150 },
    { id: "mission-master", title: "Mission Master", description: "Complete 10 daily missions.", icon: "✓", reward: 200 }
  ];
  const profileAvatars = [
    { id: "amethyst", label: "Amethyst", glyph: "◆", color: "#b78cff" },
    { id: "moonstone", label: "Moonstone", glyph: "☾", color: "#b9e5e8" },
    { id: "citrine", label: "Citrine", glyph: "✦", color: "#f4ce69" },
    { id: "rose-quartz", label: "Rose Quartz", glyph: "✿", color: "#f08cbd" },
    { id: "aquamarine", label: "Aquamarine", glyph: "◈", color: "#67d6d1" },
    { id: "emerald", label: "Emerald", glyph: "❋", color: "#83b66b" },
    { id: "ruby", label: "Ruby", glyph: "♥", color: "#ec5366" },
    { id: "star", label: "Star", glyph: "★", color: "#d9c2ff" },
    { id: "prismatic-warden", label: "Prismatic Warden", glyph: "✺", color: "#e0b9ff", shopItemId: "prismatic-avatar" }
  ];
  const leaderboardRankTiers = [
    { rank: 1, title: "Diamond Champion", minimumScore: 7000, icon: "✦", rewardPoints: 800, rewardCrystal: "diamond", rewardCrystals: 1 },
    { rank: 2, title: "Crystal Master", minimumScore: 3500, icon: "◆", rewardPoints: 400, rewardCrystal: "emerald", rewardCrystals: 1 },
    { rank: 3, title: "Ruby Expert", minimumScore: 1500, icon: "♦", rewardPoints: 200, rewardCrystal: "sapphire", rewardCrystals: 1 },
    { rank: 4, title: "Sapphire Explorer", minimumScore: 500, icon: "◇", rewardPoints: 100, rewardCrystal: "ruby", rewardCrystals: 1 },
    { rank: 5, title: "Emerald Hunter", minimumScore: 0, icon: "❋", rewardPoints: 0, rewardCrystal: "", rewardCrystals: 0 }
  ];
  const leaderboardCategories = [
    { id: "all-time", label: "All-Time Top Players" },
    { id: "weekly", label: "Weekly Top Players" },
    { id: "daily", label: "Daily Top Players" },
    { id: "highest-scores", label: "Highest Scores" },
    { id: "most-crystals", label: "Most Crystals Collected" },
    { id: "most-levels", label: "Most Levels Completed" }
  ];
  const customizationChoices = {
    appearance: ["explorer", "sprite", "guardian"],
    outfit: ["trailblazer", "royal", "frostbound"],
    accessory: ["none", "crown", "goggles", "leaf", "prismatic-crown", "geode-backpack", "forest-moth"],
    effect: ["none", "sparkles", "aura"]
  };
  const challengeStatuses = ["ready", "active", "success", "expired", "complete"];
  const crystalTypes = [
    { id: "ruby", name: "Ruby Crystal", description: "A vivid red gem from warm, iron-rich stone.", rarity: "Uncommon", points: 10, bonus: 2, color: "#ec5366" },
    { id: "sapphire", name: "Sapphire Crystal", description: "A deep blue crystal formed in cool geode pockets.", rarity: "Rare", points: 15, bonus: 5, color: "#5b9cff" },
    { id: "emerald", name: "Emerald Crystal", description: "A bright green shard carrying the valley's natural energy.", rarity: "Uncommon", points: 20, bonus: 2, color: "#55d48b" },
    { id: "amethyst", name: "Amethyst Crystal", description: "A violet crystal prized for its clear faceted glow.", rarity: "Rare", points: 25, bonus: 5, color: "#b78cff" },
    { id: "diamond", name: "Diamond Crystal", description: "A brilliant, exceptionally rare crystal from the deepest seam.", rarity: "Legendary", points: 50, bonus: 15, color: "#d8f6ff" },
    { id: "opal", name: "Cave Opal", description: "An iridescent stone hidden among deep cave crystals.", rarity: "Rare", points: 18, bonus: 8, color: "#d69bff" },
    { id: "obsidian", name: "Obsidian Shard", description: "A dark volcanic crystal recovered from the mine.", rarity: "Uncommon", points: 14, bonus: 5, color: "#7783a8" },
    { id: "frost", name: "Frost Crystal", description: "A clear ice-born crystal from the frozen peaks.", rarity: "Rare", points: 20, bonus: 10, color: "#a9f3ff" },
    { id: "starbloom", name: "Starbloom Crystal", description: "A luminous forest gem that glows beneath the canopy.", rarity: "Rare", points: 18, bonus: 8, color: "#a9f58c" },
    { id: "crown-diamond", name: "Crown Diamond", description: "A royal diamond guarded in the heart of the kingdom.", rarity: "Legendary", points: 30, bonus: 20, color: "#fff0a8" },
    { id: "legacy-amethyst", name: "Amethyst", description: "A purple crystal discovered in the original geode valley.", rarity: "Rare", points: 25, bonus: 0, color: "#b78cff" },
    { id: "legacy-rose-quartz", name: "Rose Quartz", description: "A soft pink mineral from the valley floor.", rarity: "Common", points: 10, bonus: 0, color: "#f08cbd" },
    { id: "legacy-citrine", name: "Citrine", description: "A golden stone warmed by the valley sun.", rarity: "Common", points: 10, bonus: 0, color: "#f4ce69" },
    { id: "legacy-aquamarine", name: "Aquamarine", description: "A cool blue-green crystal from a hidden spring.", rarity: "Uncommon", points: 10, bonus: 0, color: "#67d6d1" },
    { id: "legacy-geode-heart", name: "Geode Heart", description: "A luminous cluster gathered from the central geode.", rarity: "Rare", points: 20, bonus: 0, color: "#9b8cff" },
    { id: "legacy-moonstone", name: "Moonstone", description: "A pale crystal with a gentle pearly sheen.", rarity: "Uncommon", points: 10, bonus: 0, color: "#b9e5e8" },
    { id: "prismatic", name: "Prismatic Crystal", description: "An exclusive crystal earned through a full week of daily discoveries.", rarity: "Exclusive", points: 0, bonus: 0, color: "#d9c2ff", rewardOnly: true }
  ];
  const crystalTypesById = new Map(crystalTypes.map((type) => [type.id, type]));
  const dailyRewardCrystalIds = ["ruby", "sapphire", "emerald", "amethyst", "diamond", "prismatic"];
  const dailyLoginRewards = [
    { day: 1, title: "10 Ruby Crystals", crystal: "ruby", quantity: 10 },
    { day: 2, title: "15 Sapphire Crystals", crystal: "sapphire", quantity: 15 },
    { day: 3, title: "20 Emerald Crystals", crystal: "emerald", quantity: 20 },
    { day: 4, title: "25 Amethyst Crystals", crystal: "amethyst", quantity: 25 },
    { day: 5, title: "2 Diamond Crystals", crystal: "diamond", quantity: 2 },
    { day: 6, title: "50 Bonus Points", points: 50 },
    { day: 7, title: "Special Mystery Reward", mystery: true }
  ];
  const mysteryRewardOptions = [
    { crystal: "ruby", quantity: 3, title: "Ruby Cache" },
    { crystal: "sapphire", quantity: 2, title: "Sapphire Cache" },
    { crystal: "emerald", quantity: 2, title: "Emerald Cache" },
    { crystal: "amethyst", quantity: 1, title: "Amethyst Cache" },
    { crystal: "diamond", quantity: 1, title: "Diamond Cache" },
    { points: 75, title: "Mystery Bonus Score" }
  ];
  const weeklyReward = { crystal: "prismatic", quantity: 1, points: 100 };
  const shopCategories = [
    { id: "all", label: "All Items" },
    { id: "power-ups", label: "Power-Ups" },
    { id: "avatars", label: "Avatars" },
    { id: "accessories", label: "Accessories" },
    { id: "special", label: "Special Rewards" }
  ];
  const shopItemDefinitions = [
    { id: "speed-boost", name: "Speed Boost", description: "Move 60% faster for 12 seconds.", icon: "➤", category: "power-ups", currency: "ruby", price: 20, powerUpId: "speed-boost", repeatable: true },
    { id: "crystal-magnet", name: "Crystal Magnet", description: "Automatically collect nearby visible crystals for 14 seconds.", icon: "⌕", category: "power-ups", currency: "sapphire", price: 25, powerUpId: "crystal-magnet", repeatable: true },
    { id: "shield-power", name: "Shield Power", description: "Pass through moving hazards without collision penalties for 12 seconds.", icon: "⬡", category: "power-ups", currency: "emerald", price: 30, powerUpId: "shield", repeatable: true },
    { id: "time-bonus", name: "Time Bonus", description: "Add 30 seconds to active game timers.", icon: "◷", category: "power-ups", currency: "amethyst", price: 35, powerUpId: "time-bonus", repeatable: true },
    { id: "double-score", name: "Double Score", description: "Double gameplay points earned for 12 seconds.", icon: "×2", category: "power-ups", currency: "diamond", price: 2, powerUpId: "double-score", repeatable: true },
    { id: "prismatic-avatar", name: "Special Avatar · Prismatic Warden", description: "Unlock and equip the radiant Prismatic Warden avatar.", icon: "✺", category: "avatars", currency: "ruby", price: 100, avatarId: "prismatic-warden" },
    { id: "prismatic-crown", name: "Prismatic Crown", description: "A brilliant crown accessory for your explorer.", icon: "♛", category: "accessories", currency: "amethyst", price: 12, accessoryId: "prismatic-crown" },
    { id: "geode-backpack", name: "Geode Backpack", description: "A sturdy pack lined with luminous geode facets.", icon: "▣", category: "accessories", currency: "sapphire", price: 20, accessoryId: "geode-backpack" },
    { id: "forest-moth", name: "Forest Moth Companion", description: "A tiny glowing companion from the Magical Forest.", icon: "❋", category: "accessories", currency: "emerald", price: 25, accessoryId: "forest-moth" },
    { id: "mystery-geode-cache", name: "Mystery Geode Cache", description: "Open a sealed cache for a random crystal bundle or bonus points.", icon: "◈", category: "special", currency: "ruby", price: 50, mystery: true, repeatable: true }
  ];
  const shopMysteryRewards = [
    { crystal: "ruby", quantity: 5, title: "Ruby Bundle" },
    { crystal: "sapphire", quantity: 3, title: "Sapphire Bundle" },
    { crystal: "emerald", quantity: 3, title: "Emerald Bundle" },
    { crystal: "amethyst", quantity: 2, title: "Amethyst Bundle" },
    { crystal: "diamond", quantity: 1, title: "Diamond Find" },
    { points: 100, title: "Bonus Score" }
  ];
  function createCrystal(id, typeId, x, y, size, phase, options = {}) {
    const type = crystalTypesById.get(typeId);
    if (!type) throw new Error(`Unknown crystal type: ${typeId}`);
    const specialBonus = options.specialBonus || 0;
    return {
      id,
      typeId,
      name: options.name || type.name,
      x,
      y,
      size,
      color: type.color,
      reward: type.points + type.bonus + specialBonus,
      bonus: type.bonus,
      specialBonus,
      hidden: options.hidden === true,
      requiredLevel: options.requiredLevel || 1,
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
    createCrystal("diamond-south", "diamond", 480, 95, 26, 2.7),
    createCrystal("cave-opal", "opal", 455, 122, 29, 1.4, { requiredLevel: 11 }),
    createCrystal("cave-heart", "diamond", 565, 238, 31, 2.6, { name: "Cave Heart", hidden: true, requiredLevel: 11, specialBonus: 75 }),
    createCrystal("mine-obsidian", "obsidian", 390, 510, 27, 0.9, { requiredLevel: 11 }),
    createCrystal("mine-ruby", "ruby", 620, 468, 25, 2.2, { name: "Mine Ruby", hidden: true, requiredLevel: 11, specialBonus: 40 }),
    createCrystal("ice-frost", "frost", 440, 184, 28, 1.8, { requiredLevel: 11 }),
    createCrystal("ice-sapphire", "sapphire", 590, 510, 26, 3.1, { name: "Frost Sapphire", hidden: true, requiredLevel: 11, specialBonus: 45 }),
    createCrystal("forest-starbloom", "starbloom", 365, 475, 27, 0.5, { requiredLevel: 11 }),
    createCrystal("forest-emerald", "emerald", 650, 310, 25, 2.7, { name: "Moonlit Emerald", hidden: true, requiredLevel: 11, specialBonus: 40 }),
    createCrystal("kingdom-crown", "crown-diamond", 450, 180, 30, 2.0, { requiredLevel: 11 }),
    createCrystal("kingdom-diamond", "diamond", 590, 470, 27, 3.8, { name: "Royal Diamond", hidden: true, requiredLevel: 11, specialBonus: 100 })
  ];
  const crystalDefinitionsById = new Map(crystalDefinitions.map((crystal) => [crystal.id, crystal]));
  const scoredCrystalTypes = ["ruby", "sapphire", "emerald", "amethyst", "diamond"];
  function crystalScoreCategory(typeId) {
    const normalizedId = typeId.replace(/^legacy-/, "");
    if (normalizedId.includes("diamond")) return "diamond";
    return scoredCrystalTypes.includes(normalizedId) ? normalizedId : "";
  }

  function countCrystalTypes(crystalIds) {
    const counts = Object.fromEntries(scoredCrystalTypes.map((type) => [type, 0]));
    crystalIds.forEach((id) => {
      const crystal = crystalDefinitionsById.get(id);
      const category = crystal ? crystalScoreCategory(crystal.typeId) : "";
      if (category) counts[category] += 1;
    });
    return counts;
  }

  const crystalLayoutIndexes = new Map(
    crystalDefinitions.map((crystal, index) => [crystal.id, index])
  );

  function getCrystalPosition(crystal) {
    const level = levels[state.currentLevel - 1];
    const layout = environmentLayouts[level.environmentId];
    if (!layout) return { x: crystal.x, y: crystal.y };

    const angle = layout.angle;
    const cosine = Math.cos(angle);
    const sine = Math.sin(angle);
    const deltaX = crystal.x - world.width / 2;
    const deltaY = crystal.y - world.height / 2;
    const index = crystalLayoutIndexes.get(crystal.id) || 0;
    const offsetX = Math.cos(index * 2.4 + angle) * (index % 2 ? 10 : -10);
    const offsetY = Math.sin(index * 1.7 + angle) * 8;
    return {
      x: Math.max(crystal.size, Math.min(
        world.width - crystal.size,
        world.width / 2 + (deltaX * cosine - deltaY * sine) * layout.scaleX + offsetX
      )),
      y: Math.max(crystal.size, Math.min(
        world.height - crystal.size,
        world.height / 2 + (deltaX * sine + deltaY * cosine) * layout.scaleY + offsetY
      ))
    };
  }

  function isHiddenCrystalRevealed(crystal, position = getCrystalPosition(crystal)) {
    return !crystal.hidden ||
      Math.hypot(state.player.x - position.x, state.player.y - position.y) <= 135;
  }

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
        {
          ...run,
          collectedCrystalIds: new Set(run.collectedCrystalIds),
          achievementUnlockIds: new Set(run.achievementUnlockIds || [])
        }
      ]))
    },
    powerUps: {
      inventory: { ...savedProgress.powerUpProgress.inventory },
      collectedPickupIds: new Set(savedProgress.powerUpProgress.collectedPickupIds),
      usedIds: new Set(savedProgress.powerUpProgress.usedIds),
      activeUntil: new Map(Object.entries(savedProgress.powerUpProgress.active)),
      lastRenderedSeconds: new Map()
    },
    shopProgress: {
      ...savedProgress.shopProgress,
      spentCrystals: { ...savedProgress.shopProgress.spentCrystals },
      bonusCrystals: { ...savedProgress.shopProgress.bonusCrystals },
      purchasedItems: [...savedProgress.shopProgress.purchasedItems],
      purchasedCounts: { ...savedProgress.shopProgress.purchasedCounts },
      purchasedPowerUps: { ...savedProgress.shopProgress.purchasedPowerUps },
      purchaseHistory: savedProgress.shopProgress.purchaseHistory.map((entry) => ({ ...entry }))
    },
    shopNeedsSave: Boolean(savedProgress.shopNeedsSave),
    shopCategory: "all",
    shopQuantities: {},
    puzzleProgress: {
      completedPuzzleIds: new Set(savedProgress.puzzleProgress.completedPuzzleIds),
      bestAccuracy: { ...savedProgress.puzzleProgress.bestAccuracy }
    },
    dailyMissionProgress: {
      date: savedProgress.dailyMissionProgress.date,
      values: { ...savedProgress.dailyMissionProgress.values },
      completedMissionIds: new Set(savedProgress.dailyMissionProgress.completedMissionIds),
      completedPuzzleIds: new Set(savedProgress.dailyMissionProgress.completedPuzzleIds)
    },
    dailyMissionNeedsSave: Boolean(savedProgress.dailyMissionNeedsSave),
    dailyRewardProgress: {
      ...savedProgress.dailyRewardProgress,
      bonusCrystals: { ...savedProgress.dailyRewardProgress.bonusCrystals },
      history: savedProgress.dailyRewardProgress.history.map((entry) => ({ ...entry }))
    },
    dailyRewardNeedsSave: Boolean(savedProgress.dailyRewardNeedsSave),
    achievementProgress: {
      unlockedIds: new Set(savedProgress.achievementProgress.unlockedIds),
      puzzlesCompleted: savedProgress.achievementProgress.puzzlesCompleted,
      drawingsCreated: savedProgress.achievementProgress.drawingsCreated,
      missionsCompleted: savedProgress.achievementProgress.missionsCompleted,
      earnedBonusPoints: savedProgress.achievementProgress.earnedBonusPoints
    },
    playerProfile: { ...savedProgress.playerProfile },
    gameStatistics: {
      gamesPlayed: savedProgress.gameStatistics.gamesPlayed,
      totalCrystalFinds: savedProgress.gameStatistics.totalCrystalFinds,
      totalPlayingMs: savedProgress.gameStatistics.totalPlayingMs,
      highestScore: savedProgress.gameStatistics.highestScore,
      crystalTypeCounts: { ...savedProgress.gameStatistics.crystalTypeCounts },
      scoreHistory: savedProgress.gameStatistics.scoreHistory.map((entry) => ({ ...entry })),
      crystalCollectionRecords: savedProgress.gameStatistics.crystalCollectionRecords.map((entry) => ({ ...entry }))
    },
    leaderboardProgress: {
      ...savedProgress.leaderboardProgress,
      rewardedRanks: [...savedProgress.leaderboardProgress.rewardedRanks]
    },
    leaderboardCategory: "all-time",
    profileNeedsSave: Boolean(savedProgress.profileNeedsSave),
    studio: {
      mode: "puzzle",
      currentPuzzleId: 1,
      tool: "pencil",
      pattern: "crystal",
      color: "#b78cff",
      brushSize: 8,
      patternSize: 210,
      scale: 100,
      copies: 0,
      symmetry: false,
      groups: [],
      redoGroups: [],
      drafts: new Map(),
      freeGroups: [],
      freeRedoGroups: [],
      message: "",
      isDrawing: false,
      activePoints: [],
      pointerId: null
    },
    levelRun: null,
    keysDown: new Set(),
    selectedCrystalId: null,
    selectedObjectName: "",
    collectionEffects: [],
    progressNeedsSave: Boolean(savedProgress.progressNeedsSave),
    animationFrame: 0,
    lastTime: 0,
    lastUpdateTime: 0,
    lastObstacleNoticeAt: 0,
    lastObstaclePenaltyAt: -Infinity,
    resizeObserver: null,
    resizeTimeout: 0
  };
  state.levelRun = state.levelProgress.runs.get(state.currentLevel) || {
    runNumber: 0,
    collectedCrystalIds: new Set(),
    elapsedMs: 0,
    startedAt: 0,
    pausedAt: 0,
    bonusPoints: 0,
    crystalPoints: 0,
    achievementUnlockIds: new Set(),
    warningPlayed: false,
    status: "ready",
    startScore: state.score,
    finalScore: 0,
    advancedChallenge: defaultLevelChallengeState(state.currentLevel)
  };
  state.levelProgress.runs.set(state.currentLevel, state.levelRun);
  if (savedProgress.challenge.status === "active" && state.levelRun.status === "ready") {
    state.levelRun.status = "active";
    state.levelRun.startScore = state.score;
    state.levelRun.startedAt = Date.now();
    state.levelRun.pausedAt = 0;
    state.levelRun.advancedChallenge = defaultLevelChallengeState(
      state.currentLevel,
      "expired"
    );
  }
  state.started = state.levelRun.status === "active" && !state.levelRun.pausedAt;
  let audioContext = null;
  let masterGain = null;
  let musicGain = null;
  let effectsGain = null;
  let musicIntervalId = 0;
  let musicNoteIndex = 0;
  let currentMusicEnvironmentId = "";
  let ambienceOscillator = null;
  let ambienceEnvelope = null;
  let effectQueueUntil = 0;
  let lastFootstepAt = 0;
  let lastRunTimerUpdateAt = 0;
  let levelChallengeTimerId = 0;
  let audioUnavailable = false;
  let activePlayStartedAt = document.visibilityState === "visible" ? Date.now() : 0;
  let warningPlayed = savedProgress.challenge.status === "active" &&
    Math.ceil((
      savedProgress.challenge.deadline -
      (savedProgress.challenge.pausedAt || Date.now())
    ) / 1000) <= 30;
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
      return { musicEnabled: true, effectsEnabled: true, musicVolume: 0.45, effectsVolume: 0.45 };
    }

    if (!serialized) return { musicEnabled: true, effectsEnabled: true, musicVolume: 0.45, effectsVolume: 0.45 };

    let saved;
    try {
      saved = JSON.parse(serialized);
    } catch (error) {
      console.warn("Ignoring malformed audio preferences.", error);
      return { musicEnabled: true, effectsEnabled: true, musicVolume: 0.45, effectsVolume: 0.45 };
    }
    if (!saved || typeof saved !== "object") {
      console.warn("Ignoring invalid audio preferences.");
      return { musicEnabled: true, effectsEnabled: true, musicVolume: 0.45, effectsVolume: 0.45 };
    }

    const legacyVolume = Number.isFinite(saved.volume) && saved.volume >= 0 && saved.volume <= 1
      ? saved.volume
      : 0.45;
    return {
      musicEnabled: typeof saved.musicEnabled === "boolean" ? saved.musicEnabled : true,
      effectsEnabled: typeof saved.effectsEnabled === "boolean" ? saved.effectsEnabled : true,
      musicVolume: Number.isFinite(saved.musicVolume) && saved.musicVolume >= 0 && saved.musicVolume <= 1
        ? saved.musicVolume
        : legacyVolume,
      effectsVolume: Number.isFinite(saved.effectsVolume) && saved.effectsVolume >= 0 && saved.effectsVolume <= 1
        ? saved.effectsVolume
        : legacyVolume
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
        finalScore: 0,
        elapsedMs: 0,
        startedAt: 0,
        pausedAt: 0,
        bonusPoints: 0,
        crystalPoints: 0,
        achievementUnlockIds: [],
        warningPlayed: false,
        advancedChallenge: defaultLevelChallengeState(number)
      };
    });
    const levelOneComplete = completedLevelIds.includes(1);
    runs[1] = {
      runNumber: 0,
      collectedCrystalIds: currentLevel === 1 ? collectedCrystalIds : [],
      status: levelOneComplete ? "complete" : "ready",
      startScore: score,
      finalScore: levelOneComplete ? score : 0,
      elapsedMs: 0,
      startedAt: 0,
      pausedAt: 0,
      bonusPoints: 0,
      crystalPoints: 0,
      achievementUnlockIds: [],
      warningPlayed: false,
      advancedChallenge: defaultLevelChallengeState(
        1,
        "ready"
      )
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
      run.finalScore >= 0 &&
      (run.elapsedMs === undefined || (Number.isSafeInteger(run.elapsedMs) && run.elapsedMs >= 0)) &&
      (run.startedAt === undefined || (Number.isSafeInteger(run.startedAt) && run.startedAt >= 0)) &&
      (run.pausedAt === undefined || (Number.isSafeInteger(run.pausedAt) && run.pausedAt >= 0)) &&
      (run.bonusPoints === undefined || (Number.isSafeInteger(run.bonusPoints) && run.bonusPoints >= 0)) &&
      (run.crystalPoints === undefined || (Number.isSafeInteger(run.crystalPoints) && run.crystalPoints >= 0)) &&
      (run.achievementUnlockIds === undefined ||
        (Array.isArray(run.achievementUnlockIds) &&
          run.achievementUnlockIds.every((id) =>
            achievementDefinitions.some((achievement) => achievement.id === id)
          )))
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
      const levelNumber = Number(number);
      const pausedAt = run.status === "active" &&
        Number.isSafeInteger(run.pausedAt) &&
        run.pausedAt > 0
        ? run.pausedAt
        : 0;
      const levelChallenge = run.advancedChallenge;
      const validChallenge = levelChallenge &&
        ["ready", "active", "expired", "completed"].includes(levelChallenge.status) &&
        Number.isFinite(levelChallenge.deadline) &&
        levelChallenge.deadline >= 0 &&
        Number.isSafeInteger(levelChallenge.remainingSeconds) &&
        levelChallenge.remainingSeconds >= 0 &&
        levelChallenge.remainingSeconds <= levels[levelNumber - 1].advancedChallenge.seconds &&
        typeof levelChallenge.bonusClaimed === "boolean";
      const advancedChallenge = validChallenge
        ? { ...levelChallenge }
        : defaultLevelChallengeState(
          levelNumber,
          run.status === "active" ? "expired" : "ready"
        );
      if (run.status === "complete" && advancedChallenge.status === "active") {
        advancedChallenge.status = "ready";
        advancedChallenge.deadline = 0;
        advancedChallenge.remainingSeconds = levels[levelNumber - 1].advancedChallenge.seconds;
        advancedChallenge.bonusClaimed = false;
      } else if (
        advancedChallenge.status === "active" &&
        (run.status !== "active" ||
          (!pausedAt && advancedChallenge.deadline <= Date.now()))
      ) {
        advancedChallenge.status = "expired";
        advancedChallenge.deadline = 0;
        advancedChallenge.remainingSeconds = 0;
      }
      runs[number] = {
        runNumber: run.runNumber,
        collectedCrystalIds: Array.from(new Set(run.collectedCrystalIds)),
        status: run.status,
        startScore: run.startScore,
        finalScore: run.finalScore,
        elapsedMs: Number.isSafeInteger(run.elapsedMs) && run.elapsedMs >= 0
          ? run.elapsedMs
          : 0,
        startedAt: run.status === "active" && !pausedAt
          ? (Number.isSafeInteger(run.startedAt) && run.startedAt > 0 ? run.startedAt : Date.now())
          : 0,
        pausedAt,
        bonusPoints: Number.isSafeInteger(run.bonusPoints) && run.bonusPoints >= 0
          ? run.bonusPoints
          : 0,
        crystalPoints: Number.isSafeInteger(run.crystalPoints) && run.crystalPoints >= 0
          ? run.crystalPoints
          : 0,
        achievementUnlockIds: Array.isArray(run.achievementUnlockIds)
          ? Array.from(new Set(run.achievementUnlockIds))
          : [],
        warningPlayed: run.warningPlayed === true,
        advancedChallenge
      };
    });

    completedLevelIds.forEach((number) => {
      if (!runs[number]) {
        runs[number] = {
          runNumber: 0,
          collectedCrystalIds: [],
          status: "complete",
          startScore: saved.score,
          finalScore: 0,
          elapsedMs: 0,
          startedAt: 0,
          pausedAt: 0,
          bonusPoints: 0,
          crystalPoints: 0,
          achievementUnlockIds: [],
          warningPlayed: false,
          advancedChallenge: defaultLevelChallengeState(number)
        };
      }
    });

    return { unlockedLevel, completedLevelIds, highScores, runs };
  }

  function defaultPuzzleProgress() {
    const bestAccuracy = {};
    puzzles.forEach((puzzle) => {
      bestAccuracy[puzzle.id] = 0;
    });
    return { completedPuzzleIds: [], bestAccuracy };
  }

  function normalizePuzzleProgress(progress) {
    if (!progress) return defaultPuzzleProgress();
    const valid =
      typeof progress === "object" &&
      Array.isArray(progress.completedPuzzleIds) &&
      progress.completedPuzzleIds.every((id) =>
        Number.isInteger(id) && puzzles.some((puzzle) => puzzle.id === id)
      ) &&
      progress.bestAccuracy &&
      typeof progress.bestAccuracy === "object" &&
      Object.entries(progress.bestAccuracy).every(([id, accuracy]) =>
        Number.isInteger(Number(id)) &&
        puzzles.some((puzzle) => puzzle.id === Number(id)) &&
        Number.isInteger(accuracy) &&
        accuracy >= 0 &&
        accuracy <= 100
      );
    if (!valid) {
      console.warn("Ignoring invalid geode puzzle progress.");
      return defaultPuzzleProgress();
    }

    const normalized = defaultPuzzleProgress();
    normalized.completedPuzzleIds = Array.from(new Set(progress.completedPuzzleIds));
    Object.entries(progress.bestAccuracy).forEach(([id, accuracy]) => {
      normalized.bestAccuracy[id] = accuracy;
    });
    return normalized;
  }

  function localDateKey(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function emptyDailyMissionProgress(date = localDateKey()) {
    return {
      date,
      values: { crystals: 0, puzzles: 0, patterns: 0, points: 0 },
      completedMissionIds: [],
      completedPuzzleIds: []
    };
  }

  function normalizeDailyMissionProgress(progress) {
    const today = localDateKey();
    if (!progress || typeof progress !== "object" || progress.date !== today) {
      return emptyDailyMissionProgress(today);
    }

    const metrics = ["crystals", "puzzles", "patterns", "points"];
    const validValues = progress.values && metrics.every((metric) =>
      Number.isSafeInteger(progress.values[metric]) && progress.values[metric] >= 0
    );
    const validMissions = Array.isArray(progress.completedMissionIds) &&
      progress.completedMissionIds.every((id) =>
        dailyMissionDefinitions.some((mission) => mission.id === id)
      );
    const validPuzzleIds = Array.isArray(progress.completedPuzzleIds) &&
      progress.completedPuzzleIds.every((id) =>
        Number.isInteger(id) && puzzles.some((puzzle) => puzzle.id === id)
      );
    if (!validValues || !validMissions || !validPuzzleIds) {
      console.warn("Ignoring invalid daily mission progress.");
      return emptyDailyMissionProgress(today);
    }

    const values = {
      crystals: Math.min(10, progress.values.crystals),
      puzzles: 0,
      patterns: Math.min(3, progress.values.patterns),
      points: Math.min(100, progress.values.points)
    };
    const completedPuzzleIds = Array.from(new Set(progress.completedPuzzleIds));
    values.puzzles = completedPuzzleIds.length;
    const completedMissionIds = dailyMissionDefinitions
      .filter((mission) => values[mission.metric] >= mission.target)
      .map((mission) => mission.id);
    return { date: today, values, completedMissionIds, completedPuzzleIds };
  }

  function isValidLocalDateKey(value) {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const date = new Date(`${value}T00:00:00`);
    return !Number.isNaN(date.getTime()) && localDateKey(date) === value;
  }

  function defaultDailyRewardProgress() {
    return {
      lastClaimDate: "",
      currentStreak: 0,
      totalClaims: 0,
      weeklyClaimCount: 0,
      weeklyRewardsClaimed: 0,
      mysteryRewardsClaimed: 0,
      bonusCrystals: Object.fromEntries(dailyRewardCrystalIds.map((id) => [id, 0])),
      history: []
    };
  }

  function normalizeDailyRewardProgress(progress) {
    const defaults = defaultDailyRewardProgress();
    if (!progress || typeof progress !== "object" || Array.isArray(progress)) return defaults;

    const normalized = {
      ...defaults,
      lastClaimDate: progress.lastClaimDate === "" || isValidLocalDateKey(progress.lastClaimDate)
        ? progress.lastClaimDate
        : "",
      currentStreak: Number.isSafeInteger(progress.currentStreak) && progress.currentStreak >= 0
        ? Math.min(progress.currentStreak, 1000000000)
        : 0,
      totalClaims: Number.isSafeInteger(progress.totalClaims) && progress.totalClaims >= 0
        ? Math.min(progress.totalClaims, 1000000000)
        : 0,
      weeklyClaimCount: Number.isSafeInteger(progress.weeklyClaimCount) &&
        progress.weeklyClaimCount >= 0 && progress.weeklyClaimCount <= 7
        ? progress.weeklyClaimCount
        : 0,
      weeklyRewardsClaimed: Number.isSafeInteger(progress.weeklyRewardsClaimed) &&
        progress.weeklyRewardsClaimed >= 0
        ? Math.min(progress.weeklyRewardsClaimed, 1000000000)
        : 0,
      mysteryRewardsClaimed: Number.isSafeInteger(progress.mysteryRewardsClaimed) &&
        progress.mysteryRewardsClaimed >= 0
        ? Math.min(progress.mysteryRewardsClaimed, 1000000000)
        : 0
    };

    if (progress.bonusCrystals && typeof progress.bonusCrystals === "object" &&
      !Array.isArray(progress.bonusCrystals)) {
      dailyRewardCrystalIds.forEach((id) => {
        const quantity = progress.bonusCrystals[id];
        normalized.bonusCrystals[id] = Number.isSafeInteger(quantity) && quantity >= 0
          ? Math.min(quantity, 1000000)
          : 0;
      });
    }

    if (Array.isArray(progress.history)) {
      normalized.history = progress.history
        .filter((entry) =>
          entry &&
          (entry.kind === "daily" || entry.kind === "weekly") &&
          isValidLocalDateKey(entry.date) &&
          typeof entry.title === "string" &&
          entry.title.length <= 80 &&
          typeof entry.message === "string" &&
          entry.message.length <= 160
        )
        .slice(0, 20)
        .map((entry) => ({
          kind: entry.kind,
          date: entry.date,
          title: entry.title,
          message: entry.message
        }));
    }
    return normalized;
  }

  function defaultAchievementProgress(puzzleProgress) {
    return {
      unlockedIds: [],
      puzzlesCompleted: puzzleProgress.completedPuzzleIds.length,
      drawingsCreated: 0,
      missionsCompleted: 0,
      earnedBonusPoints: 0
    };
  }

  function normalizeAchievementProgress(progress, puzzleProgress) {
    if (!progress) return defaultAchievementProgress(puzzleProgress);
    const valid =
      typeof progress === "object" &&
      Array.isArray(progress.unlockedIds) &&
      progress.unlockedIds.every((id) =>
        achievementDefinitions.some((achievement) => achievement.id === id)
      ) &&
      ["puzzlesCompleted", "drawingsCreated", "missionsCompleted", "earnedBonusPoints"]
        .every((key) => Number.isSafeInteger(progress[key]) && progress[key] >= 0);
    if (!valid) {
      console.warn("Ignoring invalid achievement progress.");
      return defaultAchievementProgress(puzzleProgress);
    }

    return {
      unlockedIds: Array.from(new Set(progress.unlockedIds)),
      puzzlesCompleted: Math.max(progress.puzzlesCompleted, puzzleProgress.completedPuzzleIds.length),
      drawingsCreated: progress.drawingsCreated,
      missionsCompleted: progress.missionsCompleted,
      earnedBonusPoints: progress.earnedBonusPoints
    };
  }

  function defaultPlayerProfile() {
    return {
      username: "Explorer",
      avatarId: "amethyst",
      appearance: "explorer",
      characterColor: "#5373a0",
      outfit: "trailblazer",
      accessory: "none",
      effect: "none"
    };
  }

  function normalizePlayerProfile(profile, shopProgress = defaultShopProgress()) {
    if (!profile || typeof profile !== "object") return defaultPlayerProfile();
    const username = typeof profile.username === "string"
      ? profile.username.trim().slice(0, 24)
      : "";
    const purchasedItems = new Set(shopProgress.purchasedItems);
    const selectedAvatar = profileAvatars.find((option) => option.id === profile.avatarId);
    const avatar = selectedAvatar &&
      (!selectedAvatar.shopItemId || purchasedItems.has(selectedAvatar.shopItemId))
      ? selectedAvatar
      : null;
    const accessoryItem = shopItemDefinitions.find((item) => item.accessoryId === profile.accessory);
    const defaults = defaultPlayerProfile();
    const characterColor = typeof profile.characterColor === "string" &&
      /^#[0-9a-f]{6}$/i.test(profile.characterColor)
      ? profile.characterColor.toLowerCase()
      : defaults.characterColor;
    return {
      username: username || "Explorer",
      avatarId: avatar ? avatar.id : defaults.avatarId,
      appearance: customizationChoices.appearance.includes(profile.appearance)
        ? profile.appearance
        : defaults.appearance,
      characterColor,
      outfit: customizationChoices.outfit.includes(profile.outfit)
        ? profile.outfit
        : defaults.outfit,
      accessory: customizationChoices.accessory.includes(profile.accessory) &&
        (!accessoryItem || purchasedItems.has(accessoryItem.id))
        ? profile.accessory
        : defaults.accessory,
      effect: customizationChoices.effect.includes(profile.effect)
        ? profile.effect
        : defaults.effect
    };
  }

  function defaultShopProgress() {
    return {
      spentCrystals: Object.fromEntries(scoredCrystalTypes.map((type) => [type, 0])),
      bonusCrystals: Object.fromEntries(dailyRewardCrystalIds.map((type) => [type, 0])),
      purchasedItems: [],
      purchasedCounts: Object.fromEntries(shopItemDefinitions.map((item) => [item.id, 0])),
      purchasedPowerUps: Object.fromEntries(powerUpDefinitions.map((powerUp) => [powerUp.id, 0])),
      purchaseHistory: []
    };
  }

  function normalizeShopProgress(progress) {
    const defaults = defaultShopProgress();
    if (!progress || typeof progress !== "object" || Array.isArray(progress)) {
      return { ...defaults, needsSave: true };
    }

    let needsSave = !progress.spentCrystals ||
      !progress.bonusCrystals ||
      !Array.isArray(progress.purchasedItems) ||
      !progress.purchasedCounts ||
      !progress.purchasedPowerUps ||
      !Array.isArray(progress.purchaseHistory);
    const validUnlocks = new Set(shopItemDefinitions
      .filter((item) => item.avatarId || item.accessoryId)
      .map((item) => item.id));
    const purchasedItems = new Set(
      Array.isArray(progress.purchasedItems)
        ? progress.purchasedItems.filter((id) => validUnlocks.has(id))
        : []
    );
    const purchasedCounts = {};
    shopItemDefinitions.forEach((item) => {
      const count = progress.purchasedCounts && progress.purchasedCounts[item.id];
      const validCount = Number.isSafeInteger(count) && count >= 0
        ? Math.min(count, 1000000)
        : 0;
      if (item.avatarId || item.accessoryId) {
        if (validCount > 0) purchasedItems.add(item.id);
        purchasedCounts[item.id] = purchasedItems.has(item.id) ? 1 : 0;
      } else {
        purchasedCounts[item.id] = validCount;
      }
    });

    const spentCrystals = {};
    scoredCrystalTypes.forEach((type) => {
      const count = progress.spentCrystals && progress.spentCrystals[type];
      spentCrystals[type] = Number.isSafeInteger(count) && count >= 0
        ? Math.min(count, 3000000)
        : 0;
    });
    const bonusCrystals = {};
    dailyRewardCrystalIds.forEach((type) => {
      const count = progress.bonusCrystals && progress.bonusCrystals[type];
      bonusCrystals[type] = Number.isSafeInteger(count) && count >= 0
        ? Math.min(count, 1000000)
        : 0;
    });
    const purchasedPowerUps = {};
    powerUpDefinitions.forEach((powerUp) => {
      const count = progress.purchasedPowerUps && progress.purchasedPowerUps[powerUp.id];
      purchasedPowerUps[powerUp.id] = Number.isSafeInteger(count) && count >= 0
        ? Math.min(count, 1000000)
        : 0;
    });

    const validItemIds = new Set(shopItemDefinitions.map((item) => item.id));
    const purchaseHistory = Array.isArray(progress.purchaseHistory)
      ? progress.purchaseHistory
        .filter((entry) =>
          entry &&
          validItemIds.has(entry.itemId) &&
          isValidLocalDateKey(entry.date) &&
          Number.isSafeInteger(entry.quantity) &&
          entry.quantity >= 1 &&
          entry.quantity <= 5 &&
          Number.isSafeInteger(entry.totalPrice) &&
          entry.totalPrice >= 0 &&
          typeof entry.message === "string" &&
          entry.message.length <= 160
        )
        .slice(0, 20)
        .map((entry) => ({
          date: entry.date,
          itemId: entry.itemId,
          quantity: entry.quantity,
          totalPrice: entry.totalPrice,
          message: entry.message
        }))
      : [];

    return {
      spentCrystals,
      bonusCrystals,
      purchasedItems: Array.from(purchasedItems),
      purchasedCounts,
      purchasedPowerUps,
      purchaseHistory,
      needsSave
    };
  }

  function countSavedRuns(levelProgress) {
    const runCount = Object.values(levelProgress.runs).reduce(
      (total, run) => total + run.runNumber,
      0
    );
    return Math.max(runCount, levelProgress.completedLevelIds.length);
  }

  function defaultGameStatistics(saved, levelProgress, collectedCrystalIds) {
    const collectedInRuns = Object.values(levelProgress.runs).reduce(
      (total, run) => total + run.collectedCrystalIds.length,
      0
    );
    return {
      gamesPlayed: countSavedRuns(levelProgress),
      totalCrystalFinds: Math.max(collectedCrystalIds.length, collectedInRuns),
      totalPlayingMs: 0,
      highestScore: saved.score,
      crystalTypeCounts: countCrystalTypes(collectedCrystalIds),
      scoreHistory: [{ date: localDateKey(), score: saved.score }],
      crystalCollectionRecords: collectedCrystalIds.slice(-20).map((id) => ({ id, date: "" }))
    };
  }

  function normalizeGameStatistics(progress, saved, levelProgress, knownCrystalIds, collectedCrystalIds) {
    if (!progress) return defaultGameStatistics(saved, levelProgress, collectedCrystalIds);
    const validScoreHistory = Array.isArray(progress.scoreHistory) &&
      progress.scoreHistory.every((entry) =>
        entry &&
        typeof entry.date === "string" &&
        /^\d{4}-\d{2}-\d{2}$/.test(entry.date) &&
        Number.isSafeInteger(entry.score) &&
        entry.score >= 0
      );
    const validCrystalRecords = Array.isArray(progress.crystalCollectionRecords) &&
      progress.crystalCollectionRecords.every((entry) =>
        entry &&
        knownCrystalIds.has(entry.id) &&
        typeof entry.date === "string" &&
        (entry.date === "" || /^\d{4}-\d{2}-\d{2}$/.test(entry.date))
      );
    const validCrystalTypeCounts = progress.crystalTypeCounts === undefined ||
      (progress.crystalTypeCounts &&
        typeof progress.crystalTypeCounts === "object" &&
        scoredCrystalTypes.every((type) =>
          Number.isSafeInteger(progress.crystalTypeCounts[type]) &&
          progress.crystalTypeCounts[type] >= 0
        ));
    const valid =
      typeof progress === "object" &&
      Number.isSafeInteger(progress.gamesPlayed) &&
      progress.gamesPlayed >= 0 &&
      Number.isSafeInteger(progress.totalCrystalFinds) &&
      progress.totalCrystalFinds >= 0 &&
      Number.isSafeInteger(progress.totalPlayingMs) &&
      progress.totalPlayingMs >= 0 &&
      Number.isSafeInteger(progress.highestScore) &&
      progress.highestScore >= 0 &&
      validScoreHistory &&
      validCrystalRecords &&
      validCrystalTypeCounts;
    if (!valid) {
      console.warn("Ignoring invalid player statistics.");
      return defaultGameStatistics(saved, levelProgress, collectedCrystalIds);
    }

    const crystalTypeCounts = countCrystalTypes(collectedCrystalIds);
    const recordedTypeCounts = countCrystalTypes(
      progress.crystalCollectionRecords.map((record) => record.id)
    );
    scoredCrystalTypes.forEach((type) => {
      crystalTypeCounts[type] = Math.max(
        crystalTypeCounts[type],
        recordedTypeCounts[type],
        progress.crystalTypeCounts ? progress.crystalTypeCounts[type] : 0
      );
    });

    return {
      gamesPlayed: Math.max(progress.gamesPlayed, countSavedRuns(levelProgress)),
      totalCrystalFinds: Math.max(
        progress.totalCrystalFinds,
        collectedCrystalIds.length,
        Object.values(levelProgress.runs).reduce(
          (total, run) => total + run.collectedCrystalIds.length,
          0
        )
      ),
      totalPlayingMs: progress.totalPlayingMs,
      highestScore: Math.max(progress.highestScore, saved.score),
      crystalTypeCounts,
      scoreHistory: progress.scoreHistory,
      crystalCollectionRecords: progress.crystalCollectionRecords.slice(-20)
    };
  }

  function getLeaderboardRankForScore(score) {
    return leaderboardRankTiers.find((tier) => score >= tier.minimumScore) ||
      leaderboardRankTiers[leaderboardRankTiers.length - 1];
  }

  function defaultLeaderboardProgress(score = 0, needsSave = false) {
    return {
      currentRank: getLeaderboardRankForScore(score).rank,
      previousRank: null,
      rewardedRanks: [],
      needsSave
    };
  }

  function normalizeLeaderboardProgress(progress, score) {
    if (!progress || typeof progress !== "object" || Array.isArray(progress)) {
      return defaultLeaderboardProgress(score, true);
    }

    const validRank = (rank) => Number.isInteger(rank) &&
      leaderboardRankTiers.some((tier) => tier.rank === rank);
    const validRewardedRanks = Array.isArray(progress.rewardedRanks) &&
      progress.rewardedRanks.every((rank) => Number.isInteger(rank) && rank >= 1 && rank <= 4) &&
      new Set(progress.rewardedRanks).size === progress.rewardedRanks.length;
    if (
      !validRank(progress.currentRank) ||
      !(progress.previousRank === null || validRank(progress.previousRank)) ||
      !validRewardedRanks
    ) {
      console.warn("Ignoring invalid leaderboard progress.");
      return defaultLeaderboardProgress(score, true);
    }

    const currentRank = Math.min(progress.currentRank, getLeaderboardRankForScore(score).rank);
    return {
      currentRank,
      previousRank: progress.previousRank,
      rewardedRanks: [...progress.rewardedRanks],
      needsSave: currentRank !== progress.currentRank
    };
  }

  function defaultProgress() {
    return {
      currentLevel: 1,
      score: 0,
      resources: { ...initialResources },
      collectedCrystalIds: [],
      player: { ...initialPlayerPosition },
      levelProgress: createLegacyLevelProgress(1, 0, []),
      powerUpProgress: defaultPowerUpProgress(),
      shopProgress: defaultShopProgress(),
      puzzleProgress: defaultPuzzleProgress(),
      dailyMissionProgress: emptyDailyMissionProgress(),
      dailyRewardProgress: defaultDailyRewardProgress(),
      achievementProgress: defaultAchievementProgress({ completedPuzzleIds: [] }),
      playerProfile: defaultPlayerProfile(),
      leaderboardProgress: defaultLeaderboardProgress(),
      gameStatistics: {
        gamesPlayed: 0,
        totalCrystalFinds: 0,
        totalPlayingMs: 0,
        highestScore: 0,
        crystalTypeCounts: countCrystalTypes([]),
        scoreHistory: [{ date: localDateKey(), score: 0 }],
        crystalCollectionRecords: []
      },
      challenge: {
        currentIndex: 0,
        status: "ready",
        deadline: 0,
        pausedAt: 0,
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
        (saved.challenge.pausedAt === undefined ||
          (Number.isSafeInteger(saved.challenge.pausedAt) && saved.challenge.pausedAt >= 0)) &&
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
    const shopProgress = normalizeShopProgress(saved.shopProgress);
    const powerUpProgress = normalizePowerUpProgress(
      saved.powerUpProgress,
      shopProgress.purchasedPowerUps
    );
    const savedRuns = saved.levelProgress && saved.levelProgress.runs;
    const levelChallengeNeedsSave = !savedRuns || Array.from(levelProgress.runs).some(([number, run]) => {
      const savedRun = savedRuns[number];
      const savedLevelChallenge = savedRun && savedRun.advancedChallenge;
      return !savedLevelChallenge ||
        savedLevelChallenge.status !== run.advancedChallenge.status ||
        savedLevelChallenge.deadline !== run.advancedChallenge.deadline ||
        savedLevelChallenge.remainingSeconds !== run.advancedChallenge.remainingSeconds ||
        savedLevelChallenge.bonusClaimed !== run.advancedChallenge.bonusClaimed;
    });
    const puzzleProgress = normalizePuzzleProgress(saved.puzzleProgress);
    const dailyMissionProgress = normalizeDailyMissionProgress(saved.dailyMissionProgress);
    const dailyRewardProgress = normalizeDailyRewardProgress(saved.dailyRewardProgress);
    const playerProfile = normalizePlayerProfile(saved.playerProfile, shopProgress);
    const gameStatistics = normalizeGameStatistics(
      saved.gameStatistics,
      saved,
      levelProgress,
      knownCrystalIds,
      collectedCrystalIds
    );
    const leaderboardProgress = normalizeLeaderboardProgress(
      saved.leaderboardProgress,
      Math.max(saved.score, gameStatistics.highestScore)
    );
    const savedChallenge = saved.challenge || defaultProgress().challenge;
    const challenge = {
      currentIndex: savedChallenge.currentIndex,
      status: savedChallenge.status,
      deadline: savedChallenge.deadline,
      pausedAt: Number.isSafeInteger(savedChallenge.pausedAt) && savedChallenge.pausedAt > 0
        ? savedChallenge.pausedAt
        : 0,
      completedChallengeIds: Array.from(new Set(savedChallenge.completedChallengeIds)),
      lastResultScore: savedChallenge.lastResultScore
    };
    if (challenge.status === "active" && !challenge.pausedAt && challenge.deadline <= Date.now()) {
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
      powerUpProgress,
      progressNeedsSave: levelChallengeNeedsSave || powerUpProgress.needsSave ||
        shopProgress.needsSave || leaderboardProgress.needsSave || !saved.dailyRewardProgress,
      puzzleProgress,
      dailyMissionProgress,
      dailyMissionNeedsSave: !saved.dailyMissionProgress ||
        saved.dailyMissionProgress.date !== dailyMissionProgress.date,
      dailyRewardProgress,
      dailyRewardNeedsSave: !saved.dailyRewardProgress,
      shopProgress,
      shopNeedsSave: shopProgress.needsSave,
      achievementProgress: normalizeAchievementProgress(saved.achievementProgress, puzzleProgress),
      playerProfile,
      gameStatistics,
      leaderboardProgress,
      profileNeedsSave: !saved.playerProfile || !saved.gameStatistics,
      challenge
    };
  }

  function recordScoreProgress() {
    const today = localDateKey();
    const history = state.gameStatistics.scoreHistory;
    const latest = history[history.length - 1];
    if (latest && latest.date === today) {
      latest.score = Math.max(latest.score, state.score);
    } else {
      history.push({ date: today, score: state.score });
    }
    state.gameStatistics.highestScore = Math.max(state.gameStatistics.highestScore, state.score);
  }

  function updateLeaderboardRank() {
    const leaderboard = state.leaderboardProgress;
    let targetRank = getLeaderboardRankForScore(
      Math.max(state.score, state.gameStatistics.highestScore)
    ).rank;
    if (targetRank >= leaderboard.currentRank) return false;

    let bonusPoints = 0;
    const bonusCrystals = new Map();
    while (leaderboard.currentRank > targetRank) {
      const nextRank = leaderboard.currentRank - 1;
      const tier = leaderboardRankTiers.find((definition) => definition.rank === nextRank);
      if (!tier) break;
      leaderboard.previousRank = leaderboard.currentRank;
      leaderboard.currentRank = nextRank;

      if (tier.rewardPoints > 0 && !leaderboard.rewardedRanks.includes(tier.rank)) {
        leaderboard.rewardedRanks.push(tier.rank);
        state.score = Math.min(state.score + tier.rewardPoints, Number.MAX_SAFE_INTEGER);
        state.shopProgress.bonusCrystals[tier.rewardCrystal] = Math.min(
          state.shopProgress.bonusCrystals[tier.rewardCrystal] + tier.rewardCrystals,
          1000000
        );
        bonusPoints += tier.rewardPoints;
        bonusCrystals.set(
          tier.rewardCrystal,
          (bonusCrystals.get(tier.rewardCrystal) || 0) + tier.rewardCrystals
        );
      }

      targetRank = getLeaderboardRankForScore(
        Math.max(state.score, state.gameStatistics.highestScore)
      ).rank;
    }

    const currentTier = leaderboardRankTiers.find(
      (definition) => definition.rank === leaderboard.currentRank
    );
    const rewardDetails = [];
    if (bonusPoints > 0) rewardDetails.push(`${bonusPoints} bonus points`);
    bonusCrystals.forEach((quantity, crystal) => {
      rewardDetails.push(`${quantity} ${crystalTypesById.get(crystal).name}`);
    });
    const rewardText = rewardDetails.length
      ? ` Reward: ${rewardDetails.join(" and ")}.`
      : "";
    showRewardToast(
      `Local rank achieved · ${currentTier.title}`,
      `You reached Rank ${currentTier.rank}, ${currentTier.title}.${rewardText}`,
      "achievement"
    );
    playSound("reward");
    leaderboardPanel.classList.remove("rank-up");
    void leaderboardPanel.offsetWidth;
    leaderboardPanel.classList.add("rank-up");
    window.setTimeout(() => leaderboardPanel.classList.remove("rank-up"), 900);
    return true;
  }

  function saveProgress() {
    recordScoreProgress();
    const rankChanged = updateLeaderboardRank();
    if (rankChanged) {
      recordScoreProgress();
      renderRewardDashboard();
      renderInventory();
      if (!gameShopPanel.hidden) renderShop();
      if (!leaderboardPanel.hidden) renderLeaderboard();
    }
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
            finalScore: run.finalScore,
            elapsedMs: run.elapsedMs,
            startedAt: run.startedAt,
            pausedAt: run.pausedAt,
            bonusPoints: run.bonusPoints,
            crystalPoints: run.crystalPoints,
            achievementUnlockIds: Array.from(run.achievementUnlockIds),
            warningPlayed: run.warningPlayed,
            advancedChallenge: { ...run.advancedChallenge }
          }
        ]))
      },
      powerUpProgress: {
        inventory: { ...state.powerUps.inventory },
        collectedPickupIds: Array.from(state.powerUps.collectedPickupIds),
        usedIds: Array.from(state.powerUps.usedIds),
        active: Object.fromEntries(state.powerUps.activeUntil)
      },
      shopProgress: {
        spentCrystals: { ...state.shopProgress.spentCrystals },
        bonusCrystals: { ...state.shopProgress.bonusCrystals },
        purchasedItems: [...state.shopProgress.purchasedItems],
        purchasedCounts: { ...state.shopProgress.purchasedCounts },
        purchasedPowerUps: { ...state.shopProgress.purchasedPowerUps },
        purchaseHistory: state.shopProgress.purchaseHistory.map((entry) => ({ ...entry }))
      },
      puzzleProgress: {
        completedPuzzleIds: Array.from(state.puzzleProgress.completedPuzzleIds),
        bestAccuracy: state.puzzleProgress.bestAccuracy
      },
      dailyMissionProgress: {
        date: state.dailyMissionProgress.date,
        values: state.dailyMissionProgress.values,
        completedMissionIds: Array.from(state.dailyMissionProgress.completedMissionIds),
        completedPuzzleIds: Array.from(state.dailyMissionProgress.completedPuzzleIds)
      },
      dailyRewardProgress: {
        ...state.dailyRewardProgress,
        bonusCrystals: { ...state.dailyRewardProgress.bonusCrystals },
        history: state.dailyRewardProgress.history.map((entry) => ({ ...entry }))
      },
      achievementProgress: {
        unlockedIds: Array.from(state.achievementProgress.unlockedIds),
        puzzlesCompleted: state.achievementProgress.puzzlesCompleted,
        drawingsCreated: state.achievementProgress.drawingsCreated,
        missionsCompleted: state.achievementProgress.missionsCompleted,
        earnedBonusPoints: state.achievementProgress.earnedBonusPoints
      },
      playerProfile: { ...state.playerProfile },
      gameStatistics: {
        gamesPlayed: state.gameStatistics.gamesPlayed,
        totalCrystalFinds: state.gameStatistics.totalCrystalFinds,
        totalPlayingMs: state.gameStatistics.totalPlayingMs,
        highestScore: state.gameStatistics.highestScore,
        crystalTypeCounts: { ...state.gameStatistics.crystalTypeCounts },
        scoreHistory: state.gameStatistics.scoreHistory,
        crystalCollectionRecords: state.gameStatistics.crystalCollectionRecords
      },
      leaderboardProgress: {
        currentRank: state.leaderboardProgress.currentRank,
        previousRank: state.leaderboardProgress.previousRank,
        rewardedRanks: [...state.leaderboardProgress.rewardedRanks]
      },
      challenge: {
        currentIndex: state.challenge.currentIndex,
        status: state.challenge.status,
        deadline: state.challenge.deadline,
        pausedAt: state.challenge.pausedAt,
        completedChallengeIds: Array.from(state.challenge.completedChallengeIds),
        lastResultScore: state.challenge.lastResultScore
      }
    };

    try {
      window.localStorage.setItem(saveKey, JSON.stringify(progress));
      state.progressNeedsSave = false;
      state.profileNeedsSave = false;
      state.dailyRewardNeedsSave = false;
      state.shopNeedsSave = false;
    } catch (error) {
      console.error("Could not save civilization progress.", error);
    }
  }

  function refreshDailyMissionDate() {
    const today = localDateKey();
    if (state.dailyMissionProgress.date === today) return false;
    state.dailyMissionProgress = {
      ...emptyDailyMissionProgress(today),
      completedMissionIds: new Set(),
      completedPuzzleIds: new Set()
    };
    missionNotification.textContent = "A fresh set of daily goals is ready.";
    return true;
  }

  function showRewardToast(title, message, type) {
    const toast = document.createElement("div");
    toast.className = `reward-toast${type === "achievement" ? " achievement-toast" : ""}`;
    const heading = document.createElement("strong");
    heading.textContent = title;
    const detail = document.createElement("span");
    detail.textContent = message;
    toast.append(heading, detail);
    rewardToastContainer.prepend(toast);
    window.setTimeout(() => toast.remove(), 7000);
  }

  function getDailyRewardName(reward) {
    if (reward.mystery) return reward.title;
    if (reward.crystal) {
      const crystal = crystalTypesById.get(reward.crystal);
      const name = crystal ? crystal.name.replace(" Crystal", "") : "Mystery";
      return `${reward.quantity} ${name} crystal${reward.quantity === 1 ? "" : "s"}`;
    }
    return `${reward.points} Bonus Points`;
  }

  function getDailyRewardDescription(reward) {
    if (reward.mystery) {
      return "Open the mystery box to reveal a random crystal bundle or bonus score.";
    }
    if (reward.crystal) {
      return `${getDailyRewardName(reward)} will be added to your crystal inventory.`;
    }
    return `${reward.points} bonus points will be added to your score.`;
  }

  function renderDailyRewards(statusMessage = "") {
    const today = localDateKey();
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const continuingStreak = state.dailyRewardProgress.lastClaimDate === localDateKey(yesterday);
    const claimedToday = state.dailyRewardProgress.lastClaimDate === today;
    const activeStreak = claimedToday || continuingStreak
      ? state.dailyRewardProgress.currentStreak
      : 0;
    const currentDay = claimedToday
      ? ((Math.max(1, activeStreak) - 1) % dailyLoginRewards.length) + 1
      : (activeStreak % dailyLoginRewards.length) + 1;
    const availableReward = dailyLoginRewards[currentDay - 1];
    const weeklyClaims = claimedToday || continuingStreak
      ? state.dailyRewardProgress.weeklyClaimCount
      : 0;
    const dailyHistory = state.dailyRewardProgress.history.find(
      (entry) => entry.kind === "daily" && entry.date === today
    );
    const lastReward = state.dailyRewardProgress.history[0];
    const alreadyClaimedDays = claimedToday
      ? ((Math.max(1, activeStreak) - 1) % dailyLoginRewards.length) + 1
      : activeStreak % dailyLoginRewards.length;

    dailyRewardDayLabel.textContent = claimedToday
      ? `DAY ${currentDay} / 7 · CLAIMED`
      : `LOGIN DAY ${currentDay} / 7`;
    dailyRewardTitle.textContent = claimedToday && dailyHistory
      ? dailyHistory.title
      : availableReward.title;
    dailyRewardDescription.textContent = claimedToday && dailyHistory
      ? dailyHistory.message
      : getDailyRewardDescription(availableReward);
    claimDailyRewardButton.disabled = claimedToday;
    claimDailyRewardButton.textContent = claimedToday ? "Reward claimed today" : "Claim reward";

    dailyRewardCalendar.replaceChildren(...dailyLoginRewards.map((reward) => {
      const item = document.createElement("li");
      const claimed = reward.day <= alreadyClaimedDays;
      const available = !claimedToday && reward.day === currentDay;
      item.className = `daily-reward-day${claimed ? " claimed" : ""}${available ? " available" : ""}`;
      item.setAttribute(
        "aria-label",
        `Day ${reward.day}: ${reward.title}, ${claimed ? "claimed" : available ? "available" : "locked"}`
      );
      if (claimedToday && reward.day === currentDay) item.setAttribute("aria-current", "date");
      else if (available) item.setAttribute("aria-current", "date");
      const day = document.createElement("strong");
      day.textContent = `DAY ${reward.day} · ${claimed ? "CLAIMED" : available ? "AVAILABLE" : "LOCKED"}`;
      const name = document.createElement("span");
      name.textContent = reward.title;
      item.append(day, name);
      return item;
    }));

    weeklyRewardCount.textContent = `${weeklyClaims} / 7 claims`;
    weeklyRewardFill.style.width = `${(weeklyClaims / 7) * 100}%`;
    weeklyRewardProgress.setAttribute("aria-valuenow", String(weeklyClaims));
    weeklyRewardCopy.textContent = weeklyClaims >= 7
      ? "Weekly bonus claimed. Return tomorrow to begin your next reward week."
      : `Claim ${7 - weeklyClaims} more consecutive day${7 - weeklyClaims === 1 ? "" : "s"} for 1 exclusive Prismatic Crystal and 100 bonus points.`;

    dailyRewardsTotal.textContent = String(
      state.dailyRewardProgress.totalClaims + state.dailyRewardProgress.weeklyRewardsClaimed
    );
    dailyRewardStreak.textContent = `${activeStreak} ${activeStreak === 1 ? "day" : "days"}`;
    dailyRewardWeeklyProgress.textContent = `${weeklyClaims} / 7`;
    dailyRewardLast.textContent = lastReward ? lastReward.title : "None yet";
    dailyRewardNext.textContent = claimedToday
      ? dailyLoginRewards[(currentDay % dailyLoginRewards.length)].title
      : availableReward.title;
    profileLatestReward.textContent = lastReward ? lastReward.title : "No rewards yet";

    const recentRewards = state.dailyRewardProgress.history.slice(0, 4);
    latestRewardsList.replaceChildren(...(recentRewards.length
      ? recentRewards.map((reward) => {
        const item = document.createElement("li");
        const title = document.createElement("strong");
        title.textContent = reward.title;
        const detail = document.createElement("span");
        detail.textContent = `${reward.message} · ${new Date(`${reward.date}T00:00:00`).toLocaleDateString(undefined, { month: "short", day: "numeric" })}`;
        item.append(title, detail);
        return item;
      })
      : [(() => {
        const item = document.createElement("li");
        item.className = "latest-rewards-empty";
        item.textContent = "Claim a daily reward to start your history.";
        return item;
      })()]));

    dailyRewardNotification.textContent = statusMessage || (claimedToday
      ? `Today's reward claimed: ${dailyHistory ? dailyHistory.title : "Daily login reward"}.`
      : `Today's reward is ready: Day ${currentDay} · ${availableReward.title}.`);
  }

  function resolveMysteryReward() {
    const reward = mysteryRewardOptions[Math.floor(Math.random() * mysteryRewardOptions.length)];
    return { ...reward };
  }

  function grantDailyReward(reward) {
    if (reward.crystal) {
      state.dailyRewardProgress.bonusCrystals[reward.crystal] = Math.min(
        state.dailyRewardProgress.bonusCrystals[reward.crystal] + reward.quantity,
        1000000
      );
      const crystal = crystalTypesById.get(reward.crystal);
      const name = crystal ? crystal.name.replace(" Crystal", "") : "Crystal";
      return `${reward.quantity} ${name} crystal${reward.quantity === 1 ? "" : "s"} added to your inventory.`;
    }
    state.score = Math.min(state.score + reward.points, Number.MAX_SAFE_INTEGER);
    return `${reward.points} bonus points added to your score.`;
  }

  function claimDailyReward() {
    const today = localDateKey();
    if (state.dailyRewardProgress.lastClaimDate === today) return;

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const continuingStreak = state.dailyRewardProgress.lastClaimDate === localDateKey(yesterday);
    const streak = continuingStreak
      ? Math.min(state.dailyRewardProgress.currentStreak + 1, 1000000000)
      : 1;
    const day = ((streak - 1) % dailyLoginRewards.length) + 1;
    const loginReward = dailyLoginRewards[day - 1];
    const resolvedReward = loginReward.mystery ? resolveMysteryReward() : loginReward;
    const dailyMessage = grantDailyReward(resolvedReward);
    const dailyTitle = loginReward.mystery
      ? `Day 7 Mystery · ${resolvedReward.title}`
      : `Day ${day} · ${loginReward.title}`;
    const progress = state.dailyRewardProgress;
    const weeklyClaimCount = continuingStreak
      ? progress.weeklyClaimCount >= 7 ? 1 : progress.weeklyClaimCount + 1
      : 1;

    progress.lastClaimDate = today;
    progress.currentStreak = streak;
    progress.totalClaims = Math.min(progress.totalClaims + 1, 1000000000);
    progress.weeklyClaimCount = weeklyClaimCount;
    if (loginReward.mystery) {
      progress.mysteryRewardsClaimed = Math.min(progress.mysteryRewardsClaimed + 1, 1000000000);
    }
    progress.history.unshift({
      kind: "daily",
      date: today,
      title: dailyTitle,
      message: dailyMessage
    });

    let notification = `${dailyTitle}: ${dailyMessage}`;
    showRewardToast("Daily reward claimed", notification, "daily-reward");
    if (weeklyClaimCount === 7) {
      progress.bonusCrystals[weeklyReward.crystal] = Math.min(
        progress.bonusCrystals[weeklyReward.crystal] + weeklyReward.quantity,
        1000000
      );
      state.score = Math.min(state.score + weeklyReward.points, Number.MAX_SAFE_INTEGER);
      progress.weeklyRewardsClaimed = Math.min(progress.weeklyRewardsClaimed + 1, 1000000000);
      const weeklyMessage = "1 exclusive Prismatic Crystal and 100 bonus points added to your inventory and score.";
      progress.history.unshift({
        kind: "weekly",
        date: today,
        title: "7-Day Weekly Bonus",
        message: weeklyMessage
      });
      notification += ` Weekly bonus: ${weeklyMessage}`;
      showRewardToast("Weekly reward unlocked", weeklyMessage, "daily-reward");
    }

    progress.history = progress.history.slice(0, 20);
    saveProgress();
    renderGameState();
    dailyRewardNotification.textContent = notification;
    dailyRewardsPanel.classList.remove("is-rewarding", "is-mystery-opening");
    void dailyRewardsPanel.offsetWidth;
    dailyRewardsPanel.classList.add("is-rewarding");
    if (loginReward.mystery) dailyRewardsPanel.classList.add("is-mystery-opening");
    window.setTimeout(() => {
      dailyRewardsPanel.classList.remove("is-rewarding", "is-mystery-opening");
    }, 800);
    playSound("reward");
  }

  function renderDailyMissions() {
    const completedCount = state.dailyMissionProgress.completedMissionIds.size;
    const earnedToday = dailyMissionDefinitions.reduce((total, mission) =>
      total + (state.dailyMissionProgress.completedMissionIds.has(mission.id) ? mission.reward : 0), 0);
    missionDate.textContent = `TODAY · ${new Date().toLocaleDateString(undefined, {
      weekday: "short",
      month: "short",
      day: "numeric"
    }).toUpperCase()}`;
    missionCompletionCount.textContent = `${completedCount} / ${dailyMissionDefinitions.length} complete`;
    missionTotalReward.textContent = `${earnedToday} bonus points earned today`;

    dailyMissionList.replaceChildren(...dailyMissionDefinitions.map((mission) => {
      const progress = Math.min(mission.target, state.dailyMissionProgress.values[mission.metric]);
      const percentage = Math.round((progress / mission.target) * 100);
      const completed = state.dailyMissionProgress.completedMissionIds.has(mission.id);
      const item = document.createElement("li");
      item.className = `mission-card${completed ? " completed" : ""}`;
      const heading = document.createElement("div");
      heading.className = "mission-card-heading";
      const title = document.createElement("strong");
      title.textContent = mission.title;
      const status = document.createElement("span");
      status.className = "mission-status";
      status.textContent = completed ? "COMPLETE" : "IN PROGRESS";
      heading.append(title, status);

      const description = document.createElement("p");
      description.className = "mission-description";
      description.textContent = mission.description;

      const track = document.createElement("div");
      track.className = "mission-progress-track";
      track.setAttribute("role", "progressbar");
      track.setAttribute("aria-label", `${mission.title} completion`);
      track.setAttribute("aria-valuemin", "0");
      track.setAttribute("aria-valuemax", "100");
      track.setAttribute("aria-valuenow", String(percentage));
      const fill = document.createElement("span");
      fill.className = "mission-progress-fill";
      fill.style.width = `${percentage}%`;
      track.append(fill);

      const info = document.createElement("div");
      info.className = "mission-progress-info";
      const count = document.createElement("span");
      count.textContent = `${progress} / ${mission.target} · ${percentage}%`;
      const reward = document.createElement("strong");
      reward.textContent = `+${mission.reward} pts`;
      info.append(count, reward);
      item.append(heading, description, track, info);
      return item;
    }));
  }

  function renderAchievements() {
    achievementCount.textContent = `${state.achievementProgress.unlockedIds.size} / ${achievementDefinitions.length}`;
    achievementRewardTotal.textContent = `${state.achievementProgress.earnedBonusPoints} pts`;
    achievementList.replaceChildren(...achievementDefinitions.map((achievement) => {
      const unlocked = state.achievementProgress.unlockedIds.has(achievement.id);
      const item = document.createElement("li");
      item.className = `achievement-card${unlocked ? " unlocked" : ""}`;
      item.setAttribute("aria-label", `${achievement.title}, ${unlocked ? "unlocked" : "locked"}`);
      const badge = document.createElement("span");
      badge.className = "achievement-badge";
      badge.setAttribute("aria-hidden", "true");
      badge.textContent = unlocked ? achievement.icon : "🔒";
      const copy = document.createElement("span");
      copy.className = "achievement-copy";
      const title = document.createElement("strong");
      title.textContent = achievement.title;
      const description = document.createElement("span");
      description.textContent = achievement.description;
      const reward = document.createElement("span");
      reward.className = "achievement-reward";
      reward.textContent = unlocked
        ? `Earned +${achievement.reward} pts`
        : `Locked · +${achievement.reward} pts`;
      copy.append(title, description, reward);
      item.append(badge, copy);
      return item;
    }));
  }

  function formatPlayingTime(milliseconds) {
    const totalMinutes = Math.floor(milliseconds / 60000);
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
  }

  function currentPlayingTime() {
    const activeTime = activePlayStartedAt
      ? Math.max(0, Date.now() - activePlayStartedAt)
      : 0;
    return state.gameStatistics.totalPlayingMs + activeTime;
  }

  function renderScoreChart() {
    const history = state.gameStatistics.scoreHistory.slice(-30).map((entry) => ({ ...entry }));
    const today = localDateKey();
    const latest = history[history.length - 1];
    if (latest && latest.date === today) {
      latest.score = Math.max(latest.score, state.score);
    } else {
      history.push({ date: today, score: state.score });
    }

    const scores = history.map((entry) => entry.score);
    const minimum = Math.min(0, ...scores);
    const maximum = Math.max(1, ...scores);
    const points = history.map((entry, index) => {
      const x = history.length === 1 ? 18 : 18 + (index / (history.length - 1)) * 284;
      const y = 68 - ((entry.score - minimum) / (maximum - minimum)) * 48;
      return `${x},${y}`;
    });
    if (points.length === 1) points.push(`302,${points[0].split(",")[1]}`);
    scoreChartLine.setAttribute("points", points.join(" "));
    scoreChartCurrent.textContent = `${state.score} pts`;
    scoreChartCaption.textContent = `${history.length} daily score record${history.length === 1 ? "" : "s"} · best ${state.gameStatistics.highestScore}`;
    scoreChartElement.setAttribute(
      "aria-label",
      `Score history across ${history.length} daily records. Current total: ${state.score} points.`
    );
  }

  function getLeaderboardRecord(categoryId) {
    const today = localDateKey();
    const scoreHistory = state.gameStatistics.scoreHistory;
    const todayRecord = scoreHistory
      .filter((entry) => entry.date === today)
      .reduce((best, entry) => Math.max(best, entry.score), state.score);
    if (categoryId === "daily") {
      return { value: todayRecord, label: "Today's score", detail: "Best saved score today" };
    }

    if (categoryId === "weekly") {
      const weekStart = new Date();
      weekStart.setDate(weekStart.getDate() - 6);
      const cutoff = localDateKey(weekStart);
      const weekRecords = scoreHistory.filter(
        (entry) => entry.date >= cutoff && entry.date <= today
      );
      const best = weekRecords.reduce((value, entry) => Math.max(value, entry.score), state.score);
      const bestDate = weekRecords.find((entry) => entry.score === best)?.date || today;
      return { value: best, label: "Weekly best score", detail: `Best daily record · ${bestDate}` };
    }

    if (categoryId === "highest-scores") {
      const bestLevel = levels.reduce((best, level) =>
        state.levelProgress.highScores[level.number] > state.levelProgress.highScores[best.number]
          ? level
          : best,
      levels[0]);
      return {
        value: state.levelProgress.highScores[bestLevel.number] || 0,
        label: "Best level score",
        detail: `${bestLevel.title} · Level ${bestLevel.number}`
      };
    }

    if (categoryId === "most-crystals") {
      return {
        value: state.gameStatistics.totalCrystalFinds,
        label: "Crystals collected",
        detail: `${state.gameStatistics.crystalCollectionRecords.length} recent collection records`
      };
    }

    if (categoryId === "most-levels") {
      const completed = state.levelProgress.completedLevelIds.size;
      return {
        value: completed,
        label: "Levels completed",
        detail: `${completed} of ${levels.length} levels`
      };
    }

    return {
      value: state.gameStatistics.highestScore,
      label: "All-time high score",
      detail: "Highest saved total score"
    };
  }

  function renderLeaderboardCategories() {
    leaderboardCategoryList.replaceChildren(...leaderboardCategories.map((category) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "leaderboard-category-button";
      button.dataset.leaderboardCategory = category.id;
      button.setAttribute("aria-pressed", String(state.leaderboardCategory === category.id));
      button.textContent = category.label;
      return button;
    }));
  }

  function renderLeaderboardEntries() {
    const avatar = profileAvatars.find((item) => item.id === state.playerProfile.avatarId) ||
      profileAvatars[0];
    const rank = leaderboardRankTiers.find(
      (tier) => tier.rank === state.leaderboardProgress.currentRank
    ) || leaderboardRankTiers[leaderboardRankTiers.length - 1];
    const record = getLeaderboardRecord(state.leaderboardCategory);
    const entry = {
      name: state.playerProfile.username.trim() || "Explorer",
      avatar,
      rank,
      score: state.score,
      crystals: state.gameStatistics.totalCrystalFinds,
      levels: state.levelProgress.completedLevelIds.size,
      achievements: state.achievementProgress.unlockedIds.size,
      ...record
    };
    const medalIcons = ["♛", "◆", "✦"];
    const item = document.createElement("li");
    item.className = "leaderboard-entry is-current-player is-top-player";

    const position = document.createElement("span");
    position.className = "leaderboard-position rank-position-1";
    position.setAttribute("aria-label", "Highest local position");
    position.textContent = medalIcons[0];

    const playerAvatar = document.createElement("span");
    playerAvatar.className = "leaderboard-avatar";
    playerAvatar.setAttribute("role", "img");
    playerAvatar.setAttribute("aria-label", `${entry.name}'s avatar`);
    playerAvatar.style.color = entry.avatar.color;
    playerAvatar.textContent = entry.avatar.glyph;

    const identity = document.createElement("div");
    identity.className = "leaderboard-entry-identity";
    const name = document.createElement("strong");
    name.textContent = entry.name;
    const title = document.createElement("span");
    title.textContent = `Rank ${entry.rank.rank} · ${entry.rank.title}`;
    identity.append(name, title);

    const metric = document.createElement("div");
    metric.className = "leaderboard-entry-metric";
    const value = document.createElement("strong");
    value.textContent = entry.value.toLocaleString();
    const label = document.createElement("span");
    label.textContent = entry.label;
    const detail = document.createElement("small");
    detail.textContent = entry.detail;
    metric.append(value, label, detail);

    const playerFacts = document.createElement("div");
    playerFacts.className = "leaderboard-entry-facts";
    playerFacts.textContent = `${entry.score.toLocaleString()} points · ${entry.crystals} crystals · ${entry.levels} levels · ${entry.achievements} achievements`;
    item.append(position, playerAvatar, identity, metric, playerFacts);
    leaderboardEntryList.replaceChildren(item);
  }

  function renderLeaderboard() {
    const currentScore = Math.max(state.score, state.gameStatistics.highestScore);
    const currentTier = leaderboardRankTiers.find(
      (tier) => tier.rank === state.leaderboardProgress.currentRank
    ) || leaderboardRankTiers[leaderboardRankTiers.length - 1];
    const nextTier = leaderboardRankTiers.find(
      (tier) => tier.rank === currentTier.rank - 1
    );
    leaderboardRankIcon.textContent = currentTier.icon;
    leaderboardRankTitle.textContent = currentTier.title;
    leaderboardRankNumber.textContent = `Rank ${currentTier.rank}`;
    leaderboardCurrentScore.textContent = state.score.toLocaleString();
    leaderboardPreviousRank.textContent = state.leaderboardProgress.previousRank
      ? `Rank ${state.leaderboardProgress.previousRank} · ${leaderboardRankTiers.find(
        (tier) => tier.rank === state.leaderboardProgress.previousRank
      ).title}`
      : "—";

    if (nextTier) {
      const range = nextTier.minimumScore - currentTier.minimumScore;
      const progress = Math.max(
        0,
        Math.min(range, currentScore - currentTier.minimumScore)
      );
      const pointsNeeded = Math.max(0, nextTier.minimumScore - currentScore);
      const percentage = range > 0 ? Math.round((progress / range) * 100) : 100;
      leaderboardNextRankPoints.textContent = `${pointsNeeded.toLocaleString()} points`;
      leaderboardProgressCopy.textContent = `${pointsNeeded.toLocaleString()} points to ${nextTier.title}`;
      leaderboardProgressTrack.setAttribute("aria-valuemax", String(range));
      leaderboardProgressTrack.setAttribute("aria-valuenow", String(progress));
      leaderboardProgressFill.style.width = `${percentage}%`;
    } else {
      leaderboardNextRankPoints.textContent = "Top rank";
      leaderboardProgressCopy.textContent = "Highest local rank reached.";
      leaderboardProgressTrack.setAttribute("aria-valuemax", "1");
      leaderboardProgressTrack.setAttribute("aria-valuenow", "1");
      leaderboardProgressFill.style.width = "100%";
    }

    leaderboardBadgeList.replaceChildren(...leaderboardRankTiers.slice().reverse().map((tier) => {
      const reached = currentScore >= tier.minimumScore;
      const item = document.createElement("li");
      item.className = `leaderboard-badge${reached ? " is-earned" : ""}`;
      const icon = document.createElement("span");
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = tier.icon;
      const copy = document.createElement("div");
      const title = document.createElement("strong");
      title.textContent = `Rank ${tier.rank} · ${tier.title}`;
      const status = document.createElement("small");
      status.textContent = reached
        ? tier.rewardPoints > 0 && state.leaderboardProgress.rewardedRanks.includes(tier.rank)
          ? `Earned · reward claimed`
          : "Earned · local score milestone"
        : `${tier.minimumScore.toLocaleString()} points required`;
      copy.append(title, status);
      item.append(icon, copy);
      return item;
    }));

    renderLeaderboardCategories();
    renderLeaderboardEntries();
  }

  function updateProgressChart(chart, value, maximum) {
    const progress = Math.max(0, Math.min(maximum, value));
    const percentage = maximum > 0 ? Math.round((progress / maximum) * 100) : 0;
    chart.track.setAttribute("aria-valuemax", String(maximum));
    chart.track.setAttribute("aria-valuenow", String(progress));
    chart.fill.style.width = `${percentage}%`;
    chart.label.textContent = `${progress} / ${maximum}`;
  }

  function renderLevelPerformance() {
    levelPerformanceList.replaceChildren(...levels.map((level) => {
      const run = state.levelProgress.runs.get(level.number);
      const completed = state.levelProgress.completedLevelIds.has(level.number);
      const item = document.createElement("li");
      item.className = "level-performance-row";
      const name = document.createElement("span");
      name.className = "record-name";
      name.textContent = `Level ${level.number} · ${level.title}`;
      const best = document.createElement("span");
      best.className = "record-value";
      best.textContent = `Best ${state.levelProgress.highScores[level.number] || 0}`;
      const attempts = document.createElement("span");
      attempts.className = "record-attempts";
      attempts.textContent = `${run ? run.runNumber : 0} run${run && run.runNumber === 1 ? "" : "s"}${completed ? " · complete" : ""}`;
      item.append(name, best, attempts);
      return item;
    }));
  }

  function renderCrystalRecords() {
    const records = state.gameStatistics.crystalCollectionRecords.slice(-10).reverse();
    if (records.length === 0) {
      const empty = document.createElement("li");
      empty.className = "crystal-record-row";
      empty.textContent = "Your crystal discoveries will appear here.";
      crystalRecordList.replaceChildren(empty);
      return;
    }

    crystalRecordList.replaceChildren(...records.map((record) => {
      const crystal = crystalDefinitionsById.get(record.id);
      const item = document.createElement("li");
      item.className = "crystal-record-row";
      const glyph = document.createElement("span");
      glyph.className = "crystal-record-glyph";
      glyph.setAttribute("aria-hidden", "true");
      glyph.textContent = "✧";
      const name = document.createElement("span");
      name.className = "record-name";
      name.textContent = crystal ? crystal.name : "Crystal";
      const date = document.createElement("span");
      date.className = "record-value";
      date.textContent = record.date
        ? new Date(`${record.date}T00:00:00`).toLocaleDateString(undefined, { month: "short", day: "numeric" })
        : "Earlier";
      item.append(glyph, name, date);
      return item;
    }));
  }

  function renderAvatarPicker() {
    const availableAvatars = profileAvatars.filter((avatar) =>
      !avatar.shopItemId || state.shopProgress.purchasedItems.includes(avatar.shopItemId)
    );
    avatarPicker.replaceChildren(...availableAvatars.map((avatar) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "avatar-choice";
      button.dataset.avatar = avatar.id;
      button.setAttribute("aria-label", `${avatar.label} avatar`);
      button.setAttribute("aria-pressed", String(avatar.id === state.playerProfile.avatarId));
      button.textContent = avatar.glyph;
      button.style.color = avatar.color;
      return button;
    }));
  }

  function renderPlayerDashboard(saveStatus = "Profile saved automatically") {
    const avatar = profileAvatars.find((option) => option.id === state.playerProfile.avatarId) ||
      profileAvatars[0];
    const displayName = state.playerProfile.username.trim() || "Explorer";
    profileAvatar.textContent = avatar.glyph;
    profileAvatar.style.color = avatar.color;
    profileAvatar.style.borderColor = avatar.color;
    profileAvatar.style.background = `radial-gradient(circle, ${avatar.color}35, rgba(31, 52, 45, 0.8))`;
    profileAvatar.setAttribute("aria-label", `${displayName}'s ${avatar.label} avatar`);
    gamePlayerAvatar.textContent = avatar.glyph;
    gamePlayerAvatar.style.color = avatar.color;
    gamePlayerName.textContent = displayName;
    characterAccessory.querySelectorAll("option[data-shop-item]").forEach((option) => {
      option.disabled = !state.shopProgress.purchasedItems.includes(option.dataset.shopItem);
    });
    if (playerNameInput.value !== state.playerProfile.username) {
      playerNameInput.value = state.playerProfile.username;
    }
    characterAppearance.value = state.playerProfile.appearance;
    characterOutfit.value = state.playerProfile.outfit;
    characterColor.value = state.playerProfile.characterColor;
    characterAccessory.value = state.playerProfile.accessory;
    characterEffect.value = state.playerProfile.effect;
    avatarPicker.querySelectorAll("button[data-avatar]").forEach((button) => {
      const selected = button.dataset.avatar === state.playerProfile.avatarId;
      button.setAttribute("aria-pressed", String(selected));
      button.classList.toggle("selected", selected);
    });
    profileSaveStatus.textContent = saveStatus;

    profileCurrentLevel.textContent = `Level ${state.currentLevel}`;
    profileTotalScore.textContent = String(state.score);
    profileCrystalCount.textContent = `${state.collectedCrystalIds.size} / ${crystalDefinitions.length}`;
    profileMissionCount.textContent = String(state.achievementProgress.missionsCompleted);
    profileAchievementCount.textContent = `${state.achievementProgress.unlockedIds.size} / ${achievementDefinitions.length}`;
    profilePuzzleCount.textContent = String(state.achievementProgress.puzzlesCompleted);

    const completedLevels = state.levelProgress.completedLevelIds.size;
    profileCompletedLevels.textContent = `${completedLevels} / ${levels.length}`;
    const bestLevel = Array.from(state.levelProgress.completedLevelIds).reduce(
      (best, number) => state.levelProgress.highScores[number] >
        (best ? state.levelProgress.highScores[best] : -1)
        ? number
        : best,
      0
    );
    statisticElements.gamesPlayed.textContent = String(state.gameStatistics.gamesPlayed);
    statisticElements.levelsCompleted.textContent = `${completedLevels} / ${levels.length}`;
    statisticElements.totalCrystals.textContent = String(state.gameStatistics.totalCrystalFinds);
    statisticElements.totalPoints.textContent = String(state.score);
    const completedLevelChallenges = Array.from(state.levelProgress.runs.values()).filter(
      (run) => run.advancedChallenge.status === "completed"
    ).length;
    statisticElements.challengesCompleted.textContent = String(
      state.challenge.completedChallengeIds.size + completedLevelChallenges
    );
    statisticElements.puzzlesCompleted.textContent = String(state.achievementProgress.puzzlesCompleted);
    statisticElements.drawingsCreated.textContent = String(state.achievementProgress.drawingsCreated);
    statisticElements.missionsCompleted.textContent = String(state.achievementProgress.missionsCompleted);
    statisticElements.achievementsUnlocked.textContent = `${state.achievementProgress.unlockedIds.size} / ${achievementDefinitions.length}`;
    statisticElements.highestScore.textContent = String(state.gameStatistics.highestScore);
    statisticElements.bestLevel.textContent = bestLevel
      ? `Level ${bestLevel} · ${state.levelProgress.highScores[bestLevel]} pts`
      : "None";
    statisticElements.playingTime.textContent = formatPlayingTime(currentPlayingTime());

    updateProgressChart(progressChartElements.crystals, state.collectedCrystalIds.size, crystalDefinitions.length);
    updateProgressChart(progressChartElements.levels, completedLevels, levels.length);
    updateProgressChart(
      progressChartElements.missions,
      state.dailyMissionProgress.completedMissionIds.size,
      dailyMissionDefinitions.length
    );
    updateProgressChart(
      progressChartElements.achievements,
      state.achievementProgress.unlockedIds.size,
      achievementDefinitions.length
    );
    renderScoreChart();
    renderLevelPerformance();
    renderCrystalRecords();
  }

  function flushPlayingTime(pause = false) {
    if (activePlayStartedAt) {
      state.gameStatistics.totalPlayingMs += Math.max(0, Date.now() - activePlayStartedAt);
      activePlayStartedAt = pause ? 0 : Date.now();
      saveProgress();
    }
    renderPlayerDashboard();
  }

  function renderRewardDashboard() {
    scoreValue.textContent = String(state.score);
    challengeTotalScore.textContent = String(state.score);
    renderDailyMissions();
    renderAchievements();
    renderPlayerDashboard();
  }

  function scheduleDailyMissionRollover() {
    const now = new Date();
    const nextDay = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    window.setTimeout(() => {
      if (refreshDailyMissionDate()) {
        missionNotification.textContent = "A fresh set of daily goals is ready.";
        saveProgress();
        renderDailyMissions();
      }
      renderDailyRewards();
      scheduleDailyMissionRollover();
    }, Math.max(1000, nextDay.getTime() - now.getTime() + 50));
  }

  function advanceDailyMission(metric, amount) {
    if (refreshDailyMissionDate()) saveProgress();
    const maximum = { crystals: 10, puzzles: puzzles.length, patterns: 3, points: 100 }[metric];
    if (!maximum || amount <= 0) return;
    state.dailyMissionProgress.values[metric] = Math.min(
      maximum,
      state.dailyMissionProgress.values[metric] + amount
    );

    let completedMission = false;
    dailyMissionDefinitions.forEach((mission) => {
      if (
        mission.metric !== metric ||
        state.dailyMissionProgress.values[metric] < mission.target ||
        state.dailyMissionProgress.completedMissionIds.has(mission.id)
      ) {
        return;
      }

      state.dailyMissionProgress.completedMissionIds.add(mission.id);
      state.achievementProgress.missionsCompleted += 1;
      state.score += mission.reward;
      if (state.started && state.levelRun.status === "active") {
        state.levelRun.bonusPoints += mission.reward;
      }
      completedMission = true;
      missionNotification.textContent = `${mission.title} complete! +${mission.reward} bonus points.`;
      showRewardToast("Daily mission complete!", `${mission.title} · +${mission.reward} points`, "mission");
      playSound("reward");
    });

    if (completedMission) unlockEligibleAchievements();
    renderDailyMissions();
    if (completedMission) renderRewardDashboard();
  }

  function unlockEligibleAchievements(playSoundEffect = true) {
    let unlockedAny = false;
    let unlockedInPass = true;
    while (unlockedInPass) {
      unlockedInPass = false;
      achievementDefinitions.forEach((achievement) => {
        if (state.achievementProgress.unlockedIds.has(achievement.id)) return;
        const eligible = {
          "first-crystal": state.collectedCrystalIds.size >= 1,
          "crystal-hunter": state.collectedCrystalIds.size >= 25,
          "crystal-collector": state.gameStatistics.totalCrystalFinds >= 10,
          "ruby-hunter": state.gameStatistics.crystalTypeCounts.ruby >= 10,
          "diamond-master": state.gameStatistics.crystalTypeCounts.diamond >= 5,
          "geode-master": state.achievementProgress.puzzlesCompleted >= 10,
          "pattern-artist": state.achievementProgress.drawingsCreated >= 10,
          "score-champion": state.score >= 500,
          "level-explorer": state.levelProgress.completedLevelIds.size >= 5,
          "speed-champion": state.levelRun.advancedChallenge.status === "completed",
          "power-up-expert": state.powerUps.usedIds.size === powerUpDefinitions.length,
          "mission-master": state.achievementProgress.missionsCompleted >= 10
        }[achievement.id];
        if (!eligible) return;

        state.achievementProgress.unlockedIds.add(achievement.id);
        state.achievementProgress.earnedBonusPoints += achievement.reward;
        state.score += achievement.reward;
        if (state.levelRun.status === "active") {
          state.levelRun.achievementUnlockIds.add(achievement.id);
          state.levelRun.bonusPoints += achievement.reward;
        }
        unlockedAny = true;
        unlockedInPass = true;
        showRewardToast(
          `Achievement unlocked · ${achievement.title}`,
          `${achievement.description} +${achievement.reward} bonus points`,
          "achievement"
        );
        if (playSoundEffect) playSound("reward");
      });
    }

    if (unlockedAny) renderRewardDashboard();
    return unlockedAny;
  }

  function awardGameplayPoints(amount, isBonus = false) {
    if (!Number.isSafeInteger(amount) || amount <= 0) return 0;
    const awardedAmount = hasActivePowerUp("double-score") ? amount * 2 : amount;
    state.score += awardedAmount;
    if (isBonus && state.started && state.levelRun.status === "active") {
      state.levelRun.bonusPoints += awardedAmount;
    }
    advanceDailyMission("points", awardedAmount);
    unlockEligibleAchievements();
    return awardedAmount;
  }

  function hasActivePowerUp(id, now = Date.now()) {
    return (state.powerUps.activeUntil.get(id) || 0) > now;
  }

  function hasActiveGameTimer() {
    return state.levelRun.advancedChallenge.status === "active" ||
      state.challenge.status === "active";
  }

  function renderPowerUps(now = Date.now()) {
    const active = [];
    powerUpInventory.querySelectorAll("[data-power-up]").forEach((button) => {
      const id = button.dataset.powerUp;
      const definition = powerUpDefinitionsById.get(id);
      if (!definition) return;

      const count = state.powerUps.inventory[id];
      const expiresAt = state.powerUps.activeUntil.get(id) || 0;
      const secondsRemaining = Math.max(0, Math.ceil((expiresAt - now) / 1000));
      const countLabel = button.querySelector("[data-power-up-count]");
      const actionLabel = button.querySelector(".power-up-action");
      if (secondsRemaining > 0) {
        state.powerUps.lastRenderedSeconds.set(id, secondsRemaining);
      } else {
        state.powerUps.lastRenderedSeconds.delete(id);
      }
      countLabel.textContent = String(count);
      actionLabel.textContent = secondsRemaining ? `Active ${secondsRemaining}s` : "Activate";
      button.disabled = count === 0 || !state.started ||
        (id === "time-bonus" && !hasActiveGameTimer());
      button.title = `${definition.description} ${count} available.`;
      button.style.setProperty("--power-up-color", definition.color);
      button.classList.toggle("is-active", secondsRemaining > 0);
      if (secondsRemaining > 0) {
        active.push(`${definition.name} · ${secondsRemaining}s`);
      }
    });

    activePowerUpsStatus.textContent = active.length
      ? `Active: ${active.join(" · ")}`
      : "No abilities active";
  }

  function updateActivePowerUps() {
    const now = Date.now();
    let shouldRender = false;
    const expired = [];
    state.powerUps.activeUntil.forEach((expiresAt, id) => {
      const secondsRemaining = Math.ceil((expiresAt - now) / 1000);
      if (secondsRemaining <= 0) {
        state.powerUps.activeUntil.delete(id);
        state.powerUps.lastRenderedSeconds.delete(id);
        const definition = powerUpDefinitionsById.get(id);
        if (definition) expired.push(definition.name);
        shouldRender = true;
      } else if (state.powerUps.lastRenderedSeconds.get(id) !== secondsRemaining) {
        shouldRender = true;
      }
    });

    if (shouldRender) {
      renderPowerUps(now);
      if (expired.length) {
        powerUpMessage.textContent = `${expired.join(", ")} expired.`;
        saveProgress();
      }
    }
  }

  function activatePowerUp(id) {
    const definition = powerUpDefinitionsById.get(id);
    if (!definition || !state.started || state.powerUps.inventory[id] <= 0) return;

    const now = Date.now();
    if (id === "time-bonus" && !hasActiveGameTimer()) return;

    state.powerUps.inventory[id] -= 1;
    state.powerUps.usedIds.add(id);
    if (id === "time-bonus") {
      const extraTime = definition.timeBonusSeconds * 1000;
      const activeTimers = [];
      if (state.levelRun.advancedChallenge.status === "active") {
        activeTimers.push(state.levelRun.advancedChallenge);
      }
      if (state.challenge.status === "active") activeTimers.push(state.challenge);
      activeTimers.forEach((timer) => {
        timer.deadline += extraTime;
        timer.remainingSeconds = Math.ceil((timer.deadline - now) / 1000);
      });
      renderLevelChallenge();
      renderChallenge();
      powerUpMessage.textContent = `Time Bonus activated: +${definition.timeBonusSeconds} seconds to active timers.`;
    } else {
      const currentExpiry = state.powerUps.activeUntil.get(id) || now;
      const expiresAt = Math.max(now, currentExpiry) + definition.durationSeconds * 1000;
      state.powerUps.activeUntil.set(id, expiresAt);
      state.powerUps.lastRenderedSeconds.set(id, 0);
      powerUpMessage.textContent = `${definition.name} activated for ${definition.durationSeconds} seconds.`;
    }

    playSound("power-up-activate", definition);
    unlockEligibleAchievements();
    renderPowerUps(now);
    saveProgress();
  }

  function recordPuzzleCompletion(puzzleId) {
    state.achievementProgress.puzzlesCompleted += 1;
    if (refreshDailyMissionDate()) {
      missionNotification.textContent = "A fresh set of daily goals is ready.";
    }
    if (!state.dailyMissionProgress.completedPuzzleIds.has(puzzleId)) {
      state.dailyMissionProgress.completedPuzzleIds.add(puzzleId);
      advanceDailyMission("puzzles", 1);
    }
    unlockEligibleAchievements();
  }

  function recordDrawingCreated(isPattern) {
    state.achievementProgress.drawingsCreated += 1;
    if (isPattern) advanceDailyMission("patterns", 1);
    unlockEligibleAchievements();
    saveProgress();
    renderRewardDashboard();
  }

  function getCurrentLevel() {
    return levels.find((level) => level.number === state.currentLevel);
  }

  function renderLevelChallenge() {
    const level = getCurrentLevel();
    const run = state.levelRun;
    const challenge = level.advancedChallenge;
    const progress = Math.min(run.collectedCrystalIds.size, level.target);
    const challengeState = run.advancedChallenge;
    const timerNow = run.pausedAt || Date.now();
    const remaining = challengeState.status === "active"
      ? Math.max(0, Math.ceil((challengeState.deadline - timerNow) / 1000))
      : challengeState.status === "ready"
        ? challenge.seconds
        : challengeState.remainingSeconds;
    const isWarning = challengeState.status === "active" && remaining <= 30;
    const obstacleCount = Object.values(levelObstacleLayouts[state.currentLevel - 1])
      .reduce((total, items) => total + items.length, 0);

    levelChallengeName.textContent = challenge.name;
    levelChallengeStatus.textContent = run.pausedAt && challengeState.status === "active"
      ? "PAUSED"
      : ({
        ready: "READY",
        active: "IN PROGRESS",
        expired: "TIME UP",
        completed: "COMPLETE"
      }[challengeState.status]);
    levelChallengeCopy.textContent = run.pausedAt && challengeState.status === "active"
      ? "Level paused. Resume to continue the timer and timed challenge."
      : challengeState.status === "completed"
      ? `Timed goal cleared. +${challenge.reward} bonus points added to your score.`
      : challengeState.status === "expired"
        ? "Bonus time expired. Keep collecting to finish the level, or replay for another timed run."
        : `Collect ${level.target} crystals in ${formatTime(challenge.seconds)} for +${challenge.reward} points. Navigate ${obstacleCount} obstacles.`;
    levelChallengeTimer.textContent = formatTime(remaining);
    levelRunTimer.textContent = formatTime(Math.floor(getLevelRunElapsedMs(run) / 1000));
    levelChallengeProgress.setAttribute("aria-valuemax", String(level.target));
    levelChallengeProgress.setAttribute("aria-valuenow", String(progress));
    levelChallengeProgressFill.style.width = `${(progress / level.target) * 100}%`;
    levelChallengePanel.classList.toggle("is-complete", challengeState.status === "completed");
    levelChallengePanel.classList.toggle("is-expired", challengeState.status === "expired");
    levelChallengePanel.classList.toggle("is-warning", isWarning);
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
    levelCrystalPoints.textContent = String(run.crystalPoints);
    levelTimeTaken.textContent = formatTime(Math.floor(run.elapsedMs / 1000));
    levelBonusPoints.textContent = String(run.bonusPoints);
    const unlockedAchievements = Array.from(run.achievementUnlockIds, (id) =>
      achievementDefinitions.find((achievement) => achievement.id === id)
    ).filter(Boolean);
    levelAchievementsUnlocked.textContent = unlockedAchievements.length
      ? unlockedAchievements.map((achievement) => achievement.title).join(", ")
      : "None";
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
    levelMeta.textContent = `${level.difficulty} · ${level.environment} · Collect ${level.target} crystals · Highest score ${state.levelProgress.highScores[level.number]}`;
    worldEnvironmentTitle.textContent = level.environment;
    worldEnvironmentName.textContent = level.environment.toUpperCase();
    worldCaptionTitle.textContent = level.environment === "Geode Valley"
      ? "THE FIRST SETTLEMENT"
      : level.environment.toUpperCase();
    canvas.setAttribute(
      "aria-label",
      `Explore ${level.environment} with glowing crystals, environment decorations, blocked paths, moving hazards, and an explorer`
    );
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
    startButton.hidden = state.levelRun.status === "active";
    startButton.disabled = state.levelRun.status === "complete";
    startButton.innerHTML = state.levelRun.status === "complete"
      ? '<span aria-hidden="true">✓</span> Level Complete'
      : '<span aria-hidden="true">▶</span> Start Level';
    pauseButton.hidden = state.levelRun.status !== "active";
    pauseButton.textContent = state.started ? "Pause Level" : "Resume Level";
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
      card.setAttribute("aria-label", `Level ${level.number}, ${level.title}, ${level.environment}, ${level.difficulty}, collect ${level.target} crystals, ${isCompleted ? "completed" : isUnlocked ? "unlocked" : "locked"}, highest score ${state.levelProgress.highScores[level.number]}`);
      if (isCurrent) card.setAttribute("aria-current", "step");

      const node = document.createElement("span");
      node.className = "level-node";
      node.textContent = isCompleted ? "✓" : String(level.number);

      const details = document.createElement("span");
      const title = document.createElement("strong");
      title.textContent = level.title;
      const description = document.createElement("small");
      description.textContent = `${level.environment} · ${level.difficulty} · Target ${level.target} · Best ${state.levelProgress.highScores[level.number]}`;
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
    const dailyMissionsReset = refreshDailyMissionDate();
    scoreValue.textContent = String(state.score);
    Object.entries(state.resources).forEach(([resource, amount]) => {
      resourceValues[resource].textContent = String(amount);
    });
    renderLevelTitle();
    renderLevelChallenge();
    renderLevelPath();
    renderLevelResult();
    renderPlayerStatus();
    renderInventory();
    renderPowerUps();
    renderChallenge();
    renderStudio();
    renderDailyRewards();
    renderDailyMissions();
    renderAchievements();
    renderPlayerDashboard();
    if (!gameShopPanel.hidden) renderShop();
    if (!leaderboardPanel.hidden) renderLeaderboard();
    if (
      dailyMissionsReset ||
      state.dailyMissionNeedsSave ||
      state.dailyRewardNeedsSave ||
      state.shopNeedsSave ||
      state.profileNeedsSave ||
      state.progressNeedsSave
    ) {
      state.dailyMissionNeedsSave = false;
      state.dailyRewardNeedsSave = false;
      state.shopNeedsSave = false;
      state.profileNeedsSave = false;
      state.progressNeedsSave = false;
      saveProgress();
    }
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
    Object.entries(state.dailyRewardProgress.bonusCrystals).forEach(([crystalType, quantity]) => {
      if (quantity > 0) {
        quantities.set(crystalType, (quantities.get(crystalType) || 0) + quantity);
      }
    });
    Object.entries(state.shopProgress.bonusCrystals).forEach(([crystalType, quantity]) => {
      if (quantity > 0) {
        quantities.set(crystalType, (quantities.get(crystalType) || 0) + quantity);
      }
    });
    Object.entries(state.shopProgress.spentCrystals).forEach(([crystalType, spent]) => {
      quantities.set(
        crystalType,
        Math.max(0, (quantities.get(crystalType) || 0) - spent)
      );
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
        value.textContent = type.rewardOnly
          ? "Weekly login bonus"
          : `Value: ${type.points} points${type.bonus ? ` + ${type.bonus} rarity bonus` : ""}`;
        facts.append(quantity, value);
        const rewardQuantity = state.dailyRewardProgress.bonusCrystals[type.id] || 0;
        if (rewardQuantity > 0) {
          const rewardSource = document.createElement("span");
          rewardSource.textContent = `Login bonus: ${rewardQuantity} (inventory only)`;
          facts.append(rewardSource);
        }
        const shopRewardQuantity = state.shopProgress.bonusCrystals[type.id] || 0;
        if (shopRewardQuantity > 0) {
          const rewardSource = document.createElement("span");
          rewardSource.textContent = `Shop cache: ${shopRewardQuantity}`;
          facts.append(rewardSource);
        }

        details.append(topline, description, facts);
        item.append(icon, details);
        return item;
      });

    const total = Array.from(quantities.values()).reduce((sum, quantity) => sum + quantity, 0);
    inventoryCount.textContent = `${total} ${total === 1 ? "crystal" : "crystals"}`;
    inventoryEmpty.hidden = total > 0;
    inventoryList.hidden = total === 0;
    inventoryList.replaceChildren(...items);
  }

  function getCrystalBalances() {
    const balances = Object.fromEntries(scoredCrystalTypes.map((type) => [type, 0]));
    state.collectedCrystalIds.forEach((crystalId) => {
      const crystal = crystalDefinitionsById.get(crystalId);
      const category = crystal ? crystalScoreCategory(crystal.typeId) : "";
      if (category && Object.prototype.hasOwnProperty.call(balances, category)) {
        balances[category] += 1;
      }
    });
    [state.dailyRewardProgress.bonusCrystals, state.shopProgress.bonusCrystals]
      .forEach((crystalCounts) => {
        scoredCrystalTypes.forEach((type) => {
          balances[type] += crystalCounts[type] || 0;
        });
      });
    scoredCrystalTypes.forEach((type) => {
      balances[type] = Math.max(0, balances[type] - state.shopProgress.spentCrystals[type]);
    });
    return balances;
  }

  function getShopCurrencyName(currency) {
    const crystal = crystalTypesById.get(currency);
    return crystal ? crystal.name.replace(" Crystal", "") : currency;
  }

  function getShopCurrencyAmount(amount, currency) {
    const name = getShopCurrencyName(currency);
    const plural = name === "Ruby" ? "Rubies" : `${name}s`;
    return `${amount} ${amount === 1 ? name : plural}`;
  }

  function renderShopWallet(balances) {
    shopWallet.replaceChildren(...scoredCrystalTypes.map((type) => {
      const item = document.createElement("div");
      item.className = "shop-wallet-item";
      const glyph = document.createElement("span");
      glyph.className = "shop-wallet-glyph";
      glyph.setAttribute("aria-hidden", "true");
      glyph.textContent = "◆";
      glyph.style.setProperty("--gem-color", crystalTypesById.get(type).color);
      const copy = document.createElement("span");
      copy.className = "shop-wallet-copy";
      const name = document.createElement("span");
      name.textContent = getShopCurrencyName(type);
      const balance = document.createElement("strong");
      balance.textContent = String(balances[type]);
      copy.append(name, balance);
      item.append(glyph, copy);
      return item;
    }));
  }

  function renderShopCategories() {
    shopCategoryList.replaceChildren(...shopCategories.map((category) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "shop-category-button";
      button.dataset.shopCategory = category.id;
      button.setAttribute("aria-pressed", String(state.shopCategory === category.id));
      button.textContent = category.label;
      return button;
    }));
  }

  function renderShopInventory() {
    const purchased = shopItemDefinitions.filter(
      (item) => state.shopProgress.purchasedCounts[item.id] > 0
    );
    if (!purchased.length) {
      const empty = document.createElement("li");
      empty.className = "shop-empty-state";
      empty.textContent = "Items you buy will appear here.";
      shopInventoryList.replaceChildren(empty);
    } else {
      shopInventoryList.replaceChildren(...purchased.map((item) => {
        const row = document.createElement("li");
        const name = document.createElement("strong");
        name.textContent = item.name;
        const details = document.createElement("span");
        if (item.powerUpId) {
          details.textContent = `${state.powerUps.inventory[item.powerUpId]} available · ${state.shopProgress.purchasedCounts[item.id]} purchased`;
        } else if (item.avatarId) {
          details.textContent = `Avatar unlocked${state.playerProfile.avatarId === item.avatarId ? " · equipped" : ""}`;
        } else if (item.accessoryId) {
          details.textContent = `Accessory unlocked${state.playerProfile.accessory === item.accessoryId ? " · equipped" : ""}`;
        } else {
          details.textContent = `Opened ${state.shopProgress.purchasedCounts[item.id]} · rewards added to inventory`;
        }
        row.append(name, details);
        return row;
      }));
    }

    const history = state.shopProgress.purchaseHistory.slice(0, 8);
    if (!history.length) {
      const empty = document.createElement("li");
      empty.className = "shop-empty-state";
      empty.textContent = "Your purchases will be recorded here.";
      shopPurchaseHistory.replaceChildren(empty);
      return;
    }
    shopPurchaseHistory.replaceChildren(...history.map((entry) => {
      const item = shopItemDefinitions.find((definition) => definition.id === entry.itemId);
      const row = document.createElement("li");
      const name = document.createElement("strong");
      name.textContent = item ? item.name : "Shop item";
      const details = document.createElement("span");
      const currency = item ? getShopCurrencyName(item.currency) : "crystals";
      const date = new Date(`${entry.date}T00:00:00`).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric"
      });
      details.textContent = `${entry.quantity > 1 ? `Qty ${entry.quantity} · ` : ""}${getShopCurrencyAmount(entry.totalPrice, item ? item.currency : currency)} · ${date} · ${entry.message}`;
      row.append(name, details);
      return row;
    }));
  }

  function renderShop() {
    const balances = getCrystalBalances();
    renderShopWallet(balances);
    renderShopCategories();
    const availableItems = shopItemDefinitions.filter(
      (item) => state.shopCategory === "all" || item.category === state.shopCategory
    );
    shopItemList.replaceChildren(...availableItems.map((item) => {
      const card = document.createElement("article");
      card.className = "shop-item-card";
      const heading = document.createElement("div");
      heading.className = "shop-item-heading";
      const icon = document.createElement("span");
      icon.className = "shop-item-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = item.icon;
      const title = document.createElement("div");
      title.className = "shop-item-title";
      const name = document.createElement("strong");
      name.textContent = item.name;
      const category = document.createElement("span");
      category.textContent = shopCategories.find((option) => option.id === item.category).label;
      title.append(name, category);
      heading.append(icon, title);

      const description = document.createElement("p");
      description.className = "shop-item-description";
      description.textContent = item.description;

      const footer = document.createElement("div");
      footer.className = "shop-item-footer";
      const oneTimeUnlock = Boolean(item.avatarId || item.accessoryId);
      const owned = oneTimeUnlock && state.shopProgress.purchasedItems.includes(item.id);
      const quantity = item.repeatable
        ? [1, 2, 5].includes(state.shopQuantities[item.id])
          ? state.shopQuantities[item.id]
          : 1
        : 1;
      const totalPrice = item.price * quantity;
      const balance = balances[item.currency];
      const stock = document.createElement("span");
      stock.className = "shop-item-stock";
      if (item.powerUpId) {
        stock.textContent = `${state.powerUps.inventory[item.powerUpId]} power-up${state.powerUps.inventory[item.powerUpId] === 1 ? "" : "s"} available`;
      } else if (owned) {
        stock.textContent = "Unlocked in your profile";
      } else if (balance < totalPrice) {
        stock.textContent = `Need ${getShopCurrencyAmount(totalPrice - balance, item.currency)} more`;
      } else {
        stock.textContent = "Available to purchase";
      }

      const actions = document.createElement("div");
      actions.className = "shop-item-actions";
      const price = document.createElement("span");
      price.className = "shop-item-price";
      price.textContent = `${getShopCurrencyAmount(item.price, item.currency)}${item.repeatable ? " each" : ""}`;
      if (item.repeatable) {
        const quantityLabel = document.createElement("label");
        quantityLabel.className = "shop-quantity-control";
        quantityLabel.textContent = "Qty";
        const quantitySelect = document.createElement("select");
        quantitySelect.dataset.shopQuantity = item.id;
        quantitySelect.setAttribute("aria-label", `${item.name} purchase quantity`);
        [1, 2, 5].forEach((value) => {
          const option = document.createElement("option");
          option.value = String(value);
          option.textContent = String(value);
          option.selected = value === quantity;
          quantitySelect.append(option);
        });
        quantityLabel.append(quantitySelect);
        actions.append(quantityLabel);
      }
      const buyButton = document.createElement("button");
      buyButton.type = "button";
      buyButton.className = "button button-primary";
      buyButton.dataset.buyItem = item.id;
      buyButton.textContent = owned ? "Owned" : "Buy";
      buyButton.disabled = owned || balance < totalPrice;
      buyButton.setAttribute(
        "aria-label",
        owned
          ? `${item.name} already owned`
          : `Buy ${quantity} ${item.name} for ${getShopCurrencyAmount(totalPrice, item.currency)}`
      );
      if (item.repeatable) buyButton.textContent = owned ? "Owned" : `Buy · ${totalPrice}`;
      actions.append(price, buyButton);
      footer.append(stock, actions);
      card.append(heading, description, footer);
      return card;
    }));
    renderShopInventory();
  }

  function purchaseShopItem(itemId) {
    const item = shopItemDefinitions.find((definition) => definition.id === itemId);
    if (!item) return;
    const unlockable = Boolean(item.avatarId || item.accessoryId);
    if (unlockable && state.shopProgress.purchasedItems.includes(item.id)) {
      shopNotification.textContent = `${item.name} is already unlocked.`;
      return;
    }

    const quantity = item.repeatable && [1, 2, 5].includes(state.shopQuantities[item.id])
      ? state.shopQuantities[item.id]
      : 1;
    const totalPrice = item.price * quantity;
    const balance = getCrystalBalances()[item.currency];
    if (!Number.isSafeInteger(totalPrice) || balance < totalPrice) {
      shopNotification.textContent = `Not enough ${getShopCurrencyName(item.currency)} crystals for that purchase.`;
      renderShop();
      return;
    }

    const purchaseDescription = `${quantity > 1 ? `${quantity} × ` : ""}${item.name} for ${getShopCurrencyAmount(totalPrice, item.currency)}`;
    if (!window.confirm(`Confirm purchase: ${purchaseDescription}?`)) return;

    const progress = state.shopProgress;
    progress.spentCrystals[item.currency] += totalPrice;
    progress.purchasedCounts[item.id] = Math.min(progress.purchasedCounts[item.id] + quantity, 1000000);
    let rewardMessage = `Purchased ${purchaseDescription}.`;
    if (item.powerUpId) {
      state.powerUps.inventory[item.powerUpId] += quantity;
      progress.purchasedPowerUps[item.powerUpId] = Math.min(
        progress.purchasedPowerUps[item.powerUpId] + quantity,
        1000000
      );
      rewardMessage += ` ${quantity} added to your power-up inventory.`;
    } else if (item.avatarId || item.accessoryId) {
      progress.purchasedItems.push(item.id);
      if (item.avatarId) {
        state.playerProfile.avatarId = item.avatarId;
        rewardMessage += " The new avatar is now equipped.";
      } else {
        state.playerProfile.accessory = item.accessoryId;
        rewardMessage += " The accessory is now equipped.";
      }
    } else if (item.mystery) {
      const mysteryReward = shopMysteryRewards[
        Math.floor(Math.random() * shopMysteryRewards.length)
      ];
      if (mysteryReward.crystal) {
        progress.bonusCrystals[mysteryReward.crystal] = Math.min(
          progress.bonusCrystals[mysteryReward.crystal] + mysteryReward.quantity,
          1000000
        );
        rewardMessage += ` Cache opened: ${mysteryReward.quantity} ${getShopCurrencyName(mysteryReward.crystal)} crystal${mysteryReward.quantity === 1 ? "" : "s"} added.`;
      } else {
        state.score = Math.min(state.score + mysteryReward.points, Number.MAX_SAFE_INTEGER);
        rewardMessage += ` Cache opened: ${mysteryReward.points} bonus points added.`;
      }
      rewardMessage += ` ${mysteryReward.title}.`;
    }

    progress.purchaseHistory.unshift({
      date: localDateKey(),
      itemId: item.id,
      quantity,
      totalPrice,
      message: rewardMessage
    });
    progress.purchaseHistory = progress.purchaseHistory.slice(0, 20);
    shopNotification.textContent = rewardMessage;
    saveProgress();
    renderAvatarPicker();
    renderGameState();
    showRewardToast("Purchase successful", rewardMessage, "shop-purchase");
    playSound("reward");
    if (item.mystery) {
      gameShopPanel.classList.remove("is-opening-cache");
      void gameShopPanel.offsetWidth;
      gameShopPanel.classList.add("is-opening-cache");
      window.setTimeout(() => gameShopPanel.classList.remove("is-opening-cache"), 750);
    }
  }

  function getPuzzle(puzzleId) {
    return puzzles.find((puzzle) => puzzle.id === puzzleId);
  }

  function getPuzzleTargetPaths(puzzleId) {
    const puzzle = getPuzzle(puzzleId);
    if (!puzzle) return [];
    return puzzle.targets.flatMap((target) =>
      drawingPatterns[target.pattern].map((path) => path.map(([x, y]) => ({
        x: target.x + (x - 0.5) * target.size / drawingCanvas.width,
        y: target.y + (y - 0.5) * target.size / drawingCanvas.height
      })))
    );
  }

  function drawStudioStroke(targetContext, stroke) {
    const points = stroke.points;
    if (points.length === 0) return;

    targetContext.save();
    targetContext.globalAlpha = stroke.replica ? 0.76 : 0.96;
    targetContext.globalCompositeOperation = stroke.tool === "eraser" ? "destination-out" : "source-over";
    targetContext.strokeStyle = stroke.color;
    targetContext.fillStyle = stroke.color;
    targetContext.lineWidth = stroke.size;
    targetContext.lineCap = "round";
    targetContext.lineJoin = "round";
    targetContext.shadowColor = stroke.tool === "eraser" ? "transparent" : stroke.color;
    targetContext.shadowBlur = stroke.tool === "eraser" ? 0 : stroke.replica ? 4 : 7;

    if (points.length === 1) {
      targetContext.beginPath();
      targetContext.arc(
        points[0].x * drawingCanvas.width,
        points[0].y * drawingCanvas.height,
        stroke.size / 2,
        0,
        Math.PI * 2
      );
      targetContext.fill();
    } else {
      targetContext.beginPath();
      targetContext.moveTo(points[0].x * drawingCanvas.width, points[0].y * drawingCanvas.height);
      points.slice(1).forEach((point) => {
        targetContext.lineTo(point.x * drawingCanvas.width, point.y * drawingCanvas.height);
      });
      targetContext.stroke();
    }
    targetContext.restore();
  }

  function drawPuzzleGuide() {
    puzzleGuideContext.clearRect(0, 0, puzzleGuideCanvas.width, puzzleGuideCanvas.height);
    if (state.studio.mode !== "puzzle") return;

    puzzleGuideContext.save();
    puzzleGuideContext.strokeStyle = "rgba(214, 193, 255, 0.48)";
    puzzleGuideContext.lineWidth = 2;
    puzzleGuideContext.lineCap = "round";
    puzzleGuideContext.lineJoin = "round";
    puzzleGuideContext.setLineDash([6, 8]);
    puzzleGuideContext.shadowColor = "rgba(184, 145, 255, 0.55)";
    puzzleGuideContext.shadowBlur = 9;
    getPuzzleTargetPaths(state.studio.currentPuzzleId).forEach((path) => {
      if (path.length < 2) return;
      puzzleGuideContext.beginPath();
      puzzleGuideContext.moveTo(path[0].x * puzzleGuideCanvas.width, path[0].y * puzzleGuideCanvas.height);
      path.slice(1).forEach((point) => {
        puzzleGuideContext.lineTo(point.x * puzzleGuideCanvas.width, point.y * puzzleGuideCanvas.height);
      });
      puzzleGuideContext.stroke();
    });
    puzzleGuideContext.restore();
  }

  function drawStudioCanvas() {
    drawingContext.clearRect(0, 0, drawingCanvas.width, drawingCanvas.height);
    state.studio.groups.forEach((group) => {
      group.strokes.forEach((stroke) => drawStudioStroke(drawingContext, stroke));
    });
    if (state.studio.isDrawing && state.studio.activePoints.length > 0) {
      drawStudioStroke(drawingContext, {
        points: state.studio.activePoints,
        color: state.studio.color,
        size: state.studio.brushSize,
        tool: state.studio.tool
      });
    }
    drawPuzzleGuide();
  }

  function updateDrawingHistoryButtons() {
    undoDrawingButton.disabled = state.studio.groups.length === 0;
    redoDrawingButton.disabled = state.studio.redoGroups.length === 0;
  }

  function renderStudio() {
    const puzzle = getPuzzle(state.studio.currentPuzzleId);
    const isPuzzleMode = state.studio.mode === "puzzle";
    const completedCount = state.puzzleProgress.completedPuzzleIds.size;
    puzzleProgressLabel.textContent = `${completedCount} / ${puzzles.length} puzzles complete`;
    puzzleSidebar.hidden = !isPuzzleMode;
    submitPuzzleButton.hidden = !isPuzzleMode;
    resetPuzzleButton.hidden = !isPuzzleMode;
    puzzleModeButton.setAttribute("aria-pressed", String(isPuzzleMode));
    drawingModeButton.setAttribute("aria-pressed", String(!isPuzzleMode));
    puzzleModeButton.classList.toggle("active", isPuzzleMode);
    drawingModeButton.classList.toggle("active", !isPuzzleMode);
    document.querySelector(".drawing-board").classList.toggle("free-draw-mode", !isPuzzleMode);
    studioModeDescription.textContent = isPuzzleMode
      ? "Follow the glowing outline. Draw with your pointer or use the pattern stamp."
      : "Free draw mode: sketch any pattern, then mirror or repeat it with the pantograph controls.";
    boardBadge.textContent = isPuzzleMode
      ? `PUZZLE ${state.studio.currentPuzzleId} / ${puzzles.length}`
      : "FREE DRAW";

    puzzleList.replaceChildren(...puzzles.map((entry) => {
      const item = document.createElement("li");
      const button = document.createElement("button");
      const completed = state.puzzleProgress.completedPuzzleIds.has(entry.id);
      button.type = "button";
      button.dataset.puzzle = String(entry.id);
      button.className = completed ? "completed" : "";
      button.setAttribute("aria-current", String(entry.id === state.studio.currentPuzzleId));
      button.setAttribute("aria-label", `Challenge ${entry.id}: ${entry.title}, ${entry.difficulty}${completed ? ", completed" : ""}`);

      const node = document.createElement("span");
      node.className = "puzzle-node";
      node.textContent = completed ? "✓" : String(entry.id);
      const name = document.createElement("span");
      name.className = "puzzle-name";
      name.textContent = entry.title;
      const status = document.createElement("span");
      status.className = "puzzle-state";
      status.textContent = completed ? "DONE" : entry.difficulty.toUpperCase();
      button.append(node, name, status);
      item.append(button);
      return item;
    }));

    puzzleNumber.textContent = `CHALLENGE ${puzzle.id} · ${puzzle.difficulty.toUpperCase()}`;
    puzzleTitle.textContent = puzzle.title;
    puzzleInstructions.textContent = puzzle.instructions;
    puzzleReward.textContent = `Reward: ${puzzle.points} points · Accuracy bonus: +${puzzle.accuracyBonus} at 90%`;
    puzzleMessage.textContent = state.studio.message ||
      (state.puzzleProgress.completedPuzzleIds.has(puzzle.id)
        ? `Completed · Best accuracy ${state.puzzleProgress.bestAccuracy[puzzle.id]}%.`
        : "Match at least 55% of the guide to complete this challenge.");

    patternSelect.value = state.studio.pattern;
    drawingColor.value = state.studio.color;
    brushSize.value = String(state.studio.brushSize);
    brushSizeValue.textContent = `${state.studio.brushSize} px`;
    patternSize.value = String(state.studio.patternSize);
    patternSizeValue.textContent = `${state.studio.patternSize} px`;
    drawingScale.value = String(state.studio.scale);
    drawingScaleValue.textContent = `${state.studio.scale}%`;
    drawingCopies.value = String(state.studio.copies);
    drawingCopiesValue.textContent = String(state.studio.copies);
    drawingSymmetry.checked = state.studio.symmetry;
    document.querySelectorAll("[data-drawing-tool]").forEach((button) => {
      const selected = button.dataset.drawingTool === state.studio.tool;
      button.classList.toggle("active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    drawingCanvas.style.cursor = state.studio.tool === "stamp" ? "copy" : "crosshair";
    updateDrawingHistoryButtons();
    drawStudioCanvas();
  }

  const environmentAudioThemes = {
    valley: {
      label: "Geode Valley",
      notes: [261.63, 329.63, 392, 329.63, 293.66, 349.23, 440, 349.23],
      interval: 1800,
      waveform: "sine",
      harmonyRatio: 1.5,
      ambienceFrequency: 130.81,
      ambienceWaveform: "sine",
      ambienceVolume: 0.045
    },
    crystalCave: {
      label: "Crystal Cave",
      notes: [220, 261.63, 329.63, 392, 329.63, 261.63],
      interval: 2100,
      waveform: "triangle",
      harmonyRatio: 2,
      ambienceFrequency: 82.41,
      ambienceWaveform: "sine",
      ambienceVolume: 0.06
    },
    undergroundMine: {
      label: "Underground Mine",
      notes: [146.83, 174.61, 220, 196, 164.81, 146.83],
      interval: 2300,
      waveform: "triangle",
      harmonyRatio: 1.25,
      ambienceFrequency: 55,
      ambienceWaveform: "triangle",
      ambienceVolume: 0.075
    },
    iceWorld: {
      label: "Ice Crystal World",
      notes: [392, 440, 523.25, 587.33, 523.25, 440],
      interval: 1750,
      waveform: "sine",
      harmonyRatio: 2,
      ambienceFrequency: 196,
      ambienceWaveform: "sine",
      ambienceVolume: 0.035
    },
    magicalForest: {
      label: "Magical Forest",
      notes: [293.66, 349.23, 392, 440, 392, 349.23],
      interval: 1650,
      waveform: "triangle",
      harmonyRatio: 1.5,
      ambienceFrequency: 110,
      ambienceWaveform: "sine",
      ambienceVolume: 0.045
    },
    diamondKingdom: {
      label: "Diamond Kingdom",
      notes: [261.63, 329.63, 392, 523.25, 440, 392],
      interval: 1950,
      waveform: "sine",
      harmonyRatio: 1.25,
      ambienceFrequency: 130.81,
      ambienceWaveform: "triangle",
      ambienceVolume: 0.05
    }
  };

  function renderAudioPreferences() {
    musicToggle.setAttribute("aria-pressed", String(audioSettings.musicEnabled));
    musicToggle.setAttribute("aria-label", `${audioSettings.musicEnabled ? "Pause" : "Resume"} background music`);
    musicToggleState.textContent = audioSettings.musicEnabled ? "ON" : "OFF";
    musicToggle.classList.toggle("audio-enabled", audioSettings.musicEnabled);
    effectsToggle.setAttribute("aria-pressed", String(audioSettings.effectsEnabled));
    effectsToggle.setAttribute("aria-label", `${audioSettings.effectsEnabled ? "Turn off" : "Turn on"} sound effects`);
    effectsToggleState.textContent = audioSettings.effectsEnabled ? "ON" : "OFF";
    effectsToggle.classList.toggle("audio-enabled", audioSettings.effectsEnabled);
    musicVolume.value = String(Math.round(audioSettings.musicVolume * 100));
    musicVolumeValue.textContent = `${musicVolume.value}%`;
    effectsVolume.value = String(Math.round(audioSettings.effectsVolume * 100));
    effectsVolumeValue.textContent = `${effectsVolume.value}%`;

    const audioSupported = typeof window.AudioContext === "function" ||
      typeof window.webkitAudioContext === "function";
    audioStatus.textContent = !audioSupported || audioUnavailable
      ? "Audio is unavailable in this browser."
      : musicIntervalId
        ? `${environmentAudioThemes[currentMusicEnvironmentId].label} music and ambience are playing.`
        : audioSettings.musicEnabled
          ? state.started
            ? "Music resumes after your next interaction."
            : "Music starts when the game begins."
          : "Music is paused.";
  }

  function applyAudioLevels() {
    if (!audioContext) return;
    const now = audioContext.currentTime;
    masterGain.gain.setTargetAtTime(1, now, 0.04);
    musicGain.gain.setTargetAtTime(
      audioSettings.musicEnabled && musicIntervalId ? audioSettings.musicVolume * 0.16 : 0,
      now,
      0.08
    );
    effectsGain.gain.setTargetAtTime(
      audioSettings.effectsEnabled ? audioSettings.effectsVolume * 0.72 : 0,
      now,
      0.04
    );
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

    const soundDurations = {
      click: 0.1,
      step: 0.1,
      crystal: 0.58,
      "power-up-collect": 0.5,
      "power-up-activate": 0.68,
      reward: 0.85,
      bonus: 0.62,
      challenge: 0.95,
      level: 1.25,
      "level-unlock": 0.86,
      victory: 1.6,
      warning: 0.42,
      "game-over": 0.88
    };
    const duration = soundDurations[sound];
    if (!duration) return;
    const now = audioContext.currentTime;
    const delay = Math.max(0, effectQueueUntil - now);
    if ((sound === "click" || sound === "step") && delay > 0.08) return;
    const startTone = (frequency, offset, noteDuration, waveform, volume, endFrequency) => {
      playTone(frequency, delay + offset, noteDuration, waveform, volume, endFrequency);
    };
    effectQueueUntil = now + delay + duration + 0.06;

    if (sound === "click") {
      startTone(680, 0, 0.075, "sine", 0.12);
    } else if (sound === "step") {
      startTone(105, 0, 0.07, "triangle", 0.09, 72);
    } else if (sound === "crystal") {
      const crystalId = crystalType && crystalType.id
        ? crystalType.id.replace(/^legacy-/, "")
        : "";
      const crystalCategory = ["ruby", "sapphire", "emerald", "amethyst"].includes(crystalId)
        ? crystalId
        : crystalId.includes("diamond")
          ? "diamond"
          : "";
      const crystalNotes = {
        ruby: [[523.25, 0, 0.2, "triangle", 0.17, 659.25], [783.99, 0.16, 0.3, "sine", 0.14, 987.77]],
        sapphire: [[659.25, 0, 0.25, "sine", 0.16, 987.77], [1318.51, 0.18, 0.3, "sine", 0.11, 1174.66]],
        emerald: [[392, 0, 0.28, "triangle", 0.16, 523.25], [659.25, 0.18, 0.3, "sine", 0.11, 587.33]],
        amethyst: [[440, 0, 0.25, "sine", 0.16, 523.25], [659.25, 0.16, 0.32, "triangle", 0.12, 880]],
        diamond: [[783.99, 0, 0.2, "sine", 0.17, 1046.5], [1174.66, 0.13, 0.24, "triangle", 0.13, 1567.98], [1567.98, 0.3, 0.25, "sine", 0.1]]
      };
      const notes = crystalNotes[crystalCategory] || [[520, 0, 0.28, "sine", 0.18, 780], [780, 0.14, 0.36, "triangle", 0.12, 1046]];
      notes.forEach(([frequency, offset, noteDuration, waveform, volume, endFrequency]) => {
        startTone(frequency, offset, noteDuration, waveform, volume, endFrequency);
      });
    } else if (sound === "power-up-collect") {
      startTone(587.33, 0, 0.18, "sine", 0.14, 783.99);
      startTone(987.77, 0.15, 0.3, "triangle", 0.13, 1318.51);
    } else if (sound === "power-up-activate") {
      const activationNotes = {
        "speed-boost": [[659.25, 0, 0.14, "triangle", 0.16, 987.77], [987.77, 0.15, 0.28, "sine", 0.13, 1318.51]],
        "crystal-magnet": [[523.25, 0, 0.26, "sine", 0.14, 392], [659.25, 0.18, 0.3, "triangle", 0.12, 987.77]],
        shield: [[392, 0, 0.34, "triangle", 0.16, 523.25], [783.99, 0.18, 0.34, "sine", 0.12, 659.25]],
        "time-bonus": [[587.33, 0, 0.13, "sine", 0.13], [783.99, 0.16, 0.13, "sine", 0.13], [1046.5, 0.32, 0.28, "triangle", 0.15]],
        "double-score": [[523.25, 0, 0.2, "triangle", 0.16, 783.99], [1046.5, 0.18, 0.3, "sine", 0.15, 1567.98]]
      };
      const notes = activationNotes[crystalType && crystalType.id] || activationNotes.shield;
      notes.forEach(([frequency, offset, noteDuration, waveform, volume, endFrequency]) => {
        startTone(frequency, offset, noteDuration, waveform, volume, endFrequency);
      });
    } else if (sound === "reward") {
      startTone(784, 0, 0.24, "triangle", 0.18);
      startTone(1046.5, 0.12, 0.42, "sine", 0.17);
      startTone(1318.5, 0.25, 0.48, "sine", 0.11);
    } else if (sound === "bonus") {
      startTone(659.25, 0, 0.2, "triangle", 0.15, 987.77);
      startTone(1174.66, 0.18, 0.36, "sine", 0.13, 1567.98);
    } else if (sound === "challenge") {
      startTone(523.25, 0, 0.42, "sine", 0.18);
      startTone(659.25, 0.12, 0.48, "sine", 0.16);
      startTone(783.99, 0.25, 0.65, "triangle", 0.16);
    } else if (sound === "level") {
      startTone(392, 0, 0.35, "triangle", 0.16);
      startTone(523.25, 0.14, 0.42, "sine", 0.17);
      startTone(659.25, 0.28, 0.5, "sine", 0.17);
      startTone(783.99, 0.42, 0.72, "triangle", 0.14);
    } else if (sound === "level-unlock") {
      startTone(523.25, 0, 0.18, "sine", 0.15, 783.99);
      startTone(783.99, 0.16, 0.23, "triangle", 0.14, 1046.5);
      startTone(1046.5, 0.34, 0.35, "sine", 0.12, 1567.98);
    } else if (sound === "victory") {
      startTone(392, 0, 0.34, "triangle", 0.15, 523.25);
      startTone(523.25, 0.16, 0.36, "sine", 0.15, 659.25);
      startTone(659.25, 0.34, 0.4, "sine", 0.15, 783.99);
      startTone(783.99, 0.52, 0.85, "triangle", 0.14, 1046.5);
    } else if (sound === "warning") {
      startTone(880, 0, 0.12, "sine", 0.14);
      startTone(880, 0.22, 0.12, "sine", 0.14);
    } else if (sound === "game-over") {
      startTone(440, 0, 0.35, "triangle", 0.17, 330);
      startTone(330, 0.2, 0.55, "sine", 0.15, 220);
    }
  }

  function setEnvironmentAmbience(theme) {
    if (!audioContext || !musicGain) return;
    const now = audioContext.currentTime;
    if (ambienceOscillator && ambienceEnvelope) {
      ambienceEnvelope.gain.cancelScheduledValues(now);
      ambienceEnvelope.gain.setTargetAtTime(0, now, 0.28);
      ambienceOscillator.stop(now + 1.5);
    }

    ambienceOscillator = audioContext.createOscillator();
    ambienceEnvelope = audioContext.createGain();
    ambienceOscillator.type = theme.ambienceWaveform;
    ambienceOscillator.frequency.setValueAtTime(theme.ambienceFrequency, now);
    ambienceEnvelope.gain.setValueAtTime(0.0001, now);
    ambienceEnvelope.gain.setTargetAtTime(theme.ambienceVolume, now, 0.8);
    ambienceOscillator.connect(ambienceEnvelope);
    ambienceEnvelope.connect(musicGain);
    ambienceOscillator.start(now);
  }

  function stopEnvironmentAmbience() {
    if (!audioContext || !ambienceOscillator || !ambienceEnvelope) return;
    const now = audioContext.currentTime;
    ambienceEnvelope.gain.cancelScheduledValues(now);
    ambienceEnvelope.gain.setTargetAtTime(0, now, 0.24);
    ambienceOscillator.stop(now + 1.2);
    ambienceOscillator = null;
    ambienceEnvelope = null;
  }

  function playAmbientNote(frequency, theme) {
    if (!audioContext || !musicGain) return;
    const startAt = audioContext.currentTime;
    const duration = Math.min(1.7, (theme.interval / 1000) * 0.86);
    [frequency, frequency * theme.harmonyRatio].forEach((note, index) => {
      const oscillator = audioContext.createOscillator();
      const envelope = audioContext.createGain();
      oscillator.type = index === 0 ? theme.waveform : "sine";
      oscillator.frequency.setValueAtTime(note, startAt);
      envelope.gain.setValueAtTime(0.0001, startAt);
      envelope.gain.exponentialRampToValueAtTime(index === 0 ? 0.24 : 0.065, startAt + 0.2);
      envelope.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
      oscillator.connect(envelope);
      envelope.connect(musicGain);
      oscillator.start(startAt);
      oscillator.stop(startAt + duration + 0.02);
    });
  }

  function playNextMusicNote() {
    const theme = environmentAudioThemes[currentMusicEnvironmentId] || environmentAudioThemes.valley;
    playAmbientNote(theme.notes[musicNoteIndex % theme.notes.length], theme);
    musicNoteIndex += 1;
  }

  function startMusic() {
    if (!audioSettings.musicEnabled || !ensureAudioContext()) return;
    const environmentId = getCurrentLevel().environmentId;
    const theme = environmentAudioThemes[environmentId] || environmentAudioThemes.valley;
    if (musicIntervalId && currentMusicEnvironmentId === environmentId) return;
    if (musicIntervalId) window.clearInterval(musicIntervalId);

    currentMusicEnvironmentId = environmentId;
    musicNoteIndex = 0;
    setEnvironmentAmbience(theme);
    musicGain.gain.setTargetAtTime(audioSettings.musicVolume * 0.16, audioContext.currentTime, 0.35);
    playNextMusicNote();
    musicIntervalId = window.setInterval(playNextMusicNote, theme.interval);
    renderAudioPreferences();
  }

  function stopMusic() {
    if (musicIntervalId) {
      window.clearInterval(musicIntervalId);
      musicIntervalId = 0;
    }
    currentMusicEnvironmentId = "";
    stopEnvironmentAmbience();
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

  function getLevelRunElapsedMs(run, now = Date.now()) {
    return run.elapsedMs + (
      run.startedAt
        ? Math.max(0, (run.pausedAt || now) - run.startedAt)
        : 0
    );
  }

  function syncLevelChallengeTimer() {
    const hasActiveChallenge = Array.from(state.levelProgress.runs.values()).some(
      (run) => run.advancedChallenge.status === "active" && !run.pausedAt
    );
    if (hasActiveChallenge && !levelChallengeTimerId) {
      levelChallengeTimerId = window.setInterval(updateLevelChallengeTimer, 1000);
    } else if (!hasActiveChallenge && levelChallengeTimerId) {
      window.clearInterval(levelChallengeTimerId);
      levelChallengeTimerId = 0;
    }
  }

  function updateLevelChallengeTimer() {
    let needsSave = false;
    let currentRunChanged = false;
    const now = Date.now();
    state.levelProgress.runs.forEach((run) => {
      const challenge = run.advancedChallenge;
      if (challenge.status !== "active") return;
      const timerNow = run.pausedAt || now;
      challenge.remainingSeconds = Math.max(0, Math.ceil((challenge.deadline - timerNow) / 1000));
      if (
        challenge.remainingSeconds > 0 &&
        challenge.remainingSeconds <= 30 &&
        !run.pausedAt &&
        !run.warningPlayed
      ) {
        run.warningPlayed = true;
        needsSave = true;
        if (run === state.levelRun) playSound("warning");
      }
      if (challenge.remainingSeconds === 0) {
        challenge.status = "expired";
        challenge.deadline = 0;
        run.pausedAt = 0;
        needsSave = true;
        if (run === state.levelRun) {
          currentRunChanged = true;
          playSound("warning");
          settlementStatus.textContent = "Bonus time expired — keep collecting to complete the level";
          worldStatus.textContent = "Bonus timer expired. The level remains playable; replay to retry the timed bonus.";
        }
      } else if (run === state.levelRun) {
        currentRunChanged = true;
      }
    });
    if (needsSave) saveProgress();
    if (currentRunChanged) renderLevelChallenge();
    syncLevelChallengeTimer();
  }

  function renderChallenge() {
    const challenge = challenges[state.challenge.currentIndex];
    if (!challenge) return;

    const collected = state.collectedCrystalIds.size;
    const progress = Math.min(collected, challenge.target);
    const timerNow = state.challenge.pausedAt || Date.now();
    const remaining = state.challenge.status === "active"
      ? Math.max(0, Math.ceil((state.challenge.deadline - timerNow) / 1000))
      : state.challenge.status === "ready"
        ? challenge.seconds
        : state.challenge.remainingSeconds;
    const isWarning = state.challenge.status === "active" && remaining <= 30;

    challengeTitle.textContent = `Challenge ${challenge.number} of ${challenges.length}`;
    challengeStatus.textContent = state.challenge.pausedAt
      ? "PAUSED"
      : ({
      ready: "READY",
      active: "IN PROGRESS",
      success: "COMPLETE",
      expired: "TIME UP",
      complete: "ALL COMPLETE"
      }[state.challenge.status]);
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

    if (state.challenge.pausedAt) {
      challengeMessage.textContent = "Challenge paused. Resume the level to continue the timer.";
    } else if (state.challenge.status === "active") {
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
    playSound("bonus");
    if (challenge.number === challenges.length) playSound("level");
    clearChallengeTimer();
    state.challenge.remainingSeconds = Math.max(
      0,
      Math.ceil((state.challenge.deadline - (state.challenge.pausedAt || Date.now())) / 1000)
    );
    state.challenge.deadline = 0;
    state.challenge.pausedAt = 0;
    state.challenge.completedChallengeIds.add(challenge.number);
    state.challenge.lastResultScore = awardGameplayPoints(challenge.bonus, true);
    state.challenge.status = challenge.number === challenges.length ? "complete" : "success";
    if (state.challenge.status === "complete") stopMusic();
    saveProgress();
    renderGameState();
    renderChallenge();
    settlementStatus.textContent = `Challenge ${challenge.number} complete! +${state.challenge.lastResultScore} bonus points`;
    worldStatus.textContent = `Challenge complete — +${state.challenge.lastResultScore} bonus points`;
  }

  function expireChallenge() {
    if (state.challenge.status !== "active") return;

    playSound("game-over");
    clearChallengeTimer();
    state.challenge.status = "expired";
    state.challenge.deadline = 0;
    state.challenge.pausedAt = 0;
    state.challenge.remainingSeconds = 0;
    state.challenge.lastResultScore = 0;
    if (!state.started) stopMusic();
    saveProgress();
    renderChallenge();
    settlementStatus.textContent = "Challenge time is up — your progress is saved";
    worldStatus.textContent = "Time is up. Retry the challenge or keep your discoveries";
  }

  function updateChallengeTimer() {
    if (state.challenge.status !== "active" || state.challenge.pausedAt) return;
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
    state.challenge.pausedAt = 0;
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
    state.challenge.currentIndex += 1;
    state.challenge.status = "ready";
    state.challenge.deadline = 0;
    state.challenge.pausedAt = 0;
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
    state.challenge.pausedAt = 0;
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
    if (
      state.levelRun.collectedCrystalIds.has(crystal.id) ||
      crystal.requiredLevel > state.currentLevel
    ) return;
    const position = getCrystalPosition(crystal);
    if (!isHiddenCrystalRevealed(crystal, position)) return;

    const bob = Math.sin(time / 700 + crystal.phase) * 2.2;
    const pulse = 0.7 + Math.sin(time / 500 + crystal.phase) * 0.3;
    const size = crystal.size;
    context.save();
    context.translate(position.x, position.y + bob);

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

    if (crystal.specialBonus > 0) {
      context.strokeStyle = `rgba(255, 230, 143, ${0.55 + pulse * 0.35})`;
      context.lineWidth = 2;
      context.beginPath();
      context.arc(0, -size * 0.55, size * 0.92, 0, Math.PI * 2);
      context.stroke();
      context.fillStyle = "#fff0a8";
      context.beginPath();
      context.arc(size * 0.6, -size * 1.2, 3.2, 0, Math.PI * 2);
      context.fill();
    }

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
    const profile = state.playerProfile;
    const avatar = profileAvatars.find((option) => option.id === profile.avatarId) || profileAvatars[0];
    const outfitAccent = profile.outfit === "royal"
      ? "#f4ce69"
      : profile.outfit === "frostbound"
        ? "#a9eaff"
        : "#c99f62";
    const bob = prefersReducedMotion
      ? 0
      : (state.player.isMoving ? Math.sin(time / 65) * 2 : Math.sin(time / 420) * 1.1);
    context.save();
    context.translate(state.player.x, state.player.y + bob);

    if (profile.effect === "aura") {
      context.strokeStyle = `${avatar.color}99`;
      context.lineWidth = 2;
      context.shadowColor = avatar.color;
      context.shadowBlur = 12;
      context.beginPath();
      context.arc(0, -3, 24, 0, Math.PI * 2);
      context.stroke();
      context.shadowBlur = 0;
    } else if (profile.effect === "sparkles") {
      const rotation = prefersReducedMotion ? 0 : time / 900;
      context.fillStyle = avatar.color;
      for (let index = 0; index < 4; index += 1) {
        const angle = rotation + (Math.PI * 2 * index) / 4;
        context.beginPath();
        context.arc(Math.cos(angle) * 20, -3 + Math.sin(angle) * 20, 1.7, 0, Math.PI * 2);
        context.fill();
      }
    }

    if (hasActivePowerUp("shield")) {
      const pulse = 0.72 + Math.sin(time / 150) * 0.12;
      context.strokeStyle = `rgba(142, 185, 255, ${pulse})`;
      context.lineWidth = 3;
      context.shadowColor = "#8eb9ff";
      context.shadowBlur = 15;
      context.beginPath();
      context.arc(0, -3, 31, 0, Math.PI * 2);
      context.stroke();
      context.shadowBlur = 0;
    }

    context.fillStyle = "rgba(27, 35, 44, 0.28)";
    context.beginPath();
    context.ellipse(0, 8, 15, 7, 0, 0, Math.PI * 2);
    context.fill();

    context.fillStyle = "#493b52";
    roundedRect(-8, 3, 5, 11, 2, "#493b52");
    roundedRect(3, 3, 5, 11, 2, "#493b52");
    if (profile.appearance === "sprite") {
      context.fillStyle = profile.characterColor;
      context.beginPath();
      context.moveTo(-7, -12);
      context.lineTo(-13, -17);
      context.lineTo(-6, -18);
      context.moveTo(7, -12);
      context.lineTo(13, -17);
      context.lineTo(6, -18);
      context.fill();
    }
    context.fillStyle = profile.characterColor;
    context.beginPath();
    context.ellipse(0, -1, profile.appearance === "guardian" ? 13 : 11, 13, 0, 0, Math.PI * 2);
    context.fill();

    if (profile.appearance === "guardian") {
      roundedRect(-15, -7, 6, 8, 2, outfitAccent);
      roundedRect(9, -7, 6, 8, 2, outfitAccent);
    }
    if (profile.accessory === "geode-backpack") {
      roundedRect(-14, -5, 6, 10, 2, "#8970b8");
      context.strokeStyle = "#d9c2ff";
      context.lineWidth = 1;
      context.beginPath();
      context.moveTo(-12, -3);
      context.lineTo(-12, 3);
      context.stroke();
    }
    if (profile.outfit === "trailblazer") {
      roundedRect(-7, 1, 14, 2.5, 1, outfitAccent);
    } else if (profile.outfit === "royal") {
      context.fillStyle = outfitAccent;
      context.beginPath();
      context.moveTo(-9, -7);
      context.lineTo(0, -3);
      context.lineTo(9, -7);
      context.lineTo(7, 1);
      context.lineTo(-7, 1);
      context.closePath();
      context.fill();
    } else {
      roundedRect(-8, -9, 16, 4, 2, outfitAccent);
      context.fillStyle = `${outfitAccent}99`;
      context.beginPath();
      context.moveTo(-9, 3);
      context.lineTo(0, 9);
      context.lineTo(9, 3);
      context.closePath();
      context.fill();
    }

    context.fillStyle = "#e8c69f";
    context.beginPath();
    context.arc(0, -13, profile.appearance === "sprite" ? 7 : 6, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = profile.appearance === "guardian" ? "#8795a7" : "#43374a";
    context.beginPath();
    context.arc(0, -15, profile.appearance === "sprite" ? 7.5 : 6.5, Math.PI, Math.PI * 2);
    context.fill();

    const facingX = state.player.facingX;
    const facingY = state.player.facingY;
    context.fillStyle = "#fff0bc";
    context.beginPath();
    context.arc(facingX * 5, -13 + facingY * 4, 1.4, 0, Math.PI * 2);
    context.fill();

    if (profile.appearance === "guardian") {
      context.strokeStyle = "#d4e0ea";
      context.lineWidth = 1.5;
      context.beginPath();
      context.moveTo(-5, -17);
      context.lineTo(5, -17);
      context.stroke();
    }
    if (profile.accessory === "crown") {
      context.fillStyle = "#f4ce69";
      context.beginPath();
      context.moveTo(-6, -21);
      context.lineTo(-6, -26);
      context.lineTo(-2, -23);
      context.lineTo(0, -27);
      context.lineTo(2, -23);
      context.lineTo(6, -26);
      context.lineTo(6, -21);
      context.closePath();
      context.fill();
    } else if (profile.accessory === "prismatic-crown") {
      const crownGradient = context.createLinearGradient(-7, -27, 7, -21);
      crownGradient.addColorStop(0, "#ff6d8d");
      crownGradient.addColorStop(0.35, "#f4ce69");
      crownGradient.addColorStop(0.68, "#75e0cc");
      crownGradient.addColorStop(1, "#b78cff");
      context.fillStyle = crownGradient;
      context.beginPath();
      context.moveTo(-7, -21);
      context.lineTo(-7, -27);
      context.lineTo(-3, -23);
      context.lineTo(0, -28);
      context.lineTo(3, -23);
      context.lineTo(7, -27);
      context.lineTo(7, -21);
      context.closePath();
      context.fill();
    } else if (profile.accessory === "goggles") {
      context.strokeStyle = "#d8c495";
      context.lineWidth = 1.5;
      context.beginPath();
      context.arc(-3, -13, 2.6, 0, Math.PI * 2);
      context.arc(3, -13, 2.6, 0, Math.PI * 2);
      context.moveTo(-5.5, -13);
      context.lineTo(-7, -14);
      context.moveTo(5.5, -13);
      context.lineTo(7, -14);
      context.stroke();
    } else if (profile.accessory === "leaf") {
      context.fillStyle = "#83b66b";
      context.beginPath();
      context.ellipse(7, -17, 3, 5, -0.6, 0, Math.PI * 2);
      context.fill();
      context.strokeStyle = "#d3e6a3";
      context.lineWidth = 0.8;
      context.beginPath();
      context.moveTo(6, -14);
      context.lineTo(8, -19);
      context.stroke();
    } else if (profile.accessory === "forest-moth") {
      context.fillStyle = "#c5f58f";
      context.shadowColor = "#c5f58f";
      context.shadowBlur = 7;
      context.beginPath();
      context.ellipse(11, -5, 3, 5, -0.55, 0, Math.PI * 2);
      context.ellipse(17, -5, 3, 5, 0.55, 0, Math.PI * 2);
      context.fill();
      context.shadowBlur = 0;
      context.fillStyle = "#f8efb2";
      context.beginPath();
      context.arc(14, -5, 1.8, 0, Math.PI * 2);
      context.fill();
    }

    context.fillStyle = "#fff0bc";
    context.font = "9px serif";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(avatar.glyph, 0, -2);
    context.restore();
  }

  function drawPowerUpPickup(pickup, time) {
    if (
      pickup.level !== state.currentLevel ||
      state.powerUps.collectedPickupIds.has(pickup.id)
    ) return;
    const definition = powerUpDefinitionsById.get(pickup.type);
    if (!definition) return;

    const position = getCrystalPosition(pickup);
    const pulse = 0.75 + Math.sin(time / 260 + pickup.level) * 0.2;
    context.save();
    context.translate(position.x, position.y);
    context.globalAlpha = pulse;
    context.shadowColor = definition.color;
    context.shadowBlur = 24;
    context.fillStyle = `${definition.color}55`;
    context.beginPath();
    context.arc(0, 0, pickup.size * 1.3, 0, Math.PI * 2);
    context.fill();
    context.globalAlpha = 1;
    context.shadowBlur = 0;
    context.strokeStyle = definition.color;
    context.lineWidth = 2;
    context.beginPath();
    context.arc(0, 0, pickup.size * 0.78, 0, Math.PI * 2);
    context.stroke();
    context.fillStyle = "#13231f";
    context.beginPath();
    context.arc(0, 0, pickup.size * 0.65, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = definition.color;
    context.font = "700 15px 'DM Sans', sans-serif";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(definition.icon, 0, 1);
    context.textAlign = "start";
    context.textBaseline = "alphabetic";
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

  function drawLevelObstacles(time) {
    const layout = levelObstacleLayouts[state.currentLevel - 1];
    layout.walls.forEach((wall) => {
      context.save();
      context.shadowColor = "rgba(23, 30, 43, 0.4)";
      context.shadowBlur = 9;
      context.shadowOffsetY = 4;
      roundedRect(wall.x, wall.y, wall.width, wall.height, 5, "#4d5364");
      context.shadowBlur = 0;
      context.shadowOffsetY = 0;
      roundedRect(wall.x + 3, wall.y + 2, Math.max(4, wall.width - 6), Math.max(3, wall.height * 0.34), 3, "#858596");
      context.fillStyle = "rgba(154, 222, 208, 0.72)";
      context.beginPath();
      context.arc(wall.x + wall.width / 2, wall.y + wall.height / 2, 2.2, 0, Math.PI * 2);
      context.fill();
      context.restore();
    });
    layout.rocks.forEach((rock) => drawRock(rock.x, rock.y, rock.radius / 22));
    layout.movers.forEach((mover) => {
      const position = movingObstaclePosition(mover, time);
      context.save();
      context.translate(position.x, position.y);
      context.rotate(Math.sin(time / 500 + mover.phase) * 0.16);
      context.shadowColor = "rgba(120, 236, 218, 0.75)";
      context.shadowBlur = 16;
      context.fillStyle = "#69d8c6";
      context.beginPath();
      context.moveTo(0, -mover.radius);
      context.lineTo(mover.radius * 0.72, -mover.radius * 0.12);
      context.lineTo(mover.radius * 0.48, mover.radius * 0.78);
      context.lineTo(0, mover.radius);
      context.lineTo(-mover.radius * 0.48, mover.radius * 0.78);
      context.lineTo(-mover.radius * 0.72, -mover.radius * 0.12);
      context.closePath();
      context.fill();
      context.shadowBlur = 0;
      context.fillStyle = "rgba(235, 255, 247, 0.82)";
      context.beginPath();
      context.moveTo(0, -mover.radius * 0.68);
      context.lineTo(mover.radius * 0.28, 0);
      context.lineTo(0, mover.radius * 0.55);
      context.closePath();
      context.fill();
      context.restore();
    });
  }

  function drawBackdropPeak(x, baseY, width, height, color, highlight) {
    context.fillStyle = color;
    context.beginPath();
    context.moveTo(x - width / 2, baseY);
    context.lineTo(x, baseY - height);
    context.lineTo(x + width / 2, baseY);
    context.closePath();
    context.fill();
    context.fillStyle = highlight;
    context.beginPath();
    context.moveTo(x, baseY - height);
    context.lineTo(x + width * 0.13, baseY - height * 0.62);
    context.lineTo(x + width * 0.32, baseY);
    context.lineTo(x + width * 0.08, baseY);
    context.closePath();
    context.fill();
  }

  function drawEnvironmentCrystalCluster(x, y, size, color, time) {
    const pulse = 0.7 + Math.sin(time / 650 + x) * 0.3;
    context.save();
    context.translate(x, y);
    context.globalAlpha = 0.35 + pulse * 0.25;
    context.shadowColor = color;
    context.shadowBlur = 20 * pulse;
    context.fillStyle = color;
    [-0.38, 0, 0.38].forEach((offset, index) => {
      const height = size * (index === 1 ? 1 : 0.64);
      context.beginPath();
      context.moveTo(offset * size - size * 0.13, 0);
      context.lineTo(offset * size - size * 0.08, -height * 0.68);
      context.lineTo(offset * size, -height);
      context.lineTo(offset * size + size * 0.14, 0);
      context.closePath();
      context.fill();
    });
    context.restore();
  }

  function drawEnvironmentBackground(level, time) {
    const theme = environmentThemes[level.environmentId];
    const gradient = context.createLinearGradient(0, 0, 0, world.height);
    gradient.addColorStop(0, theme.sky);
    gradient.addColorStop(1, theme.ground);
    context.fillStyle = gradient;
    context.fillRect(0, 0, world.width, world.height);

    const glow = context.createRadialGradient(500, 300, 30, 500, 330, 620);
    glow.addColorStop(0, `${theme.glow}35`);
    glow.addColorStop(1, `${theme.sky}00`);
    context.fillStyle = glow;
    context.fillRect(0, 0, world.width, world.height);

    context.save();
    context.globalAlpha = 0.24;
    for (let index = 0; index < 56; index += 1) {
      const x = (index * 173 + level.number * 47) % world.width;
      const y = (index * 97 + level.number * 29) % world.height;
      const radius = 1 + (index % 3) * 0.5;
      context.fillStyle = theme.accent;
      context.beginPath();
      context.arc(x, y + Math.sin(time / 900 + index) * 2, radius, 0, Math.PI * 2);
      context.fill();
    }
    context.restore();

    if (level.environmentId === "crystalCave") {
      context.fillStyle = "rgba(10, 9, 24, 0.66)";
      context.beginPath();
      context.moveTo(0, 0);
      context.lineTo(world.width, 0);
      context.lineTo(world.width, 105);
      context.lineTo(885, 68);
      context.lineTo(785, 128);
      context.lineTo(680, 74);
      context.lineTo(560, 121);
      context.lineTo(430, 65);
      context.lineTo(310, 127);
      context.lineTo(180, 70);
      context.lineTo(80, 120);
      context.lineTo(0, 86);
      context.closePath();
      context.fill();
      context.fillStyle = "rgba(10, 9, 24, 0.48)";
      context.beginPath();
      context.moveTo(0, 580);
      context.lineTo(145, 535);
      context.lineTo(260, 588);
      context.lineTo(410, 548);
      context.lineTo(555, 590);
      context.lineTo(735, 540);
      context.lineTo(870, 585);
      context.lineTo(1000, 545);
      context.lineTo(1000, 680);
      context.lineTo(0, 680);
      context.closePath();
      context.fill();
      drawEnvironmentCrystalCluster(112, 575, 58, "#a77aff", time);
      drawEnvironmentCrystalCluster(858, 565, 70, "#67dce2", time);
      drawEnvironmentCrystalCluster(747, 120, 45, "#cf8cff", time);
    } else if (level.environmentId === "undergroundMine") {
      context.fillStyle = "rgba(20, 17, 18, 0.35)";
      context.fillRect(0, 0, world.width, world.height);
      [80, 300, 700, 920].forEach((x) => {
        context.fillStyle = "#5f4636";
        context.fillRect(x, 100, 18, 475);
        context.fillStyle = "#a47a51";
        context.fillRect(x - 9, 120, 36, 16);
      });
      context.strokeStyle = "#c18a51";
      context.lineWidth = 6;
      context.beginPath();
      context.moveTo(0, 590);
      context.lineTo(world.width, 590);
      context.moveTo(0, 626);
      context.lineTo(world.width, 626);
      context.stroke();
      context.lineWidth = 4;
      for (let x = 25; x < world.width; x += 78) {
        context.beginPath();
        context.moveTo(x, 582);
        context.lineTo(x + 16, 634);
        context.stroke();
      }
      drawRock(158, 565, 1.15);
      drawRock(817, 550, 1.35);
      drawEnvironmentCrystalCluster(220, 180, 50, "#f1b34f", time);
      drawEnvironmentCrystalCluster(780, 235, 44, "#b98cff", time);
    } else if (level.environmentId === "iceWorld") {
      drawBackdropPeak(110, 475, 270, 310, "#427e9e", "#a9eaff");
      drawBackdropPeak(345, 460, 360, 370, "#316d91", "#d9f9ff");
      drawBackdropPeak(640, 485, 330, 340, "#417e9f", "#b9edff");
      drawBackdropPeak(900, 470, 300, 300, "#2c668b", "#d9f9ff");
      context.fillStyle = "rgba(203, 246, 255, 0.22)";
      context.beginPath();
      context.ellipse(500, 585, 540, 95, 0, 0, Math.PI * 2);
      context.fill();
      drawEnvironmentCrystalCluster(96, 555, 62, "#85e9ff", time);
      drawEnvironmentCrystalCluster(906, 552, 74, "#c8f7ff", time);
    } else if (level.environmentId === "magicalForest") {
      [55, 180, 820, 955].forEach((x, index) => {
        const height = 235 + (index % 2) * 80;
        context.fillStyle = "rgba(12, 48, 39, 0.8)";
        context.fillRect(x, 175, 23, height);
        context.fillStyle = index % 2 ? "#377759" : "#43825d";
        context.beginPath();
        context.arc(x + 11, 170, 72, 0, Math.PI * 2);
        context.arc(x - 27, 204, 49, 0, Math.PI * 2);
        context.arc(x + 48, 210, 54, 0, Math.PI * 2);
        context.fill();
      });
      [140, 865].forEach((x) => {
        context.fillStyle = "#e3c36f";
        context.beginPath();
        context.arc(x, 558, 8, 0, Math.PI * 2);
        context.fill();
        context.fillStyle = "rgba(201, 255, 170, 0.35)";
        context.beginPath();
        context.ellipse(x, 566, 27, 8, 0, 0, Math.PI * 2);
        context.fill();
      });
      drawEnvironmentCrystalCluster(110, 500, 54, "#78efb8", time);
      drawEnvironmentCrystalCluster(890, 475, 64, "#b1f49a", time);
    } else {
      drawBackdropPeak(115, 490, 250, 380, "#303c72", "#8ddfff");
      drawBackdropPeak(885, 490, 250, 380, "#303c72", "#8ddfff");
      context.fillStyle = "rgba(16, 23, 58, 0.72)";
      context.fillRect(365, 185, 270, 330);
      context.fillRect(400, 145, 62, 370);
      context.fillRect(538, 145, 62, 370);
      [431, 569].forEach((x) => {
        context.fillStyle = "#536ba0";
        context.beginPath();
        context.moveTo(x - 42, 150);
        context.lineTo(x, 65);
        context.lineTo(x + 42, 150);
        context.closePath();
        context.fill();
        drawEnvironmentCrystalCluster(x, 233, 78, theme.glow, time);
      });
      context.fillStyle = "rgba(222, 243, 255, 0.16)";
      context.fillRect(0, 555, world.width, 12);
      drawEnvironmentCrystalCluster(120, 545, 65, "#bceeff", time);
      drawEnvironmentCrystalCluster(880, 545, 65, "#ffeaa2", time);
    }

    const ground = context.createLinearGradient(0, 525, 0, world.height);
    ground.addColorStop(0, "rgba(9, 20, 34, 0)");
    ground.addColorStop(1, `${theme.ground}bb`);
    context.fillStyle = ground;
    context.fillRect(0, 500, world.width, 180);
  }

  function drawNewEnvironmentWorld(level, time) {
    const theme = environmentThemes[level.environmentId];
    drawEnvironmentBackground(level, time);
    drawLevelObstacles(time);
    crystalDefinitions.forEach((crystal) => drawCrystal(crystal, time));
    powerUpPickups.forEach((pickup) => drawPowerUpPickup(pickup, time));
    drawCollectionEffects(time);
    drawPlayer(time);

    context.fillStyle = `${theme.accent}cc`;
    context.font = "700 12px 'DM Sans', sans-serif";
    context.textAlign = "center";
    context.fillText(theme.label, 500, 638);
    context.textAlign = "start";

    const vignette = context.createRadialGradient(500, 335, 170, 500, 335, 630);
    vignette.addColorStop(0, "rgba(8, 12, 26, 0)");
    vignette.addColorStop(1, `${theme.sky}88`);
    context.fillStyle = vignette;
    context.fillRect(0, 0, world.width, world.height);
  }

  function drawWorld(time) {
    const ctx = context;
    ctx.clearRect(0, 0, world.width, world.height);
    const level = getCurrentLevel();
    if (level.environmentId !== "valley") {
      drawNewEnvironmentWorld(level, time);
      return;
    }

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
    drawLevelObstacles(time);
    crystalDefinitions.forEach((crystal) => drawCrystal(crystal, time));
    powerUpPickups.forEach((pickup) => drawPowerUpPickup(pickup, time));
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

  function collectNearbyCrystals() {
    if (
      !state.started ||
      state.levelRun.status !== "active" ||
      !hasActivePowerUp("crystal-magnet")
    ) return;

    for (const crystal of crystalDefinitions) {
      if (
        state.levelRun.collectedCrystalIds.has(crystal.id) ||
        crystal.requiredLevel > state.currentLevel
      ) continue;
      const position = getCrystalPosition(crystal);
      if (
        !isHiddenCrystalRevealed(crystal, position) ||
        Math.hypot(state.player.x - position.x, state.player.y - position.y) > 165
      ) continue;
      collectCrystal(crystal, true);
      if (!state.started) return;
    }
  }

  function recordObstaclePenalty() {
    const now = performance.now();
    if (now - state.lastObstaclePenaltyAt < 1500) return;
    state.lastObstaclePenaltyAt = now;
    const penalty = Math.min(5, state.score);
    state.score -= penalty;
    settlementStatus.textContent = penalty
      ? `Moving hazard hit — ${penalty} points lost. Shield Power prevents the penalty.`
      : "Moving hazard hit. Shield Power lets you pass safely.";
    worldStatus.textContent = penalty
      ? `Moving hazard hit — ${penalty} points lost. Activate Shield Power to pass safely.`
      : "Moving hazard blocked the way. Activate Shield Power to pass safely.";
    if (penalty) {
      scoreValue.textContent = String(state.score);
      challengeTotalScore.textContent = String(state.score);
      renderPlayerDashboard();
      saveProgress();
    }
  }

  function updatePlayer(deltaSeconds) {
    if (!state.started) {
      state.player.isMoving = false;
      renderPlayerStatus();
      return;
    }

    collectNearbyPowerUp();
    collectNearbyCrystals();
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
    const movementSpeed = hasActivePowerUp("speed-boost") ? playerSpeed * 1.6 : playerSpeed;

    const desiredX = Math.max(
      playerRadius,
      Math.min(world.width - playerRadius, state.player.x + directionX * movementSpeed * deltaSeconds)
    );
    const desiredY = Math.max(
      playerRadius,
      Math.min(world.height - playerRadius, state.player.y + directionY * movementSpeed * deltaSeconds)
    );
    const allObstacles = obstaclesForLevel(state.currentLevel);
    const fixedObstacles = allObstacles.filter((obstacle) => obstacle.kind !== "mover");
    const shieldActive = hasActivePowerUp("shield");
    const obstacles = shieldActive
      ? fixedObstacles
      : allObstacles;
    const canMoveHorizontally = canMoveTo(
      desiredX,
      state.player.y,
      state.player.x,
      state.player.y,
      obstacles
    );
    const nextX = canMoveHorizontally ? desiredX : state.player.x;
    const canMoveVertically = canMoveTo(
      nextX,
      desiredY,
      state.player.x,
      state.player.y,
      obstacles
    );
    const nextY = canMoveVertically ? desiredY : state.player.y;
    const moverContact = !shieldActive && (
      (!canMoveHorizontally &&
        canMoveTo(desiredX, state.player.y, state.player.x, state.player.y, fixedObstacles)) ||
      (!canMoveVertically &&
        canMoveTo(nextX, desiredY, state.player.x, state.player.y, fixedObstacles))
    );
    if (moverContact) {
      recordObstaclePenalty();
    } else if ((!canMoveHorizontally || !canMoveVertically) && performance.now() - state.lastObstacleNoticeAt > 1800) {
      state.lastObstacleNoticeAt = performance.now();
      worldStatus.textContent = "A crystal obstacle blocks the way — steer around it.";
    }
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
    collectNearbyPowerUp();
    collectNearbyCrystals();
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
    updateActivePowerUps();
    const deltaSeconds = state.lastUpdateTime
      ? Math.min((timestamp - state.lastUpdateTime) / 1000, 0.05)
      : 0;
    state.lastUpdateTime = timestamp;
    updatePlayer(deltaSeconds);
    if (state.started && timestamp - lastRunTimerUpdateAt >= 1000) {
      lastRunTimerUpdateAt = timestamp;
      levelRunTimer.textContent = formatTime(
        Math.floor(getLevelRunElapsedMs(state.levelRun) / 1000)
      );
    }
    if (timestamp - state.lastTime > 33) {
      state.lastTime = timestamp;
      drawWorld(timestamp);
    }
    state.animationFrame = window.requestAnimationFrame(animate);
  }

  function selectLevel(number) {
    if (!Number.isInteger(number) || number < 1 || number > state.levelProgress.unlockedLevel) return;
    if (state.started) pauseCurrentLevel();
    else state.started = false;
    state.keysDown.clear();
    state.currentLevel = number;
    state.levelRun = state.levelProgress.runs.get(number) || {
      runNumber: 0,
      collectedCrystalIds: new Set(),
      elapsedMs: 0,
      startedAt: 0,
      pausedAt: 0,
      bonusPoints: 0,
      crystalPoints: 0,
      achievementUnlockIds: new Set(),
      warningPlayed: false,
      status: "ready",
      startScore: state.score,
      finalScore: 0,
      advancedChallenge: defaultLevelChallengeState(number)
    };
    state.levelProgress.runs.set(number, state.levelRun);
    levelNotification.hidden = true;
    state.selectedCrystalId = null;
    state.selectedObjectName = "";
    saveProgress();
    renderGameState();
    worldStatus.textContent = levels[number - 1].environmentId === "valley"
      ? `Level ${number} · ${levels[number - 1].environment}: explore and collect nearby crystals`
      : `${levels[number - 1].environment}: hidden crystals shimmer as you approach; golden halos mark bonus finds.`;
    drawWorld(state.lastTime);
    syncLevelChallengeTimer();
  }

  function startLevelRun() {
    if (state.levelRun.status === "complete") return false;
    const now = Date.now();
    if (state.levelRun.status !== "active") {
      state.levelRun.runNumber += 1;
      state.gameStatistics.gamesPlayed += 1;
      state.levelRun.collectedCrystalIds = new Set();
      state.levelRun.elapsedMs = 0;
      state.levelRun.startedAt = now;
      state.levelRun.pausedAt = 0;
      state.levelRun.bonusPoints = 0;
      state.levelRun.crystalPoints = 0;
      state.levelRun.achievementUnlockIds = new Set();
      state.levelRun.warningPlayed = false;
      state.levelRun.startScore = state.score;
      state.levelRun.finalScore = 0;
      state.levelRun.status = "active";
      const challenge = getCurrentLevel().advancedChallenge;
      state.levelRun.advancedChallenge = {
        status: "active",
        deadline: now + challenge.seconds * 1000,
        remainingSeconds: challenge.seconds,
        bonusClaimed: false
      };
    } else {
      if (state.levelRun.pausedAt) {
        const pausedDuration = Math.max(0, now - state.levelRun.pausedAt);
        if (state.levelRun.advancedChallenge.status === "active") {
          state.levelRun.advancedChallenge.deadline += pausedDuration;
        }
        state.powerUps.activeUntil.forEach((deadline, id) => {
          state.powerUps.activeUntil.set(id, deadline + pausedDuration);
        });
        state.levelRun.pausedAt = 0;
      }
      if (!state.levelRun.startedAt) state.levelRun.startedAt = now;
      if (state.challenge.status === "active" && state.challenge.pausedAt) {
        state.challenge.deadline += Math.max(0, now - state.challenge.pausedAt);
        state.challenge.pausedAt = 0;
        if (!state.challenge.timerId) {
          state.challenge.timerId = window.setInterval(updateChallengeTimer, 1000);
        }
      }
    }
    state.started = true;
    updateLevelChallengeTimer();
    saveProgress();
    renderGameState();
    drawWorld(state.lastTime);
    syncLevelChallengeTimer();
    return true;
  }

  function pauseCurrentLevel() {
    if (!state.started || state.levelRun.status !== "active") return;
    const now = Date.now();
    state.levelRun.elapsedMs = getLevelRunElapsedMs(state.levelRun, now);
    state.levelRun.startedAt = 0;
    state.levelRun.pausedAt = now;
    if (state.challenge.status === "active") {
      state.challenge.pausedAt = now;
      clearChallengeTimer();
    }
    state.started = false;
    state.keysDown.clear();
    stopMusic();
    saveProgress();
    renderGameState();
    settlementStatus.textContent = "Level paused — your timer and progress are saved";
    worldStatus.textContent = "Resume the level whenever you are ready";
    syncLevelChallengeTimer();
  }

  function toggleLevelPause() {
    if (state.started) pauseCurrentLevel();
    else startLevel();
  }

  function startLevel() {
    const wasPaused = Boolean(state.levelRun.pausedAt);
    if (!startLevelRun()) return;
    const level = getCurrentLevel();
    settlementStatus.textContent = wasPaused
      ? `Level ${level.number} resumed — collect ${level.target} crystals`
      : `Level ${level.number} started — collect ${level.target} crystals`;
    const discoveryHint = level.environmentId === "valley"
      ? ""
      : " Hidden crystals appear as you explore; golden halos mark bonus finds.";
    worldStatus.textContent = state.levelRun.advancedChallenge.status === "expired"
      ? `${level.title}: bonus time has expired. Keep collecting nearby crystals to complete the level.`
      : `${level.title}: move close to ${level.target} crystals, avoid obstacles, and collect them before the bonus timer ends.${discoveryHint}`;
    handleAudioGesture();
  }

  function completeLevel() {
    const level = getCurrentLevel();
    if (state.levelRun.status !== "active" || state.levelRun.collectedCrystalIds.size < level.target) return;

    const levelChallenge = state.levelRun.advancedChallenge;
    let challengeBonusPoints = 0;
    if (levelChallenge.status === "active") {
      levelChallenge.remainingSeconds = Math.max(
        0,
        Math.ceil((levelChallenge.deadline - (state.levelRun.pausedAt || Date.now())) / 1000)
      );
      if (levelChallenge.remainingSeconds > 0 && !levelChallenge.bonusClaimed) {
        levelChallenge.status = "completed";
        levelChallenge.bonusClaimed = true;
        levelChallenge.deadline = 0;
        challengeBonusPoints = awardGameplayPoints(level.advancedChallenge.reward, true);
        playSound("bonus");
      } else {
        levelChallenge.status = "expired";
        levelChallenge.deadline = 0;
        levelChallenge.remainingSeconds = 0;
      }
    }

    state.levelRun.elapsedMs = getLevelRunElapsedMs(state.levelRun);
    state.levelRun.startedAt = 0;
    state.levelRun.pausedAt = 0;
    state.levelProgress.completedLevelIds.add(level.number);
    const unlockedNext = level.number < levels.length &&
      state.levelProgress.unlockedLevel === level.number;
    if (unlockedNext) state.levelProgress.unlockedLevel = level.number + 1;
    unlockEligibleAchievements();

    const finalScore = Math.max(0, state.score - state.levelRun.startScore);
    state.levelRun.status = "complete";
    state.levelRun.finalScore = finalScore;
    state.levelProgress.highScores[level.number] = Math.max(
      state.levelProgress.highScores[level.number] || 0,
      finalScore
    );
    state.started = false;
    state.keysDown.clear();

    playSound("victory");
    if (unlockedNext) playSound("level-unlock");
    levelNotification.hidden = false;
    const bonusMessage = challengeBonusPoints
      ? ` Timed challenge cleared: +${challengeBonusPoints} bonus points.`
      : "";
    levelNotification.textContent = unlockedNext
      ? `Level ${level.number + 1} unlocked! ${levels[level.number].title} is ready.${bonusMessage}`
      : `Level ${level.number} complete! Your progress has been saved.${bonusMessage}`;
    settlementStatus.textContent = `${level.title} complete! Final score: ${finalScore}`;
    worldStatus.textContent = `Victory! ${level.target} crystals collected`;
    saveProgress();
    renderGameState();
    syncLevelChallengeTimer();
    if (state.challenge.status !== "active") stopMusic();
  }

  function restartLevel() {
    state.levelRun.status = "ready";
    state.levelRun.collectedCrystalIds = new Set();
    state.levelRun.elapsedMs = 0;
    state.levelRun.startedAt = 0;
    state.levelRun.pausedAt = 0;
    state.levelRun.bonusPoints = 0;
    state.levelRun.crystalPoints = 0;
    state.levelRun.achievementUnlockIds = new Set();
    state.levelRun.warningPlayed = false;
    state.levelRun.finalScore = 0;
    state.levelRun.advancedChallenge = defaultLevelChallengeState(state.currentLevel);
    state.started = false;
    state.keysDown.clear();
    levelNotification.hidden = true;
    saveProgress();
    startLevel();
  }

  function restartGame() {
    const challengeWasRunning = state.challenge.status === "active";
    if (state.started) pauseCurrentLevel();
    clearChallengeTimer();
    state.started = false;
    stopMusic();
    if (challengeWasRunning || state.challenge.status === "expired") {
      state.challenge.status = "ready";
      state.challenge.deadline = 0;
      state.challenge.pausedAt = 0;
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
    let closestCrystal = null;
    let closestDistance = Infinity;
    crystalDefinitions.forEach((crystal) => {
      if (
        state.levelRun.collectedCrystalIds.has(crystal.id) ||
        crystal.requiredLevel > state.currentLevel
      ) return;
      const position = getCrystalPosition(crystal);
      if (!isHiddenCrystalRevealed(crystal, position)) return;
      const distance = Math.hypot(position.x - x, position.y - y);
      if (distance <= crystal.size * 1.5 + 8 && distance < closestDistance) {
        closestCrystal = crystal;
        closestDistance = distance;
      }
    });
    return closestCrystal;
  }

  function powerUpAtEvent(event) {
    const bounds = canvas.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * world.width;
    const y = ((event.clientY - bounds.top) / bounds.height) * world.height;
    let closestPickup = null;
    let closestDistance = Infinity;
    powerUpPickups.forEach((pickup) => {
      if (
        pickup.level !== state.currentLevel ||
        state.powerUps.collectedPickupIds.has(pickup.id)
      ) return;
      const position = getCrystalPosition(pickup);
      const distance = Math.hypot(position.x - x, position.y - y);
      if (distance <= pickup.size + 10 && distance < closestDistance) {
        closestPickup = pickup;
        closestDistance = distance;
      }
    });
    return closestPickup;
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

  function collectPowerUpPickup(pickup) {
    if (
      !state.started ||
      pickup.level !== state.currentLevel ||
      state.powerUps.collectedPickupIds.has(pickup.id)
    ) return false;

    const definition = powerUpDefinitionsById.get(pickup.type);
    if (!definition) throw new Error(`Missing power-up metadata: ${pickup.type}`);
    const position = getCrystalPosition(pickup);
    if (Math.hypot(state.player.x - position.x, state.player.y - position.y) >
      playerRadius + pickup.size + 12) {
      worldStatus.textContent = `${definition.name} is too far away. Move closer to collect it.`;
      return false;
    }

    state.powerUps.collectedPickupIds.add(pickup.id);
    state.powerUps.inventory[pickup.type] += 1;
    state.collectionEffects.push({
      x: position.x,
      y: position.y,
      color: definition.color,
      startedAt: performance.now()
    });
    const reward = awardGameplayPoints(20, true);
    playSound("power-up-collect", definition);
    const message = `${definition.name} collected! +${reward} points. Activate it from your Power-ups inventory.`;
    settlementStatus.textContent = message;
    worldStatus.textContent = message;
    powerUpMessage.textContent = `${definition.name} unlocked and added to your inventory.`;
    showRewardToast("Power-up collected!", `${definition.name} · +${reward} points`, "power-up");
    saveProgress();
    renderGameState();
    drawWorld(state.lastTime);
    return true;
  }

  function collectNearbyPowerUp() {
    if (!state.started) return;
    const pickup = powerUpPickups.find((item) => {
      if (
        item.level !== state.currentLevel ||
        state.powerUps.collectedPickupIds.has(item.id)
      ) return false;
      const position = getCrystalPosition(item);
      return Math.hypot(state.player.x - position.x, state.player.y - position.y) <=
        playerRadius + item.size + 12;
    });
    if (pickup) collectPowerUpPickup(pickup);
  }

  function collectCrystal(crystal, useMagnetRange = false) {
    if (!state.started || state.levelRun.status !== "active") return false;
    const type = crystalTypesById.get(crystal.typeId);
    if (!type) throw new Error(`Missing crystal metadata: ${crystal.typeId}`);

    state.selectedCrystalId = crystal.id;
    state.selectedObjectName = crystal.name;
    if (state.levelRun.collectedCrystalIds.has(crystal.id)) {
      renderPlayerStatus();
      return false;
    }

    const position = getCrystalPosition(crystal);
    const pickupDistance = Math.hypot(
      state.player.x - position.x,
      state.player.y - position.y
    );
    const allowedDistance = useMagnetRange
      ? 165
      : playerRadius + crystal.size + 12;
    if (pickupDistance > allowedDistance) {
      if (!useMagnetRange) {
        worldStatus.textContent = `${crystal.name} is too far away. Move closer, then click it to collect.`;
      }
      return false;
    }

    const isNewDiscovery = !state.collectedCrystalIds.has(crystal.id);
    state.levelRun.collectedCrystalIds.add(crystal.id);
    let awardedPoints = 0;
    if (isNewDiscovery) {
      state.collectedCrystalIds.add(crystal.id);
      state.gameStatistics.totalCrystalFinds += 1;
      const crystalCategory = crystalScoreCategory(crystal.typeId);
      if (crystalCategory) state.gameStatistics.crystalTypeCounts[crystalCategory] += 1;
      state.gameStatistics.crystalCollectionRecords.push({
        id: crystal.id,
        date: localDateKey()
      });
      if (state.gameStatistics.crystalCollectionRecords.length > 20) {
        state.gameStatistics.crystalCollectionRecords.shift();
      }
      const scoreMultiplier = hasActivePowerUp("double-score") ? 2 : 1;
      awardedPoints = awardGameplayPoints(crystal.reward);
      state.levelRun.crystalPoints += type.points * scoreMultiplier;
      state.levelRun.bonusPoints += (type.bonus + crystal.specialBonus) * scoreMultiplier;
      advanceDailyMission("crystals", 1);
      unlockEligibleAchievements();
    }
    playSound("crystal", type);
    if (type.points >= 20) playSound("bonus");
    state.collectionEffects.push({
      x: position.x,
      y: position.y,
      color: crystal.color,
      startedAt: performance.now()
    });
    saveProgress();
    renderGameState();
    const bonusMessage = [
      crystal.bonus ? `${type.rarity} bonus: +${crystal.bonus}` : "",
      crystal.specialBonus ? `special geode bonus: +${crystal.specialBonus}` : ""
    ].filter(Boolean).join("; ");
    const message = isNewDiscovery
      ? `${crystal.name} collected! +${awardedPoints} points${bonusMessage ? ` (${bonusMessage})` : ""}`
      : `${crystal.name} collected again for this level. No duplicate points or inventory awarded.`;
    settlementStatus.textContent = message;
    worldStatus.textContent = message;
    checkChallengeProgress();
    completeLevel();
    drawWorld(state.lastTime);
    return true;
  }

  function handleCanvasClick(event) {
    if (!state.started || state.levelRun.status !== "active") {
      worldStatus.textContent = "Select an unlocked level and start it before collecting crystals";
      return;
    }

    const pickup = powerUpAtEvent(event);
    if (pickup) {
      collectPowerUpPickup(pickup);
      return;
    }

    const crystal = crystalAtEvent(event);
    if (!crystal) {
      worldStatus.textContent = "Click a glowing crystal to collect it";
      return;
    }
    collectCrystal(crystal);
  }

  function storeStudioDraft() {
    if (state.studio.mode === "puzzle") {
      state.studio.drafts.set(state.studio.currentPuzzleId, {
        groups: state.studio.groups,
        redoGroups: state.studio.redoGroups
      });
    } else {
      state.studio.freeGroups = state.studio.groups;
      state.studio.freeRedoGroups = state.studio.redoGroups;
    }
  }

  function restoreStudioDraft(mode, puzzleId) {
    const draft = mode === "puzzle"
      ? state.studio.drafts.get(puzzleId)
      : { groups: state.studio.freeGroups, redoGroups: state.studio.freeRedoGroups };
    state.studio.groups = draft ? draft.groups : [];
    state.studio.redoGroups = draft ? draft.redoGroups : [];
  }

  function changeStudioMode(mode) {
    if (state.studio.mode === mode) return;
    storeStudioDraft();
    state.studio.mode = mode;
    restoreStudioDraft(mode, state.studio.currentPuzzleId);
    state.studio.message = "";
    renderStudio();
  }

  function choosePuzzle(puzzleId) {
    if (!getPuzzle(puzzleId) || puzzleId === state.studio.currentPuzzleId) return;
    if (state.studio.mode === "puzzle") storeStudioDraft();
    state.studio.currentPuzzleId = puzzleId;
    restoreStudioDraft(state.studio.mode, puzzleId);
    const setup = getPuzzle(puzzleId).drawingSetup;
    state.studio.pattern = setup.pattern;
    state.studio.patternSize = setup.patternSize;
    state.studio.copies = setup.copies;
    state.studio.symmetry = setup.symmetry;
    state.studio.tool = "stamp";
    state.studio.message = "";
    renderStudio();
  }

  function transformReplicaPoints(points, copyNumber) {
    const scale = state.studio.scale / 100;
    if (state.studio.symmetry && copyNumber === 1) {
      return points.map((point) => ({
        x: 0.5 + (0.5 - point.x) * scale,
        y: 0.5 + (point.y - 0.5) * scale
      }));
    }

    const anchor = points[0];
    return points.map((point) => ({
      x: anchor.x + (point.x - anchor.x) * scale + 0.3 * copyNumber,
      y: anchor.y + (point.y - anchor.y) * scale
    }));
  }

  function addDrawingGroup(strokes, isPattern = false) {
    if (strokes.length === 0) return;
    const group = { strokes: [] };
    const hasReplicas = strokes.some((stroke) => stroke.tool !== "eraser");
    const copies = hasReplicas
      ? Math.max(state.studio.copies, state.studio.symmetry ? 1 : 0)
      : 0;
    group.strokes.push(...strokes.map((stroke) => ({ ...stroke, replica: false })));

    for (let copyNumber = 1; copyNumber <= copies; copyNumber += 1) {
      strokes.forEach((stroke) => {
        if (stroke.tool === "eraser") return;
        group.strokes.push({
          ...stroke,
          points: transformReplicaPoints(stroke.points, copyNumber),
          size: stroke.size * state.studio.scale / 100,
          replica: true
        });
      });
    }

    state.studio.groups.push(group);
    state.studio.redoGroups = [];
    updateDrawingHistoryButtons();
    drawStudioCanvas();
    if (hasReplicas) recordDrawingCreated(isPattern);
  }

  function stampPattern(position) {
    const size = state.studio.patternSize;
    const strokes = drawingPatterns[state.studio.pattern].map((path) => ({
      points: path.map(([x, y]) => ({
        x: position.x + (x - 0.5) * size / drawingCanvas.width,
        y: position.y + (y - 0.5) * size / drawingCanvas.height
      })),
      color: state.studio.color,
      size: state.studio.brushSize,
      tool: "pencil"
    }));
    addDrawingGroup(strokes, true);
    state.studio.message = "Pattern stamped. Add more strokes or submit your puzzle.";
    puzzleMessage.textContent = state.studio.message;
  }

  function pointerPosition(event) {
    const bounds = drawingCanvas.getBoundingClientRect();
    return {
      x: Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width)),
      y: Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height))
    };
  }

  function startStudioPointer(event) {
    if (event.button !== undefined && event.button !== 0) return;
    event.preventDefault();
    const position = pointerPosition(event);
    if (state.studio.tool === "stamp") {
      stampPattern(position);
      return;
    }

    state.studio.isDrawing = true;
    state.studio.pointerId = event.pointerId;
    state.studio.activePoints = [position];
    drawingCanvas.setPointerCapture(event.pointerId);
    drawStudioCanvas();
  }

  function moveStudioPointer(event) {
    if (!state.studio.isDrawing || event.pointerId !== state.studio.pointerId) return;
    const position = pointerPosition(event);
    const previous = state.studio.activePoints[state.studio.activePoints.length - 1];
    if (Math.hypot(position.x - previous.x, position.y - previous.y) > 0.001) {
      state.studio.activePoints.push(position);
      drawStudioCanvas();
    }
  }

  function finishStudioPointer(event) {
    if (!state.studio.isDrawing || event.pointerId !== state.studio.pointerId) return;
    const points = state.studio.activePoints;
    const tool = state.studio.tool;
    state.studio.isDrawing = false;
    state.studio.pointerId = null;
    state.studio.activePoints = [];
    addDrawingGroup([{
      points,
      color: state.studio.color,
      size: state.studio.brushSize,
      tool
    }]);
  }

  function clearStudioDrawing(message) {
    state.studio.groups = [];
    state.studio.redoGroups = [];
    state.studio.isDrawing = false;
    state.studio.activePoints = [];
    if (state.studio.mode === "puzzle") {
      state.studio.drafts.delete(state.studio.currentPuzzleId);
    } else {
      state.studio.freeGroups = [];
      state.studio.freeRedoGroups = [];
    }
    updateDrawingHistoryButtons();
    drawStudioCanvas();
    if (message) {
      state.studio.message = message;
      puzzleMessage.textContent = message;
    }
  }

  function targetSamples(paths) {
    const samples = [];
    paths.forEach((path) => {
      for (let index = 1; index < path.length; index += 1) {
        const start = path[index - 1];
        const end = path[index];
        const distance = Math.hypot(
          (end.x - start.x) * drawingCanvas.width,
          (end.y - start.y) * drawingCanvas.height
        );
        const steps = Math.max(1, Math.ceil(distance / 6));
        for (let step = 0; step <= steps; step += 1) {
          const ratio = step / steps;
          samples.push({
            x: Math.round((start.x + (end.x - start.x) * ratio) * drawingCanvas.width),
            y: Math.round((start.y + (end.y - start.y) * ratio) * drawingCanvas.height)
          });
        }
      }
    });
    return samples;
  }

  function calculatePuzzleAccuracy(puzzleId) {
    const samples = targetSamples(getPuzzleTargetPaths(puzzleId));
    if (samples.length === 0) return 0;
    const pixels = drawingContext.getImageData(0, 0, drawingCanvas.width, drawingCanvas.height).data;
    let covered = 0;
    const tolerance = 11;
    samples.forEach((sample) => {
      let found = false;
      for (let y = Math.max(0, sample.y - tolerance); y <= Math.min(drawingCanvas.height - 1, sample.y + tolerance) && !found; y += 2) {
        for (let x = Math.max(0, sample.x - tolerance); x <= Math.min(drawingCanvas.width - 1, sample.x + tolerance); x += 2) {
          if (pixels[(y * drawingCanvas.width + x) * 4 + 3] > 28) {
            found = true;
            break;
          }
        }
      }
      if (found) covered += 1;
    });
    return Math.round((covered / samples.length) * 100);
  }

  function submitPuzzle() {
    if (state.studio.mode !== "puzzle") return;
    drawStudioCanvas();
    const puzzle = getPuzzle(state.studio.currentPuzzleId);
    const accuracy = calculatePuzzleAccuracy(puzzle.id);
    if (accuracy < 55) {
      state.studio.message = `Accuracy ${accuracy}%. Trace more of the guide to reach 55%.`;
      renderStudio();
      return;
    }

    const completed = state.puzzleProgress.completedPuzzleIds.has(puzzle.id);
    const previousBest = state.puzzleProgress.bestAccuracy[puzzle.id];
    state.puzzleProgress.bestAccuracy[puzzle.id] = Math.max(previousBest, accuracy);
    if (!completed) {
      const bonus = accuracy >= 90 ? puzzle.accuracyBonus : 0;
      const reward = puzzle.points + bonus;
      const awardedPoints = awardGameplayPoints(reward);
      state.puzzleProgress.completedPuzzleIds.add(puzzle.id);
      state.studio.message = `Puzzle complete! ${accuracy}% accuracy — +${awardedPoints} points${bonus ? ` including the +${bonus} accuracy bonus` : ""}.`;
      settlementStatus.textContent = `${puzzle.title} complete — +${awardedPoints} points`;
      playSound("reward");
    } else {
      state.studio.message = `Puzzle already completed. Best accuracy: ${state.puzzleProgress.bestAccuracy[puzzle.id]}%; no duplicate reward.`;
    }
    recordPuzzleCompletion(puzzle.id);
    saveProgress();
    renderGameState();
  }

  function selectDrawingTool(tool) {
    state.studio.tool = tool;
    renderStudio();
    drawingHint.textContent = tool === "stamp"
      ? "Tap or click the board to place the selected pattern."
      : `${tool === "eraser" ? "Erase" : "Draw"} with a mouse, pen, or touch.`;
  }

  claimDailyRewardButton.addEventListener("click", claimDailyReward);
  playerNameInput.addEventListener("input", () => {
    state.playerProfile.username = playerNameInput.value.slice(0, 24);
    profileSaveStatus.textContent = "Saving profile…";
    saveProgress();
    renderPlayerDashboard();
  });
  playerNameInput.addEventListener("change", () => {
    state.playerProfile.username = state.playerProfile.username.trim().slice(0, 24) || "Explorer";
    playerNameInput.value = state.playerProfile.username;
    saveProgress();
    renderPlayerDashboard();
  });
  function saveCustomizationChanges(saveStatus = "Profile saved automatically") {
    state.playerProfile.appearance = characterAppearance.value;
    state.playerProfile.outfit = characterOutfit.value;
    state.playerProfile.characterColor = characterColor.value;
    state.playerProfile.accessory = characterAccessory.value;
    state.playerProfile.effect = characterEffect.value;
    saveProgress();
    renderPlayerDashboard(saveStatus);
  }
  [characterAppearance, characterOutfit, characterColor, characterAccessory, characterEffect]
    .forEach((control) => control.addEventListener("input", () => saveCustomizationChanges()));
  editProfileButton.addEventListener("click", () => {
    profileCustomization.open = true;
    playerNameInput.focus();
  });
  saveProfileButton.addEventListener("click", () => {
    state.playerProfile.username = playerNameInput.value.trim().slice(0, 24) || "Explorer";
    saveCustomizationChanges("Profile changes saved");
  });
  backToGameButton.addEventListener("click", () => {
    profileCustomization.open = false;
    canvas.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "center"
    });
    canvas.focus({ preventScroll: true });
  });
  avatarPicker.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest("button[data-avatar]");
    if (!button || !profileAvatars.some((avatar) => avatar.id === button.dataset.avatar)) return;
    state.playerProfile.avatarId = button.dataset.avatar;
    saveProgress();
    renderPlayerDashboard();
  });
  profileResetButton.addEventListener("click", () => {
    const confirmed = window.confirm(
      "Reset the player name and avatar only? Scores, levels, crystals, missions, achievements, statistics, and character customization will be kept."
    );
    if (!confirmed) return;
    const defaults = defaultPlayerProfile();
    state.playerProfile.username = defaults.username;
    state.playerProfile.avatarId = defaults.avatarId;
    saveProgress();
    renderPlayerDashboard();
  });
  shopOpenButton.addEventListener("click", () => {
    leaderboardPanel.hidden = true;
    leaderboardOpenButton.setAttribute("aria-expanded", "false");
    gameShopPanel.hidden = false;
    shopOpenButton.setAttribute("aria-expanded", "true");
    renderShop();
    gameShopPanel.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start"
    });
  });
  shopBackButton.addEventListener("click", () => {
    gameShopPanel.hidden = true;
    shopOpenButton.setAttribute("aria-expanded", "false");
    canvas.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "center"
    });
    canvas.focus({ preventScroll: true });
  });
  leaderboardOpenButton.addEventListener("click", () => {
    gameShopPanel.hidden = true;
    shopOpenButton.setAttribute("aria-expanded", "false");
    leaderboardPanel.hidden = false;
    leaderboardOpenButton.setAttribute("aria-expanded", "true");
    renderLeaderboard();
    leaderboardPanel.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start"
    });
  });
  leaderboardBackButton.addEventListener("click", () => {
    leaderboardPanel.hidden = true;
    leaderboardOpenButton.setAttribute("aria-expanded", "false");
    canvas.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "center"
    });
    canvas.focus({ preventScroll: true });
  });
  leaderboardCategoryList.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest("button[data-leaderboard-category]");
    if (!button || !leaderboardCategories.some((category) => category.id === button.dataset.leaderboardCategory)) return;
    state.leaderboardCategory = button.dataset.leaderboardCategory;
    renderLeaderboard();
  });
  shopCategoryList.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest("button[data-shop-category]");
    if (!button || !shopCategories.some((category) => category.id === button.dataset.shopCategory)) return;
    state.shopCategory = button.dataset.shopCategory;
    renderShop();
  });
  shopItemList.addEventListener("change", (event) => {
    if (!(event.target instanceof Element)) return;
    const select = event.target.closest("select[data-shop-quantity]");
    if (!select) return;
    const quantity = Number(select.value);
    if (![1, 2, 5].includes(quantity)) return;
    state.shopQuantities[select.dataset.shopQuantity] = quantity;
    renderShop();
  });
  shopItemList.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest("button[data-buy-item]");
    if (button && !button.disabled) purchaseShopItem(button.dataset.buyItem);
  });

  puzzleModeButton.addEventListener("click", () => changeStudioMode("puzzle"));
  drawingModeButton.addEventListener("click", () => changeStudioMode("drawing"));
  puzzleList.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest("button[data-puzzle]");
    if (button) choosePuzzle(Number(button.dataset.puzzle));
  });
  submitPuzzleButton.addEventListener("click", submitPuzzle);
  resetPuzzleButton.addEventListener("click", () => {
    state.studio.drafts.delete(state.studio.currentPuzzleId);
    clearStudioDrawing("Puzzle drawing reset. Start again whenever you are ready.");
  });
  document.querySelectorAll("[data-drawing-tool]").forEach((button) => {
    button.addEventListener("click", () => selectDrawingTool(button.dataset.drawingTool));
  });
  patternSelect.addEventListener("change", () => {
    state.studio.pattern = patternSelect.value;
    drawingHint.textContent = `Selected ${patternSelect.options[patternSelect.selectedIndex].text}. Use Pattern stamp and tap the board to place it.`;
  });
  drawingColor.addEventListener("input", () => {
    state.studio.color = drawingColor.value;
  });
  brushSize.addEventListener("input", () => {
    state.studio.brushSize = Number(brushSize.value);
    brushSizeValue.textContent = `${state.studio.brushSize} px`;
  });
  patternSize.addEventListener("input", () => {
    state.studio.patternSize = Number(patternSize.value);
    patternSizeValue.textContent = `${state.studio.patternSize} px`;
  });
  drawingScale.addEventListener("input", () => {
    state.studio.scale = Number(drawingScale.value);
    drawingScaleValue.textContent = `${state.studio.scale}%`;
  });
  drawingCopies.addEventListener("input", () => {
    state.studio.copies = Number(drawingCopies.value);
    drawingCopiesValue.textContent = String(state.studio.copies);
  });
  drawingSymmetry.addEventListener("change", () => {
    state.studio.symmetry = drawingSymmetry.checked;
  });
  undoDrawingButton.addEventListener("click", () => {
    if (state.studio.groups.length === 0) return;
    state.studio.redoGroups.push(state.studio.groups.pop());
    renderStudio();
  });
  redoDrawingButton.addEventListener("click", () => {
    if (state.studio.redoGroups.length === 0) return;
    state.studio.groups.push(state.studio.redoGroups.pop());
    renderStudio();
  });
  clearDrawingButton.addEventListener("click", () => {
    clearStudioDrawing(state.studio.mode === "puzzle" ? "Drawing cleared. The puzzle guide is ready." : "Drawing cleared.");
  });
  drawingCanvas.addEventListener("pointerdown", startStudioPointer);
  drawingCanvas.addEventListener("pointermove", moveStudioPointer);
  drawingCanvas.addEventListener("pointerup", finishStudioPointer);
  drawingCanvas.addEventListener("pointercancel", finishStudioPointer);
  drawingCanvas.addEventListener("lostpointercapture", finishStudioPointer);

  startButton.addEventListener("click", startLevel);
  pauseButton.addEventListener("click", toggleLevelPause);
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
  powerUpInventory.addEventListener("click", (event) => {
    const button = event.target instanceof Element
      ? event.target.closest("[data-power-up]")
      : null;
    if (button && powerUpInventory.contains(button)) {
      activatePowerUp(button.dataset.powerUp);
    }
  });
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
  musicVolume.addEventListener("input", () => {
    audioSettings.musicVolume = Number(musicVolume.value) / 100;
    applyAudioLevels();
    renderAudioPreferences();
    saveAudioPreferences();
  });
  effectsVolume.addEventListener("input", () => {
    audioSettings.effectsVolume = Number(effectsVolume.value) / 100;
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
  window.addEventListener("pagehide", () => {
    flushPlayingTime(true);
    stopPlayerMovement();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      flushPlayingTime(true);
    } else if (!activePlayStartedAt) {
      activePlayStartedAt = Date.now();
      renderPlayerDashboard();
    }
  });
  window.setInterval(() => flushPlayingTime(false), 30000);
  canvas.addEventListener("click", handleCanvasClick);
  canvas.addEventListener("pointermove", (event) => {
    canvas.style.cursor = updateCrystalSelection(event) || powerUpAtEvent(event)
      ? "pointer"
      : "crosshair";
  });
  window.addEventListener("resize", scheduleCanvasResize, { passive: true });
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", scheduleCanvasResize, { passive: true });
  }

  if ("ResizeObserver" in window) {
    state.resizeObserver = new ResizeObserver(resizeCanvas);
    state.resizeObserver.observe(canvas);
  }
  renderAvatarPicker();
  renderAudioPreferences();
  renderGameState();
  if (unlockEligibleAchievements(false)) saveProgress();
  showRestoredProgress();
  scheduleDailyMissionRollover();
  resizeCanvas();
  if (state.challenge.status === "active") {
    updateChallengeTimer();
    if (state.challenge.status === "active") {
      state.challenge.timerId = window.setInterval(updateChallengeTimer, 1000);
    }
  }
  updateLevelChallengeTimer();
  state.animationFrame = window.requestAnimationFrame(animate);
})();
