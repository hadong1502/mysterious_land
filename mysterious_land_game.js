const MAX_HEALTH = 4;
const REVIVE_HEALTH = 3;
const MAX_MOVES = 12;
const MAX_MONSTERS = 12;
const WIZARD_COUNT = 1;
const MAP_COLS = 36;
const MAP_ROWS = 18;
const TILE_SIZE = 32;
const WIZARD_CARD_FLIP_MS = 900;
const START_AREA_TILES = Array.from({ length: 4 }, (_, dy) =>
  Array.from({ length: 4 }, (_, dx) => ({ x: 1 + dx, y: 7 + dy }))
).flat();
const START_PLAYER_TILES = [
  { x: 2, y: 7 },
  { x: 2, y: 8 },
  { x: 2, y: 9 },
  { x: 2, y: 10 }
];
const START_ENTRY_TILE = { x: 5, y: 8 };
const DEST_TILE = { x: 33, y: 8 };
const WHEEL_SPIN_MS = 1200;
const DIRECTIONS = [
  { id: "up", label: "Up", dx: 0, dy: -1 },
  { id: "down", label: "Down", dx: 0, dy: 1 },
  { id: "left", label: "Left", dx: -1, dy: 0 },
  { id: "right", label: "Right", dx: 1, dy: 0 }
];

const basePlayers = [
  { id: "p1", name: "Knight", role: "knight", health: MAX_HEALTH, alive: true, reached: false, avatar: "grad1" },
  { id: "p2", name: "Mage", role: "mage", health: MAX_HEALTH, alive: true, reached: false, avatar: "grad2" },
  { id: "p3", name: "Archer", role: "archer", health: MAX_HEALTH, alive: true, reached: false, avatar: "grad3" },
  { id: "p4", name: "Goblin", role: "goblin", health: MAX_HEALTH, alive: true, reached: false, avatar: "grad4" }
];

const baseQuestions = [
  { id: "q1", prompt: "What is 7 × 8?", note: "Sample question" },
  { id: "q2", prompt: "Name the process by which plants make food.", note: "Science" }
];

const els = {
  startScreen: document.getElementById("startScreen"),
  startGameBtn: document.getElementById("startGameBtn"),
  beginBtn: document.getElementById("beginBtn"),
  playSplashMusicBtn: document.getElementById("playSplashMusicBtn"),
  musicVolumeSlider: document.getElementById("musicVolumeSlider"),
  musicVolumeValue: document.getElementById("musicVolumeValue"),
  effectsVolumeSlider: document.getElementById("effectsVolumeSlider"),
  effectsVolumeValue: document.getElementById("effectsVolumeValue"),
  spinWheelBtn: document.getElementById("spinWheelBtn"),
  runWheelBtn: document.getElementById("runWheelBtn"),
  resetBtn: document.getElementById("resetBtn"),
  resetPanelBtn: document.getElementById("resetPanelBtn"),
  gamePanel: document.getElementById("gamePanel"),
  track: document.getElementById("track"),
  partyStrip: document.getElementById("partyStrip"),
  latestLogBar: document.getElementById("latestLogBar"),
  players: document.getElementById("players"),
  leaderboard: document.getElementById("leaderboard"),
  log: document.getElementById("log"),
  currentTurnText: document.getElementById("currentTurnText"),
  monsterCountText: document.getElementById("monsterCountText"),
  wizardCountText: document.getElementById("wizardCountText"),
  movesBadge: document.getElementById("movesBadge"),
  destinationBadge: document.getElementById("destinationBadge"),
  winnerBanner: document.getElementById("winnerBanner"),
  winnerNames: document.getElementById("winnerNames"),
  winnerPlural: document.getElementById("winnerPlural"),
  spinner: document.getElementById("spinner"),
  wheelStatus: document.getElementById("wheelStatus"),
  wheelResultText: document.getElementById("wheelResultText"),
  questionSelect: document.getElementById("questionSelect"),
  questionList: document.getElementById("questionList"),
  preloadQuestionsBtn: document.getElementById("preloadQuestionsBtn"),
  toggleQuestionFormBtn: document.getElementById("toggleQuestionFormBtn"),
  questionFormWrap: document.getElementById("questionFormWrap"),
  questionPrompt: document.getElementById("questionPrompt"),
  questionNote: document.getElementById("questionNote"),
  questionAnswer: document.getElementById("questionAnswer"),
  saveQuestionBtn: document.getElementById("saveQuestionBtn"),
  questionModal: document.getElementById("questionModal"),
  modalAlert: document.getElementById("modalAlert"),
  questionModalTitle: document.getElementById("questionModalTitle"),
  questionBox: document.getElementById("questionBox"),
  noQuestionBox: document.getElementById("noQuestionBox"),
  modalQuestionTag: document.getElementById("modalQuestionTag"),
  modalQuestionPrompt: document.getElementById("modalQuestionPrompt"),
  modalQuestionNote: document.getElementById("modalQuestionNote"),
  revealAnswerBtn: document.getElementById("revealAnswerBtn"),
  modalQuestionAnswer: document.getElementById("modalQuestionAnswer"),
  rightBtn: document.getElementById("rightBtn"),
  wrongBtn: document.getElementById("wrongBtn"),
  giftModal: document.getElementById("giftModal"),
  giftAlert: document.getElementById("giftAlert"),
  giftStage: document.getElementById("giftStage"),
  giftClickText: document.getElementById("giftClickText"),
  giftMessage: document.getElementById("giftMessage"),
  giftContinueBtn: document.getElementById("giftContinueBtn"),
  wizardModal: document.getElementById("wizardModal"),
  wizardModalTitle: document.getElementById("wizardModalTitle"),
  wizardAlert: document.getElementById("wizardAlert"),
  wizardOfferActions: document.getElementById("wizardOfferActions"),
  wizardCardWrap: document.getElementById("wizardCardWrap"),
  wizardCard: document.getElementById("wizardCard"),
  wizardCardText: document.getElementById("wizardCardText"),
  wizardAcceptBtn: document.getElementById("wizardAcceptBtn"),
  wizardRejectBtn: document.getElementById("wizardRejectBtn"),
  wizardContinueBtn: document.getElementById("wizardContinueBtn")
};

const preloadedQuestionsData = document.getElementById("preloadedQuestionsData")?.textContent || "";

const heartEffectSrc = "pics/pixel-heart.gif";
const potionEffectSrc = "pics/health_potion.gif";
const manaPotionEffectSrc = "pics/mana_potion.gif";
const splashThemeSrc = "sounds/medieval.mp3";
const gameThemeQueue = [
  "sounds/main_theme.mp3",
  "sounds/forest_0.mp3",
  "sounds/forest_1.mp3"
];
const hurtSoundQueue = [
  "sounds/hurt_1.mp3",
  "sounds/hurt_2.mp3",
  "sounds/hurt_3.mp3"
];
const walkSoundQueue = [
  "sounds/walk_1.mp3",
  "sounds/walk_2.mp3",
  "sounds/walk_3.mp3"
];
const clickSoundSrc = "sounds/click.mp3";
const potionConsumeSoundSrc = "sounds/potion_consume.mp3";
const eatingSoundSrc = "sounds/eating.mp3";
const giftHappySoundSrc = "sounds/gift_happy.mp3";
const giftSadSoundSrc = "sounds/gift_sad.mp3";
const cheersSoundSrc = "sounds/cheers.mp3";
const wizardSoundMap = {
  appear: "sounds/wizard_appear.mp3",
  laugh: "sounds/wizard_laugh.mp3"
};
const monsterSoundMap = {
  slime: {
    appear: "sounds/blob_appear.mp3",
    die: "sounds/blob_die.mp3"
  },
  bat: {
    appear: "sounds/bat_appear.mp3",
    die: "sounds/bat_die.mp3"
  },
  ogre: {
    appear: "sounds/orge_appear.mp3",
    die: "sounds/orge_die.mp3"
  },
  ghost: {
    appear: "sounds/wailer_appear.mp3",
    die: "sounds/wailer_die.mp3"
  },
  spider: {
    appear: "sounds/spider_appear.mp3",
    die: "sounds/spider_die.mp3"
  }
};

function keyOf(x, y) {
  return `${x},${y}`;
}

function parseKey(key) {
  const [x, y] = key.split(",").map(Number);
  return { x, y };
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle(arr) {
  const next = [...arr];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = randomInt(0, i);
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

function inBounds(x, y) {
  return x >= 0 && x < MAP_COLS && y >= 0 && y < MAP_ROWS;
}

function clonePlayers() {
  return basePlayers.map((player, index) => ({
    ...player,
    health: MAX_HEALTH,
    movesRemaining: MAX_MOVES,
    manaRefreshFrom: null,
    manaRefreshStartedAt: null,
    manaRefreshEndsAt: null,
    shield: false,
    slayNextMonster: false,
    reviveCharge: false,
    lockedRounds: 0,
    alive: true,
    reached: false,
    positionKey: keyOf(START_PLAYER_TILES[index].x, START_PLAYER_TILES[index].y)
  }));
}

function cloneQuestions() {
  return baseQuestions.map(question => ({
    ...question,
    answer: question.answer || (question.id === "q1" ? "56" : question.id === "q2" ? "Photosynthesis" : "")
  }));
}

function parsePreloadedQuestions(text) {
  return text
    .split(/\n-\s*\n/g)
    .map(block => block.trim())
    .filter(Boolean)
    .map((block, index) => {
      const lines = block.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
      const qLine = lines.find(line => line.startsWith("Q:"));
      const aLine = lines.find(line => line.startsWith("A:"));
      if (!qLine || !aLine) return null;
      return {
        id: `pre-q-${index}-${Math.random().toString(36).slice(2, 8)}`,
        prompt: qLine.replace(/^Q:\s*/, "").trim(),
        note: "Preloaded",
        answer: aLine.replace(/^A:\s*/, "").trim()
      };
    })
    .filter(Boolean);
}

function createTile(board, x, y, kind = "road") {
  const key = keyOf(x, y);
  if (!board.tiles.has(key)) {
    board.tiles.set(key, {
      key, x, y, kind, terrain: kind === "road" ? "road" : "grass",
      monster: null, monsterDefeatedUntil: 0,
      potion: false, manaPotion: false, gift: false, wizard: false,
      mushroom: false, mushroomGrowingUntil: 0,
      scorchedUntil: 0
    });
  }
  board.walkable.add(key);
  return board.tiles.get(key);
}

function appendPath(points, additions) {
  additions.forEach(point => {
    if (!points.length || points[points.length - 1].x !== point.x || points[points.length - 1].y !== point.y) {
      points.push(point);
    }
  });
}

function traceSegment(from, to, horizontalFirst) {
  const result = [];
  let x = from.x;
  let y = from.y;
  const moveAxis = axis => {
    if (axis === "x") {
      while (x !== to.x) {
        x += Math.sign(to.x - x);
        result.push({ x, y });
      }
      return;
    }
    while (y !== to.y) {
      y += Math.sign(to.y - y);
      result.push({ x, y });
    }
  };
  if (horizontalFirst) {
    moveAxis("x");
    moveAxis("y");
  } else {
    moveAxis("y");
    moveAxis("x");
  }
  return result;
}

function buildMainPath() {
  const checkpoints = [
    { ...START_ENTRY_TILE },
    { x: 7, y: randomInt(4, 13) },
    { x: 16, y: randomInt(2, 15) },
    { x: 26, y: randomInt(4, 13) },
    { ...DEST_TILE }
  ];
  const path = [{ ...START_ENTRY_TILE }];
  for (let i = 1; i < checkpoints.length; i += 1) {
    appendPath(path, traceSegment(checkpoints[i - 1], checkpoints[i], i % 2 === 1));
  }
  return path;
}

function findPathPointByX(path, targetX) {
  return path.reduce((best, point) => {
    if (!best) return point;
    return Math.abs(point.x - targetX) < Math.abs(best.x - targetX) ? point : best;
  }, null);
}

function buildAlternateRoute(splitPoint, mergePoint, preferredY) {
  const clampedY = Math.max(2, Math.min(MAP_ROWS - 3, preferredY));
  const route = [{ ...splitPoint }];
  appendPath(route, traceSegment(splitPoint, { x: splitPoint.x + 2, y: clampedY }, false));
  appendPath(route, traceSegment(route[route.length - 1], { x: mergePoint.x - 2, y: clampedY }, true));
  appendPath(route, traceSegment(route[route.length - 1], mergePoint, false));
  return route;
}

function tryBuildBranch(board, anchor, mainSet) {
  const neighbors = DIRECTIONS
    .map(dir => ({ ...dir, key: keyOf(anchor.x + dir.dx, anchor.y + dir.dy) }))
    .filter(item => mainSet.has(item.key));
  const horizontal = neighbors.some(item => item.dx !== 0);
  const candidates = horizontal
    ? shuffle([{ dx: 0, dy: -1 }, { dx: 0, dy: 1 }])
    : shuffle([{ dx: -1, dy: 0 }, { dx: 1, dy: 0 }]);

  for (const dir of candidates) {
    const branch = [];
    let x = anchor.x;
    let y = anchor.y;
    const length = randomInt(2, 4);
    let blocked = false;

    for (let step = 0; step < length; step += 1) {
      x += dir.dx;
      y += dir.dy;
      const key = keyOf(x, y);
      if (!inBounds(x, y) || board.walkable.has(key) || mainSet.has(key)) {
        blocked = true;
        break;
      }
      branch.push({ x, y });
    }

    if (blocked || !branch.length) continue;
    branch.forEach(point => createTile(board, point.x, point.y));
    return true;
  }

  return false;
}

function computeDistances(board) {
  const distances = new Map([[board.destinationKey, 0]]);
  const queue = [board.destinationKey];
  while (queue.length) {
    const current = queue.shift();
    const base = distances.get(current);
    const { x, y } = parseKey(current);
    DIRECTIONS.forEach(dir => {
      const nextKey = keyOf(x + dir.dx, y + dir.dy);
      if (!board.walkable.has(nextKey) || distances.has(nextKey)) return;
      distances.set(nextKey, base + 1);
      queue.push(nextKey);
    });
  }
  return distances;
}

function terrainForVoid(x, y) {
  const edgeBias = x < 3 || y < 2 || x > MAP_COLS - 4 || y > MAP_ROWS - 3;
  if (x >= 24 && x <= 26) return "water";
  if (edgeBias && y < 5) return "mountain";
  if ((x + y) % 5 === 0 || x < 5 || y > 12) return "forest";
  return "grass";
}

function monsterCapForQuestionCount(questionCount, wizardCount = WIZARD_COUNT) {
  return Math.max(0, Math.min(MAX_MONSTERS, questionCount - wizardCount - 1));
}

function placeForestStructure(board, points, rootRole, memberRole) {
  if (!canPlaceForestStructure(board, points)) return false;
  points.forEach(point => {
    board.terrain.set(keyOf(point.x, point.y), "forest");
  });
  board.forestStructures.set(keyOf(points[0].x, points[0].y), rootRole);
  board.forestStructures.set(keyOf(points[1].x, points[1].y), memberRole);
  return true;
}

function placeStartArenaForestStructures(board) {
  const preferred = [
    { points: [{ x: 1, y: 6 }, { x: 2, y: 6 }], rootRole: "h-root", memberRole: "h-member" },
    { points: [{ x: 0, y: 8 }, { x: 0, y: 9 }], rootRole: "v-root", memberRole: "v-member" },
    { points: [{ x: 1, y: 11 }, { x: 2, y: 11 }], rootRole: "h-root", memberRole: "h-member" }
  ];
  let placed = 0;
  preferred.forEach(entry => {
    if (placeForestStructure(board, entry.points, entry.rootRole, entry.memberRole)) placed += 1;
  });
  return placed;
}

function canPlaceForestStructure(board, points) {
  return points.every(({ x, y }) => {
    if (!inBounds(x, y)) return false;
    const key = keyOf(x, y);
    if (board.walkable.has(key)) return false;
    if (board.forestStructures.has(key)) return false;
    const terrain = board.terrain.get(key);
    return terrain === "grass" || terrain === "forest";
  });
}

function touchesRoad(board, points) {
  return points.some(({ x, y }) => DIRECTIONS.some(direction => board.walkable.has(keyOf(x + direction.dx, y + direction.dy))));
}

function canPlaceDecorationStructure(board, points, allowedTerrains, { nearRoad = false, solidGroundBelow = false, avoidNearbySigns = false } = {}) {
  const pointKeys = new Set(points.map(({ x, y }) => keyOf(x, y)));
  const blocksWell = (key) => {
    const role = board.decorations.get(key);
    return role && role.startsWith("well");
  };
  const blocksSign = (key) => {
    const role = board.decorations.get(key);
    return role && role.startsWith("sign");
  };
  const valid = points.every(({ x, y }) => {
    if (!inBounds(x, y)) return false;
    const key = keyOf(x, y);
    if (board.walkable.has(key)) return false;
    if (board.startKeys.includes(key) || key === board.destinationKey) return false;
    if (board.forestStructures.has(key)) return false;
    if (board.decorations.has(key)) return false;
    if (!allowedTerrains.includes(board.terrain.get(key))) return false;
    return true;
  });
  if (!valid) return false;
  if (solidGroundBelow) {
    const supported = points.every(({ x, y }) => {
      const belowY = y + 1;
      if (belowY >= MAP_ROWS) return true;
      return !board.walkable.has(keyOf(x, belowY));
    });
    if (!supported) return false;
  }
  if (nearRoad && !touchesRoad(board, points)) return false;
  for (const { x, y } of points) {
    for (let ay = y - 1; ay <= y + 1; ay += 1) {
      for (let ax = x - 1; ax <= x + 1; ax += 1) {
        if (!inBounds(ax, ay)) continue;
        const adjacentKey = keyOf(ax, ay);
        if (pointKeys.has(adjacentKey)) continue;
        if (blocksWell(adjacentKey)) return false;
        if (avoidNearbySigns && blocksSign(adjacentKey)) return false;
      }
    }
  }
  return true;
}

function placeDecorationStructure(board, points, roles) {
  if (!canPlaceDecorationStructure(board, points, roles.allowedTerrains, roles.options)) return false;
  points.forEach((point, index) => {
    board.decorations.set(keyOf(point.x, point.y), roles.parts[index]);
  });
  return true;
}

function normalizeSingleForestTiles(board) {
  for (let y = 0; y < MAP_ROWS; y += 1) {
    for (let x = 0; x < MAP_COLS; x += 1) {
      const key = keyOf(x, y);
      if (board.terrain.get(key) !== "forest" || board.forestStructures.has(key)) continue;
      const leftKey = keyOf(x - 1, y);
      const upKey = keyOf(x, y - 1);
      const leftIsSingleForest = x > 0
        && board.terrain.get(leftKey) === "forest"
        && !board.forestStructures.has(leftKey);
      const upIsSingleForest = y > 0
        && board.terrain.get(upKey) === "forest"
        && !board.forestStructures.has(upKey);
      if (leftIsSingleForest || upIsSingleForest) {
        board.terrain.set(key, "grass");
      }
    }
  }
}

function populateForestStructures(board) {
  const horizontalCandidates = [];
  const verticalCandidates = [];

  for (let y = 1; y < MAP_ROWS - 1; y += 1) {
    for (let x = 1; x < MAP_COLS - 2; x += 1) {
      horizontalCandidates.push({ x, y });
    }
  }
  for (let y = 1; y < MAP_ROWS - 2; y += 1) {
    for (let x = 1; x < MAP_COLS - 1; x += 1) {
      verticalCandidates.push({ x, y });
    }
  }

  const forcedCount = placeStartArenaForestStructures(board);

  shuffle(horizontalCandidates).some(({ x, y }) => {
    const points = [{ x, y }, { x: x + 1, y }];
    if (!placeForestStructure(board, points, "h-root", "h-member")) return false;
    return board.forestStructures.size >= (forcedCount * 2 + 8);
  });

  shuffle(verticalCandidates).some(({ x, y }) => {
    const points = [{ x, y }, { x, y: y + 1 }];
    if (!placeForestStructure(board, points, "v-root", "v-member")) return false;
    return board.forestStructures.size >= (forcedCount * 2 + 14);
  });

  normalizeSingleForestTiles(board);
}

function populateDecorations(board) {
  const singleRockCandidates = [];
  const clusterCandidates = [];
  const logCandidates = [];
  const houseCandidates = [];
  const cabinCandidates = [];
  const signCandidates = [];
  const twinSignCandidates = [];
  const wellCandidates = [];

  for (let y = 1; y < MAP_ROWS - 1; y += 1) {
    for (let x = 1; x < MAP_COLS - 1; x += 1) {
      const key = keyOf(x, y);
      if (board.walkable.has(key) || board.forestStructures.has(key)) continue;
      const terrain = board.terrain.get(key);
      if (terrain === "grass" || terrain === "mountain") singleRockCandidates.push({ x, y });
      if (terrain === "grass") {
        signCandidates.push({ x, y });
        if (x < MAP_COLS - 2) twinSignCandidates.push({ x, y, orientation: "h" });
        if (x < MAP_COLS - 2) logCandidates.push({ x, y });
        if (x < MAP_COLS - 2) houseCandidates.push({ x, y });
        if (x < MAP_COLS - 2) cabinCandidates.push({ x, y });
        if (y < MAP_ROWS - 2) wellCandidates.push({ x, y });
      }
      if (terrain === "grass" || terrain === "mountain") {
        if (x < MAP_COLS - 2) clusterCandidates.push({ x, y, orientation: "h" });
        if (y < MAP_ROWS - 2) clusterCandidates.push({ x, y, orientation: "v" });
      }
    }
  }

  let placedSingleRocks = 0;
  shuffle(singleRockCandidates).some(({ x, y }) => {
    if (!placeDecorationStructure(board, [{ x, y }], {
      allowedTerrains: ["grass", "mountain"],
      parts: ["rock-single"],
      options: {}
    })) return false;
    placedSingleRocks += 1;
    return placedSingleRocks >= 8;
  });

  let placedClusters = 0;
  shuffle(clusterCandidates).some(({ x, y, orientation }) => {
    const points = orientation === "h" ? [{ x, y }, { x: x + 1, y }] : [{ x, y }, { x, y: y + 1 }];
    const parts = orientation === "h" ? ["rock-h-root", "rock-h-member"] : ["rock-v-root", "rock-v-member"];
    if (!placeDecorationStructure(board, points, {
      allowedTerrains: ["grass", "mountain"],
      parts,
      options: {}
    })) return false;
    placedClusters += 1;
    return placedClusters >= 5;
  });

  let placedLogs = 0;
  shuffle(logCandidates).some(({ x, y }) => {
    if (!placeDecorationStructure(board, [{ x, y }, { x: x + 1, y }], {
      allowedTerrains: ["grass"],
      parts: ["log-root", "log-member"],
      options: {}
    })) return false;
    placedLogs += 1;
    return placedLogs >= 4;
  });

  let placedHouses = 0;
  shuffle(houseCandidates).some(({ x, y }) => {
    const variant = 1 + Math.floor(Math.random() * 3);
    if (!placeDecorationStructure(board, [{ x, y }, { x: x + 1, y }], {
      allowedTerrains: ["grass"],
      parts: [`house-${variant}-root`, `house-${variant}-member`],
      options: { nearRoad: true, solidGroundBelow: true }
    })) return false;
    placedHouses += 1;
    return placedHouses >= 3;
  });

  let placedCabins = 0;
  shuffle(cabinCandidates).some(({ x, y }) => {
    const variant = 1 + Math.floor(Math.random() * 3);
    if (!placeDecorationStructure(board, [{ x, y }, { x: x + 1, y }], {
      allowedTerrains: ["grass"],
      parts: [`cabin-${variant}-root`, `cabin-${variant}-member`],
      options: { nearRoad: true, solidGroundBelow: true }
    })) return false;
    placedCabins += 1;
    return placedCabins >= 3;
  });

  let placedSigns = 0;
  shuffle(signCandidates).some(({ x, y }) => {
    if (!placeDecorationStructure(board, [{ x, y }], {
      allowedTerrains: ["grass"],
      parts: [Math.random() < 0.5 ? "sign-left" : "sign-right"],
      options: { nearRoad: true, avoidNearbySigns: true }
    })) return false;
    placedSigns += 1;
    return placedSigns >= 2;
  });

  let placedTwinSigns = 0;
  shuffle(twinSignCandidates).some(({ x, y }) => {
    if (!placeDecorationStructure(board, [{ x, y }, { x: x + 1, y }], {
      allowedTerrains: ["grass"],
      parts: ["sign-pair-root", "sign-pair-member"],
      options: { nearRoad: true, avoidNearbySigns: true }
    })) return false;
    placedTwinSigns += 1;
    return placedTwinSigns >= 1;
  });

  let placedWells = 0;
  shuffle(wellCandidates).some(({ x, y }) => {
    if (!placeDecorationStructure(board, [
      { x, y },
      { x: x + 1, y },
      { x, y: y + 1 },
      { x: x + 1, y: y + 1 }
    ], {
      allowedTerrains: ["grass"],
      parts: ["well-root", "well-tr", "well-bl", "well-br"],
      options: { nearRoad: true }
    })) return false;
    placedWells += 1;
    return placedWells >= 2;
  });
}

function buildBoard(questionCount = cloneQuestions().length) {
  const board = {
    cols: MAP_COLS,
    rows: MAP_ROWS,
    startKey: keyOf(START_PLAYER_TILES[0].x, START_PLAYER_TILES[0].y),
    startKeys: START_AREA_TILES.map(tile => keyOf(tile.x, tile.y)),
    destinationKey: keyOf(DEST_TILE.x, DEST_TILE.y),
    tiles: new Map(),
    walkable: new Set(),
    terrain: new Map(),
    forestStructures: new Map(),
    decorations: new Map()
  };

  START_AREA_TILES.forEach(tile => createTile(board, tile.x, tile.y));
  const mainPath = buildMainPath();
  const mainSet = new Set(mainPath.map(point => keyOf(point.x, point.y)));
  mainPath.forEach(point => createTile(board, point.x, point.y));

  const splitPoint = findPathPointByX(mainPath, 9);
  const mergePoint = findPathPointByX(mainPath, 27);
  const upperRoute = buildAlternateRoute(splitPoint, mergePoint, splitPoint.y - 4);
  const lowerRoute = buildAlternateRoute(splitPoint, mergePoint, splitPoint.y + 4);
  [upperRoute, lowerRoute].forEach(route => {
    route.forEach(point => createTile(board, point.x, point.y));
  });

  shuffle(mainPath.slice(2, -2)).slice(0, 4).forEach(anchor => {
    tryBuildBranch(board, anchor, mainSet);
  });

  for (let y = 0; y < MAP_ROWS; y += 1) {
    for (let x = 0; x < MAP_COLS; x += 1) {
      const key = keyOf(x, y);
      if (board.walkable.has(key)) {
        board.terrain.set(key, "road");
      } else {
        board.terrain.set(key, terrainForVoid(x, y));
      }
    }
  }

  populateForestStructures(board);
  populateDecorations(board);

  const monsterKeys = shuffle([...board.walkable].filter(key => !board.startKeys.includes(key) && key !== board.destinationKey)).slice(0, monsterCapForQuestionCount(questionCount));
  const monsterTypes = ["slime", "bat", "ogre", "ghost", "spider"];
  monsterKeys.forEach((key, idx) => {
    const tile = board.tiles.get(key);
    tile.kind = "monster";
    tile.monster = monsterTypes[idx % monsterTypes.length];
  });

  const potionKeys = shuffle([...board.walkable].filter(key => {
    if (board.startKeys.includes(key) || key === board.destinationKey) return false;
    const tile = board.tiles.get(key);
    return tile && tile.kind !== "monster";
  })).slice(0, 4);
  potionKeys.forEach(key => {
    const tile = board.tiles.get(key);
    tile.potion = true;
  });

  const manaPotionKeys = shuffle([...board.walkable].filter(key => {
    if (board.startKeys.includes(key) || key === board.destinationKey) return false;
    const tile = board.tiles.get(key);
    return tile && tile.kind !== "monster" && !tile.potion;
  })).slice(0, 3);
  manaPotionKeys.forEach(key => {
    const tile = board.tiles.get(key);
    tile.manaPotion = true;
  });

  const giftKeys = shuffle([...board.walkable].filter(key => {
    if (board.startKeys.includes(key) || key === board.destinationKey) return false;
    const tile = board.tiles.get(key);
    return tile && tile.kind !== "monster" && !tile.potion && !tile.manaPotion;
  })).slice(0, 3);
  giftKeys.forEach(key => {
    const tile = board.tiles.get(key);
    tile.gift = true;
  });

  const wizardKeys = shuffle([...board.walkable].filter(key => {
    if (board.startKeys.includes(key) || key === board.destinationKey) return false;
    const tile = board.tiles.get(key);
    return tile && tile.kind !== "monster" && !tile.potion && !tile.manaPotion && !tile.gift;
  })).slice(0, WIZARD_COUNT);
  wizardKeys.forEach(wizardKey => {
    const tile = board.tiles.get(wizardKey);
    if (tile) tile.wizard = true;
  });

  board.tiles.get(board.destinationKey).kind = "finish";
  board.distances = computeDistances(board);
  return board;
}

function revealFromKeys(board, revealed, keys, radius = 1) {
  keys.forEach(key => {
    revealed.add(key);
    const origin = parseKey(key);
    for (let y = origin.y - radius; y <= origin.y + radius; y += 1) {
      for (let x = origin.x - radius; x <= origin.x + radius; x += 1) {
        if (!inBounds(x, y)) continue;
        revealed.add(keyOf(x, y));
      }
    }
  });
  revealed.add(board.destinationKey);
  return revealed;
}

function initialVisibility(board) {
  const revealed = new Set([...board.startKeys, board.destinationKey]);
  revealFromKeys(board, revealed, board.startKeys, 2);
  revealFromKeys(board, revealed, [board.destinationKey], 1);
  return revealed;
}

const initialBoard = buildBoard();

const state = {
  board: initialBoard,
  revealed: initialVisibility(initialBoard),
  players: clonePlayers(),
  questions: cloneQuestions(),
  askedQuestionIds: [],
  currentPlayerId: null,
  moves: [],
  activeQuestion: null,
  showWheel: false,
  wheelResult: null,
  log: [randomReadyLine()],
  moveCount: 0,
  selectedQuestionId: "random",
  winnerIds: [],
  skippedOnNextWheelId: null,
  wheelTimer: null,
  monsterEffects: [],
  portalEffects: [],
  damageUntil: 0,
  encounterTimer: null,
  wizardTimer: null,
  logTypingTimer: null,
  latestLogRendered: "",
  latestLogTarget: "",
  moveStreaks: {},
  activeGift: null,
  activeWizard: null,
  reviveChooserPlayerId: null,
  wizardCardTimer: null,
  pendingManaRefreshPlayerId: null,
  pendingWizardNoQuestionsLog: false
};

const music = {
  audio: typeof Audio !== "undefined" ? new Audio() : null,
  mode: "splash",
  gameIndex: 0
};

let portalAnimationFrame = null;

const sfx = {
  context: typeof window !== "undefined" && (window.AudioContext || window.webkitAudioContext)
    ? new (window.AudioContext || window.webkitAudioContext)()
    : null,
  lastTypeAt: 0
};

const audioSettings = {
  musicVolume: 0.08,
  effectsVolume: 0.8
};

if (music.audio) {
  music.audio.preload = "auto";
  music.audio.volume = audioSettings.musicVolume;
}

function currentPlayer() {
  return state.players.find(player => player.id === state.currentPlayerId) || null;
}

function addLog(text) {
  state.log = [text, ...state.log].slice(0, 18);
}

function availableQuestions() {
  const askedIds = new Set(state.askedQuestionIds);
  return state.questions.filter(question => !askedIds.has(question.id));
}

function currentWizardCount() {
  return [...state.board.tiles.values()].filter(tile => tile.wizard).length;
}

function currentMonsterCount() {
  return [...state.board.tiles.values()].filter(tile => tile.kind === "monster").length;
}

function removeAllWizards() {
  let removed = false;
  state.board.tiles.forEach(tile => {
    if (!tile.wizard) return;
    tile.wizard = false;
    removed = true;
  });
  return removed;
}

function markQuestionAsked(questionId) {
  if (!questionId || state.askedQuestionIds.includes(questionId)) return;
  state.askedQuestionIds = [...state.askedQuestionIds, questionId];
  if (!availableQuestions().length && removeAllWizards()) {
    if (state.activeQuestion?.kind === "wizard" || state.activeWizard) {
      state.pendingWizardNoQuestionsLog = true;
    } else {
      addLog(randomWizardNoQuestionsLine());
    }
  }
}

function removeMonsterAt(key) {
  const tile = state.board.tiles.get(key);
  if (!tile || tile.kind !== "monster") return false;
  tile.kind = "road";
  tile.monster = null;
  tile.monsterDefeatedUntil = 0;
  return true;
}

function growMushroomAt(key, durationMs = 1500) {
  const tile = state.board.tiles.get(key);
  if (!tile) return;
  tile.mushroom = true;
  tile.mushroomGrowingUntil = Date.now() + durationMs;
  setTimeout(() => render(), durationMs + 20);
}

function scorchTileAt(key, durationMs = 1000) {
  const tile = state.board.tiles.get(key);
  if (!tile) return;
  tile.scorchedUntil = Date.now() + durationMs;
  setTimeout(() => render(), durationMs + 20);
}

function trimMonstersToQuestionLimit(preferredKey = null) {
  const maxMonsters = monsterCapForQuestionCount(availableQuestions().length, currentWizardCount());
  let removedPreferred = false;
  if (preferredKey && currentMonsterCount() > maxMonsters) {
    removedPreferred = removeMonsterAt(preferredKey);
  }
  while (currentMonsterCount() > maxMonsters) {
    const extraMonsterKey = shuffle([...state.board.tiles.values()]
      .filter(tile => tile.kind === "monster")
      .map(tile => tile.key))[0];
    if (!extraMonsterKey) break;
    removeMonsterAt(extraMonsterKey);
  }
  return removedPreferred;
}

function shouldTrimMonsterNow() {
  const maxMonsters = monsterCapForQuestionCount(availableQuestions().length, currentWizardCount());
  return currentMonsterCount() > maxMonsters;
}

function isManaRefreshing(player) {
  return Boolean(player?.manaRefreshEndsAt && Date.now() < player.manaRefreshEndsAt);
}

function displayedMovesRemaining(player) {
  if (!player) return 0;
  if (!player.manaRefreshEndsAt || !player.manaRefreshStartedAt) return player.movesRemaining;
  const now = Date.now();
  if (now >= player.manaRefreshEndsAt) return MAX_MOVES;
  const progress = Math.max(0, Math.min(1, (now - player.manaRefreshStartedAt) / (player.manaRefreshEndsAt - player.manaRefreshStartedAt)));
  return player.manaRefreshFrom + ((MAX_MOVES - player.manaRefreshFrom) * progress);
}

function advancePrisonRounds() {
  state.players = state.players.map(player => (
    player.lockedRounds > 0
      ? { ...player, lockedRounds: Math.max(0, player.lockedRounds - 1) }
      : player
  ));
}

function syncManaRefreshes() {
  const now = Date.now();
  let changed = false;
  state.players = state.players.map(player => {
    if (!player.manaRefreshEndsAt || now < player.manaRefreshEndsAt) return player;
    changed = true;
    return {
      ...player,
      movesRemaining: MAX_MOVES,
      manaRefreshFrom: null,
      manaRefreshStartedAt: null,
      manaRefreshEndsAt: null
    };
  });
  return changed;
}

function queueManaRefresh(playerId) {
  const player = state.players.find(item => item.id === playerId);
  if (!player || !player.alive || player.reached) return;
  state.pendingManaRefreshPlayerId = playerId;
}

function applyQueuedManaRefresh() {
  const playerId = state.pendingManaRefreshPlayerId;
  if (!playerId) return;
  state.players = state.players.map(item => item.id === playerId ? {
    ...item,
    manaRefreshFrom: item.movesRemaining,
    manaRefreshStartedAt: Date.now(),
    manaRefreshEndsAt: Date.now() + 3000
  } : item);
  state.pendingManaRefreshPlayerId = null;
}

function clearWheelTimer() {
  if (state.wheelTimer) {
    clearTimeout(state.wheelTimer);
    state.wheelTimer = null;
  }
}

function clearEncounterTimer() {
  if (state.encounterTimer) {
    clearTimeout(state.encounterTimer);
    state.encounterTimer = null;
  }
}

function clearWizardTimer() {
  if (state.wizardTimer) {
    clearTimeout(state.wizardTimer);
    state.wizardTimer = null;
  }
}

function clearLogTypingTimer() {
  if (state.logTypingTimer) {
    clearTimeout(state.logTypingTimer);
    state.logTypingTimer = null;
  }
}

function clearWizardCardTimer() {
  if (state.wizardCardTimer) {
    clearTimeout(state.wizardCardTimer);
    state.wizardCardTimer = null;
  }
}

function resumeSfxContext() {
  if (sfx.context?.state === "suspended") {
    sfx.context.resume().catch(() => {});
  }
}

function playLogTypeSound(char) {
  if (!sfx.context || !char || /\s/.test(char)) return;
  const now = performance.now();
  if (now - sfx.lastTypeAt < 18) return;
  sfx.lastTypeAt = now;
  const ctx = sfx.context;
  const startAt = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "square";
  osc.frequency.setValueAtTime(940, startAt);
  osc.frequency.exponentialRampToValueAtTime(760, startAt + 0.03);
  gain.gain.setValueAtTime(0.0001, startAt);
  gain.gain.exponentialRampToValueAtTime(0.028 * audioSettings.effectsVolume, startAt + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.04);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(startAt);
  osc.stop(startAt + 0.045);
}

function playHurtSound() {
  if (typeof Audio === "undefined") return;
  const src = hurtSoundQueue[randomInt(0, hurtSoundQueue.length - 1)];
  const audio = new Audio(src);
  audio.preload = "auto";
  audio.volume = audioSettings.effectsVolume;
  const playPromise = audio.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(() => {});
  }
}

function playWalkSound() {
  if (typeof Audio === "undefined") return;
  const src = walkSoundQueue[randomInt(0, walkSoundQueue.length - 1)];
  const audio = new Audio(src);
  audio.preload = "auto";
  audio.volume = audioSettings.effectsVolume;
  const playPromise = audio.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(() => {});
  }
}

function playMonsterSound(monsterType, soundKind) {
  if (typeof Audio === "undefined") return;
  const src = monsterSoundMap[monsterType]?.[soundKind];
  if (!src) return;
  const audio = new Audio(src);
  audio.preload = "auto";
  audio.volume = audioSettings.effectsVolume;
  const playPromise = audio.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(() => {});
  }
}

function playPotionConsumeSound() {
  if (typeof Audio === "undefined") return;
  const audio = new Audio(potionConsumeSoundSrc);
  audio.preload = "auto";
  audio.volume = audioSettings.effectsVolume;
  const playPromise = audio.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(() => {});
  }
}

function playEatingSound() {
  if (typeof Audio === "undefined") return;
  const audio = new Audio(eatingSoundSrc);
  audio.preload = "auto";
  audio.volume = audioSettings.effectsVolume;
  const playPromise = audio.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(() => {});
  }
}

function playClickSound() {
  if (typeof Audio === "undefined") return;
  const audio = new Audio(clickSoundSrc);
  audio.preload = "auto";
  audio.volume = audioSettings.effectsVolume;
  const playPromise = audio.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(() => {});
  }
}

function playGiftSound(kind) {
  if (typeof Audio === "undefined") return;
  const src = kind === "sad" ? giftSadSoundSrc : giftHappySoundSrc;
  const audio = new Audio(src);
  audio.preload = "auto";
  audio.volume = audioSettings.effectsVolume;
  const playPromise = audio.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(() => {});
  }
}

function playCheersSound() {
  if (typeof Audio === "undefined") return;
  const audio = new Audio(cheersSoundSrc);
  audio.preload = "auto";
  audio.volume = audioSettings.effectsVolume;
  const playPromise = audio.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(() => {});
  }
}

function playWizardSound(kind) {
  if (typeof Audio === "undefined") return;
  const src = wizardSoundMap[kind];
  if (!src) return;
  const audio = new Audio(src);
  audio.preload = "auto";
  audio.volume = audioSettings.effectsVolume;
  const playPromise = audio.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(() => {});
  }
}

function randomWheelLine(name) {
  const lines = [
    `${name} is up. Good luck.`,
    `${name} gets the next turn.`,
    `${name} is on. Let's see it.`,
    `${name} steps up.`,
    `${name} takes the turn.`
  ];
  return lines[randomInt(0, lines.length - 1)];
}

function randomReadyLine() {
  const lines = [
    "Game is ready. Roll the dice to choose the first turn.",
    "Everything is set. Roll the dice to begin.",
    "The board is ready. Roll the dice for the first turn.",
    "All set. Roll the dice and let's start."
  ];
  return lines[randomInt(0, lines.length - 1)];
}

function randomResetLine() {
  const lines = [
    "Game reset. Roll the dice to choose the first turn.",
    "Back to the start. Roll the dice again.",
    "Everything is reset. Roll the dice to begin.",
    "Fresh board. Roll the dice for the next opening turn."
  ];
  return lines[randomInt(0, lines.length - 1)];
}

function randomNoPlayerLine() {
  const lines = [
    "Well, I guess no players are available for the dice roll.",
    "Hmm... The dice have nobody left to pick.",
    "No one is left for the dice right now. I guess the game ended?",
    "The dice are out of options."
  ];
  return lines[randomInt(0, lines.length - 1)];
}

function randomWaitWheelLine() {
  const lines = [
    "Please wait for the dice roll to finish.",
    "Hold on. The dice are still deciding.",
    "Give it a second. The dice are still in play.",
    "Not yet. The dice are still deciding."
  ];
  return lines[randomInt(0, lines.length - 1)];
}

function randomChoosePlayerLine() {
  const lines = [
    "Roll the dice first to choose a player.",
    "Pick a player with the dice first.",
    "The dice need to choose someone first.",
    "Roll the dice before making a move."
  ];
  return lines[randomInt(0, lines.length - 1)];
}

function randomFinishLine(name) {
  const lines = [
    `Woo hoo! ${name} reached the destination.`,
    `${name} made it to the end.`,
    `${name} got to the destination.`,
    `${name} reached the destination somehow.`,
    `${name} made it through somehow.`
  ];
  return lines[randomInt(0, lines.length - 1)];
}

function randomMonsterSeenLine(monsterName) {
  const lines = [
    `Oh no. ${monsterName} is nearby.`,
    `${monsterName} is in sight.`,
    `Watch out. ${monsterName} is close.`,
    `${monsterName} showed up.`,
    `Well, that looks like trouble. ${monsterName}.`
  ];
  return lines[randomInt(0, lines.length - 1)];
}

function randomMonsterDefeatedLine(name, monsterName, tile) {
  const lines = [
    `${name} dealt with ${monsterName} at ${tile}.`,
    `${name} defeated ${monsterName} at ${tile}.`,
    `${name} got past ${monsterName} at ${tile} somehow.`,
    `${name} handled ${monsterName} at ${tile}.`,
    `${name} sent ${monsterName} packing at ${tile}.`
  ];
  return lines[randomInt(0, lines.length - 1)];
}

function randomMonsterRespawnLine(monsterName) {
  const lines = [
    `${monsterName} is down for now. Will it return?`,
    `${monsterName} is gone... for the moment.`,
    `${monsterName} has been beaten back. That may not be the end of it.`,
    `${monsterName} is finished here. Somewhere else might be another story.`,
    `${monsterName} will not be bothering this road for a while. Probably.`
  ];
  return lines[randomInt(0, lines.length - 1)];
}

function randomMonsterGoneLine(monsterName) {
  const lines = [
    `${monsterName} got bored and disappeared.`,
    `${monsterName} wandered off looking for better trouble.`,
    `${monsterName} gave up and vanished.`,
    `${monsterName} decided this road was not worth it and left.`,
    `${monsterName} slipped away and did not come back.`
  ];
  return lines[randomInt(0, lines.length - 1)];
}

function randomWrongAnswerLine(name, tile) {
  const lines = [
    `${name} got it wrong, lost 1 health, and awkwardly stayed at ${tile}.`,
    `${name} missed that one and stayed at ${tile}. Someone didn't do the reading...`,
    `${name} lost 1 health. Guess who will be staying at ${tile}.`,
    `${name} could not get past that one and stayed at ${tile}.`,
    `Well well, ${name} came up short there and stayed at ${tile}. Someone forgot to do the reading...`
  ];
  return lines[randomInt(0, lines.length - 1)];
}

function randomDefeatedPlayerLine(name) {
  const lines = [
    `I guess that ${name} will be taking a nap after that one.`,
    `Gosh, ${name} can no longer continue.`,
    `${name} has fallen behind and is out.`,
    `${name} is done for this round.`,
    `${name} needs a minute after that one.`
  ];
  return lines[randomInt(0, lines.length - 1)];
}

function randomRepeatedMoveLine(name, direction) {
  const dir = direction.toLowerCase();
  const lines = [
    `${name} seems to only know how to go ${dir}.`,
    `${name} is really committed to moving ${dir}.`,
    `${name} has decided ${dir} is the answer to everything.`,
    `${name} keeps going ${dir}. No complaints, just an observation.`,
    `${name} and the ${dir} move are getting very familiar.`
  ];
  return lines[randomInt(0, lines.length - 1)];
}

function randomDirectionChangeLine(name) {
  const lines = [
    `${name} finally decided to change direction.`,
    `${name} switched it up at last.`,
    `${name} changed direction. About time.`,
    `${name} decided not to keep doing the same thing after all.`,
    `${name} went a different way for once.`
  ];
  return lines[randomInt(0, lines.length - 1)];
}

function randomPotionHealLine(name) {
  const lines = [
    `${name} found a health potion and got 1 health back.`,
    `${name} picked up a health potion. That's 1 health back.`,
    `${name} found a health potion and feels a bit better now.`,
    `${name} grabbed a health potion and recovered 1 health.`
  ];
  return lines[randomInt(0, lines.length - 1)];
}

function randomPotionFullLine(name) {
  const lines = [
    `${name} found a health potion, but it does not really matter right now.`,
    `${name} picked up a health potion for no real reason. Full health already.`,
    `${name} found a health potion, which would be more exciting with missing health.`,
    `${name} grabbed a health potion, but honestly did not need it.`
  ];
  return lines[randomInt(0, lines.length - 1)];
}

function randomManaPotionLine(name) {
  const lines = [
    `${name} found a mana potion and got their moves back.`,
    `${name} grabbed a mana potion. That should keep things moving.`,
    `${name} picked up a mana potion and refilled the tank.`,
    `${name} drank a mana potion and got movement back.`
  ];
  return lines[randomInt(0, lines.length - 1)];
}

function randomManaPotionFullLine(name) {
  const lines = [
    `${name} found a mana potion, but the bar was already full.`,
    `${name} picked up a mana potion for style points only.`,
    `${name} found a mana potion and, honestly, did not need it.`,
    `${name} grabbed a mana potion. Full mana already.`
  ];
  return lines[randomInt(0, lines.length - 1)];
}

function randomMushroomLine(name) {
  const lines = [
    `${name} ate the mushroom and got 3 mana back.`,
    `${name} ate the mushroom. +3 mana.`,
    `${name} had the mushroom and felt a little sharper right away.`,
    `${name} ate the mushroom and got some mana back.`
  ];
  return lines[randomInt(0, lines.length - 1)];
}

function randomOutOfManaLine(name) {
  const lines = [
    `${name} is out of moves for now.`,
    `${name} just ran out of mana.`,
    `${name} has no movement left.`,
    `${name} is tapped out and cannot move anymore.`
  ];
  return lines[randomInt(0, lines.length - 1)];
}

function randomGiftFoundLine(name) {
  const lines = [
    `${name} found a gift.`,
    `${name} stepped on a gift tile. Nice.`,
    `${name} found a mystery gift.`,
    `${name} just ran into a gift box.`
  ];
  return lines[randomInt(0, lines.length - 1)];
}

function randomGiftHealLine(name) {
  const lines = [
    `${name} opened the gift and got 2 health back.`,
    `${name} found a healing gift. That's 2 health back.`,
    `${name} got a nice little heal from the gift.`,
    `${name} opened the gift and came away healthier.`
  ];
  return lines[randomInt(0, lines.length - 1)];
}

function randomGiftShieldLine(name) {
  const lines = [
    `${name} got a shield from the gift.`,
    `${name} found a shield. That should help.`,
    `${name} unwrapped a shield. Not bad at all.`,
    `${name} got a shield and looks pretty pleased about it.`
  ];
  return lines[randomInt(0, lines.length - 1)];
}

function randomGiftEmptyLine(name) {
  const lines = [
    `${name} opened the gift. Empty. Rough.`,
    `${name} got an empty gift box. Unlucky.`,
    `${name} found absolutely nothing in the gift.`,
    `${name} opened the gift and got... air.`
  ];
  return lines[randomInt(0, lines.length - 1)];
}

function randomShieldBreakLine(name) {
  const lines = [
    `${name}'s shield cracked and blocked the hit.`,
    `${name}'s shield took the hit this time.`,
    `${name}'s shield saved the day, then broke.`,
    `${name} was protected by the shield. Not anymore.`
  ];
  return lines[randomInt(0, lines.length - 1)];
}

function randomWizardSeenLine() {
  const lines = [
    "A wizard steps out onto the road.",
    "A wizard appears up ahead.",
    "Someone with a staff just appeared on the path.",
    "Well now. A wizard is waiting on the road."
  ];
  return lines[randomInt(0, lines.length - 1)];
}

function randomWizardAcceptLine(name) {
  const lines = [
    `${name} took the wizard's deal.`,
    `${name} said yes to the wizard.`,
    `${name} decided to hear the wizard out.`,
    `${name} accepted the wizard's challenge.`
  ];
  return lines[randomInt(0, lines.length - 1)];
}

function randomWizardRejectLine(name) {
  const lines = [
    `${name} passed on the wizard's offer.`,
    `${name} decided not to make a deal with the wizard.`,
    `${name} left the wizard standing there.`,
    `${name} was not in the mood for wizard business.`
  ];
  return lines[randomInt(0, lines.length - 1)];
}

function randomWizardWrongLine(name) {
  const lines = [
    `${name} missed the wizard's question and paid for it.`,
    `${name} got the wizard's question wrong. That went badly.`,
    `${name} stumbled on the wizard's trial.`,
    `${name} came up short in front of the wizard.`
  ];
  return lines[randomInt(0, lines.length - 1)];
}

function randomWizardPrisonLine(name) {
  const lines = [
    `${name} was locked up for 2 rounds, and the wizard disappeared.`,
    `The wizard trapped ${name} behind bars for the next 2 dice rolls, then vanished.`,
    `${name} is stuck in a magic prison for 2 rounds. The wizard disappeared.`,
    `${name} got thrown into a wizard prison for 2 turns, and the wizard was gone.`
  ];
  return lines[randomInt(0, lines.length - 1)];
}

function randomWizardKillRewardLine(name) {
  const lines = [
    `${name} drew a card that will wipe out the next monster.`,
    `${name} earned a card for the next monster. One hit and done.`,
    `${name} got a card that will erase the next monster on sight.`,
    `${name} pulled a card with one monster's name on it.`
  ];
  return lines[randomInt(0, lines.length - 1)];
}

function randomWizardReviveRewardLine(name) {
  const lines = [
    `${name} earned a revive card.`,
    `${name} can now bring someone back.`,
    `${name} pulled a card with a second chance on it.`,
    `${name} got a revive ready for later.`
  ];
  return lines[randomInt(0, lines.length - 1)];
}

function randomWizardLeavesLine() {
  const lines = [
    "The wizard vanished in a little puff of light.",
    "The wizard slipped away to another road.",
    "The wizard disappeared before anyone could say much else.",
    "And just like that, the wizard was gone."
  ];
  return lines[randomInt(0, lines.length - 1)];
}

function randomWizardNoQuestionsLine() {
  const lines = [
    "With no questions left, the wizard disappeared.",
    "The wizard faded away. Nothing left to ask.",
    "No questions remained, so the wizard was gone.",
    "The wizard disappeared once the questions ran out."
  ];
  return lines[randomInt(0, lines.length - 1)];
}

function randomAutoSlayLine(name, monsterName) {
  const lines = [
    `${name}'s card went off. ${monsterName} never got a chance.`,
    `${name} used the wizard's card and dropped ${monsterName} instantly.`,
    `${monsterName} took one look at ${name}'s card and that was that.`,
    `${name}'s wizard card took care of ${monsterName} on the spot.`
  ];
  return lines[randomInt(0, lines.length - 1)];
}

function randomReviveLine(name, targetName) {
  const lines = [
    `${name} brought ${targetName} back into the game.`,
    `${targetName} is back. ${name} used the revive.`,
    `${name} gave ${targetName} another shot.`,
    `${targetName} is up again thanks to ${name}.`
  ];
  return lines[randomInt(0, lines.length - 1)];
}

function syncSelectedQuestion() {
  const available = availableQuestions();
  if (!available.length) {
    state.selectedQuestionId = "";
    if (removeAllWizards()) {
      if (state.activeQuestion?.kind === "wizard" || state.activeWizard) {
        state.pendingWizardNoQuestionsLog = true;
      } else {
        addLog(randomWizardNoQuestionsLine());
      }
    }
    return;
  }
  if (state.selectedQuestionId === "random") return;
  if (!available.some(question => question.id === state.selectedQuestionId)) {
    state.selectedQuestionId = available[0].id;
  }
}

function resolveSelectedQuestion() {
  const available = availableQuestions();
  if (!available.length) return null;
  if (state.selectedQuestionId === "random") {
    return available[randomInt(0, available.length - 1)] || null;
  }
  return available.find(question => question.id === state.selectedQuestionId) || available[0] || null;
}

function tileLabel(key) {
  const { x, y } = parseKey(key);
  return `${String.fromCharCode(65 + x)}${y + 1}`;
}

function playerDistance(player) {
  return state.board.distances.get(player.positionKey) ?? 999;
}

function moveFillWidth(movesRemaining) {
  return Math.round((18 * Math.max(0, Math.min(MAX_MOVES, movesRemaining))) / MAX_MOVES);
}

function monsterDisplayName(type) {
  const names = {
    slime: "Bog Slime",
    bat: "Nightfang Bat",
    ogre: "Dread Ogre",
    ghost: "Pale Wailer",
    spider: "Grimfang Spider"
  };
  return names[type] || "Road Fiend";
}

function monsterNameAt(key) {
  const tile = state.board.tiles.get(key);
  return tile?.kind === "monster" ? monsterDisplayName(tile.monster) : "monster";
}

function wizardDisplayName() {
  return "Starcloak Wizard";
}

function visibleMonsterForPosition(positionKey) {
  const now = Date.now();
  const origin = parseKey(positionKey);
  for (let y = origin.y - 1; y <= origin.y + 1; y += 1) {
    for (let x = origin.x - 1; x <= origin.x + 1; x += 1) {
      if (!inBounds(x, y)) continue;
      const key = keyOf(x, y);
      const tile = state.board.tiles.get(key);
      if (tile?.kind === "monster" && now >= (tile.monsterDefeatedUntil || 0)) return key;
    }
  }
  return null;
}

function visibleWizardForPosition(positionKey) {
  if (!availableQuestions().length) return null;
  const origin = parseKey(positionKey);
  for (let y = origin.y - 1; y <= origin.y + 1; y += 1) {
    for (let x = origin.x - 1; x <= origin.x + 1; x += 1) {
      if (!inBounds(x, y)) continue;
      const key = keyOf(x, y);
      const tile = state.board.tiles.get(key);
      if (tile?.wizard) return key;
    }
  }
  return null;
}

function addMonsterEffect(key, type, durationMs) {
  const expiresAt = Date.now() + durationMs;
  state.monsterEffects = [...state.monsterEffects.filter(effect => effect.key !== key), { key, type, expiresAt }];
  setTimeout(() => render(), durationMs + 20);
}

function triggerPortalConfetti(durationMs = 1800) {
  state.portalEffects = [{ key: state.board.destinationKey, expiresAt: Date.now() + durationMs }];
  setTimeout(() => render(), durationMs + 20);
}

function triggerDamageFeedback(durationMs = 450) {
  state.damageUntil = Date.now() + durationMs;
  playHurtSound();
  setTimeout(() => render(), durationMs + 20);
}

function updateMoveStreak(playerId, directionId) {
  const current = state.moveStreaks[playerId];
  if (!current || current.directionId !== directionId) {
    const changedAfterLongRun = Boolean(current && current.directionId !== directionId && current.count >= 6);
    state.moveStreaks[playerId] = { directionId, count: 1 };
    return { count: 1, changedAfterLongRun };
  }
  current.count += 1;
  return { count: current.count, changedAfterLongRun: false };
}

function moveMonsterToRandomTile(fromKey) {
  const fromTile = state.board.tiles.get(fromKey);
  if (!fromTile || fromTile.kind !== "monster") return null;

  const candidates = shuffle([...state.board.walkable].filter(key => {
    if (key === fromKey || state.board.startKeys.includes(key) || key === state.board.destinationKey) return false;
    const tile = state.board.tiles.get(key);
    return tile && tile.kind !== "monster" && !tile.potion && !tile.manaPotion && !tile.gift && !tile.wizard
      && !state.players.some(player => player.positionKey === key && player.alive);
  }));

  const targetKey = candidates[0];
  if (!targetKey) return null;

  const targetTile = state.board.tiles.get(targetKey);
  targetTile.kind = "monster";
  targetTile.monster = fromTile.monster;
  targetTile.monsterDefeatedUntil = 0;
  fromTile.kind = "road";
  fromTile.monster = null;
  fromTile.monsterDefeatedUntil = 0;
  return targetKey;
}

function moveWizardToRandomTile(fromKey) {
  const fromTile = state.board.tiles.get(fromKey);
  if (!fromTile?.wizard) return null;
  const candidates = shuffle([...state.board.walkable].filter(key => {
    if (key === fromKey || state.board.startKeys.includes(key) || key === state.board.destinationKey) return false;
    const tile = state.board.tiles.get(key);
    return tile && tile.kind !== "monster" && !tile.potion && !tile.manaPotion && !tile.gift && !tile.wizard
      && !state.players.some(player => player.positionKey === key && player.alive);
  }));
  const targetKey = candidates[0];
  if (!targetKey) return null;
  state.board.tiles.get(targetKey).wizard = true;
  fromTile.wizard = false;
  return targetKey;
}

function pickupPotion(playerId, tileKey) {
  const tile = state.board.tiles.get(tileKey);
  if (!tile || !tile.potion) return;
  tile.potion = false;
  playPotionConsumeSound();
  const before = state.players.find(player => player.id === playerId)?.health ?? MAX_HEALTH;
  state.players = state.players.map(player => {
    if (player.id !== playerId) return player;
    return { ...player, health: Math.min(MAX_HEALTH, player.health + 1) };
  });
  const player = state.players.find(item => item.id === playerId);
  if (!player) return;
  if (before >= MAX_HEALTH) {
    addLog(randomPotionFullLine(player.name));
    return;
  }
  addLog(randomPotionHealLine(player.name));
}

function pickupManaPotion(playerId, tileKey) {
  const tile = state.board.tiles.get(tileKey);
  if (!tile || !tile.manaPotion) return;
  tile.manaPotion = false;
  playPotionConsumeSound();
  const before = state.players.find(player => player.id === playerId)?.movesRemaining ?? MAX_MOVES;
  state.players = state.players.map(player => {
    if (player.id !== playerId) return player;
    return {
      ...player,
      movesRemaining: MAX_MOVES,
      manaRefreshFrom: null,
      manaRefreshStartedAt: null,
      manaRefreshEndsAt: null
    };
  });
  const player = state.players.find(item => item.id === playerId);
  if (!player) return;
  if (before >= MAX_MOVES) {
    addLog(randomManaPotionFullLine(player.name));
    return;
  }
  addLog(randomManaPotionLine(player.name));
}

function pickupMushroom(playerId, tileKey) {
  const tile = state.board.tiles.get(tileKey);
  if (!tile || !tile.mushroom) return;
  tile.mushroom = false;
  tile.mushroomGrowingUntil = 0;
  playEatingSound();
  state.players = state.players.map(player => {
    if (player.id !== playerId) return player;
    return {
      ...player,
      movesRemaining: Math.min(MAX_MOVES, player.movesRemaining + 3),
      manaRefreshFrom: null,
      manaRefreshStartedAt: null,
      manaRefreshEndsAt: null
    };
  });
  const player = state.players.find(item => item.id === playerId);
  if (!player) return;
  addLog(randomMushroomLine(player.name));
}

function createPendingEncounter(playerId, move, chosenQuestion) {
  const encounterMonsterKey = visibleMonsterForPosition(move.targetKey);
  if (!encounterMonsterKey || !chosenQuestion) return null;
  return {
    kind: "monster",
    move,
    playerId,
    question: chosenQuestion,
    encounterMonsterKey
  };
}

function createPendingWizard(playerId, move, chosenQuestion, pendingAfter = null) {
  const wizardKey = visibleWizardForPosition(move.targetKey);
  if (!wizardKey || !chosenQuestion) return null;
  return {
    kind: "wizard",
    move,
    playerId,
    question: chosenQuestion,
    wizardKey,
    pendingAfter
  };
}

function queueEvent(event) {
  if (!event) return;
  if (event.kind === "wizard") {
    queueWizardOffer(event);
    return;
  }
  if (event.kind === "monster") {
    queueEncounter(event);
  }
}

function queueEncounter(encounter) {
  if (!encounter) {
    state.currentPlayerId = state.activeGift ? null : encounter?.playerId ?? state.currentPlayerId;
    return;
  }
  state.reviveChooserPlayerId = null;
  const player = state.players.find(item => item.id === encounter.playerId);
  if (player?.slayNextMonster && encounter.encounterMonsterKey) {
    const encounterTile = state.board.tiles.get(encounter.encounterMonsterKey);
    const encounterMonsterType = encounterTile?.monster;
    const defeatedMonsterName = monsterNameAt(encounter.encounterMonsterKey);
    if (encounterMonsterType) playMonsterSound(encounterMonsterType, "die");
    if (encounterTile) encounterTile.monsterDefeatedUntil = Date.now() + 3500;
    state.players = state.players.map(item => item.id === player.id ? { ...item, slayNextMonster: false } : item);
    addLog(randomAutoSlayLine(player.name, defeatedMonsterName));
    addMonsterEffect(encounter.encounterMonsterKey, "sword", 1000);
    setTimeout(() => {
      const respawnKey = moveMonsterToRandomTile(encounter.encounterMonsterKey);
      if (respawnKey) {
        addLog(randomMonsterRespawnLine(defeatedMonsterName));
        render();
      }
    }, 3000);
    state.skippedOnNextWheelId = null;
    if (player.movesRemaining <= 0) {
      queueManaRefresh(player.id);
      state.currentPlayerId = null;
    } else {
      state.currentPlayerId = player.id;
    }
    render();
    return;
  }
  const encounterMonsterType = state.board.tiles.get(encounter.encounterMonsterKey)?.monster;
  if (encounterMonsterType) playMonsterSound(encounterMonsterType, "appear");
  addLog(randomMonsterSeenLine(monsterNameAt(encounter.encounterMonsterKey)));
  state.currentPlayerId = null;
  clearEncounterTimer();
  state.encounterTimer = setTimeout(() => {
    markQuestionAsked(encounter.question?.id);
    state.activeQuestion = encounter;
    state.encounterTimer = null;
    render();
  }, 1000);
}

function queueWizardOffer(event) {
  if (!event) return;
  clearWizardCardTimer();
  clearWizardTimer();
  state.currentPlayerId = null;
  state.reviveChooserPlayerId = null;
  addLog(randomWizardSeenLine());
  playWizardSound("appear");
  state.wizardTimer = setTimeout(() => {
    state.activeWizard = {
      ...event,
      phase: "offer",
      reward: null,
      rewardText: "",
      flipped: false
    };
    state.wizardTimer = null;
    render();
  }, 1500);
  render();
}

function pickupGift(playerId, tileKey, pendingEvent) {
  const tile = state.board.tiles.get(tileKey);
  if (!tile || !tile.gift) return false;
  tile.gift = false;
  const player = state.players.find(item => item.id === playerId);
  state.activeGift = {
    playerId,
    tileKey,
    opened: false,
    reward: null,
    rewardText: "",
    pendingEvent
  };
  if (player) addLog(randomGiftFoundLine(player.name));
  return true;
}

function giftReward() {
  const rewards = ["heal2", "shield", "empty"];
  return rewards[randomInt(0, rewards.length - 1)];
}

function openGiftBox() {
  if (!state.activeGift || state.activeGift.opened) return;
  const reward = giftReward();
  const player = state.players.find(item => item.id === state.activeGift.playerId);
  if (!player) return;
  let rewardText = "";

  if (reward === "heal2") {
    state.players = state.players.map(item => item.id === player.id
      ? { ...item, health: item.health + 2 }
      : item);
    playGiftSound("happy");
    rewardText = "YOU FOUND A HEALING GIFT. +2 HEALTH.";
    addLog(randomGiftHealLine(player.name));
  }

  if (reward === "shield") {
    state.players = state.players.map(item => item.id === player.id ? { ...item, shield: true } : item);
    playGiftSound("happy");
    rewardText = "A SHIELD POPS OUT. THE NEXT WRONG ANSWER WILL NOT HURT.";
    addLog(randomGiftShieldLine(player.name));
  }

  if (reward === "empty") {
    playGiftSound("sad");
    rewardText = "THE BOX IS EMPTY. VERY MYSTERIOUS. NOT VERY HELPFUL.";
    addLog(randomGiftEmptyLine(player.name));
  }

  state.activeGift = {
    ...state.activeGift,
    opened: true,
    reward,
    rewardText
  };
  render();
}

function closeGiftModal() {
  if (!state.activeGift || !state.activeGift.opened) return;
  const pendingEvent = state.activeGift.pendingEvent;
  const playerId = state.activeGift.playerId;
  state.activeGift = null;
  if (pendingEvent) {
    queueEvent(pendingEvent);
  } else {
    state.currentPlayerId = playerId;
  }
  render();
}

function wizardReward() {
  const rewards = ["slay", "revive"];
  return rewards[randomInt(0, rewards.length - 1)];
}

function resolveWizardAftermath() {
  if (!state.activeWizard) return;
  const { wizardKey, pendingAfter, playerId } = state.activeWizard;
  const player = state.players.find(item => item.id === playerId);
  moveWizardToRandomTile(wizardKey);
  addLog(randomWizardLeavesLine());
  clearWizardCardTimer();
  state.activeWizard = null;
  state.reviveChooserPlayerId = null;
  if (state.pendingWizardNoQuestionsLog) {
    addLog(randomWizardNoQuestionsLine());
    state.pendingWizardNoQuestionsLog = false;
  }
  if (pendingAfter) {
    queueEvent(pendingAfter);
  } else {
    if (player && player.movesRemaining <= 0) {
      queueManaRefresh(playerId);
      state.currentPlayerId = null;
    } else {
      state.currentPlayerId = playerId;
    }
  }
  render();
}

function acceptWizardOffer() {
  if (!state.activeWizard || state.activeWizard.phase !== "offer") return;
  playClickSound();
  const player = state.players.find(item => item.id === state.activeWizard.playerId);
  if (player) addLog(randomWizardAcceptLine(player.name));
  markQuestionAsked(state.activeWizard.question?.id);
  state.activeWizard = { ...state.activeWizard, phase: "question" };
  state.activeQuestion = {
    kind: "wizard",
    playerId: state.activeWizard.playerId,
    question: state.activeWizard.question,
    wizardKey: state.activeWizard.wizardKey
  };
  render();
}

function rejectWizardOffer() {
  if (!state.activeWizard || state.activeWizard.phase !== "offer") return;
  playClickSound();
  const player = state.players.find(item => item.id === state.activeWizard.playerId);
  if (player) addLog(randomWizardRejectLine(player.name));
  resolveWizardAftermath();
}

function continueWizardReward() {
  if (!state.activeWizard || state.activeWizard.phase !== "reward") return;
  playClickSound();
  resolveWizardAftermath();
}

function revealQuestionAnswer() {
  const answer = state.activeQuestion?.question?.answer?.trim();
  if (!answer) return;
  els.modalQuestionAnswer.textContent = `Answer: ${answer}`;
  els.modalQuestionAnswer.classList.remove("hidden");
}

function setWizardRewardCard(playerId) {
  const reward = wizardReward();
  const player = state.players.find(item => item.id === playerId);
  if (!player || !state.activeWizard) return;
  let rewardText = "";
  if (reward === "slay") {
    state.players = state.players.map(item => item.id === playerId ? { ...item, slayNextMonster: true } : item);
    rewardText = "INSTANTLY KILL NEXT MONSTER";
    addLog(randomWizardKillRewardLine(player.name));
  } else {
    state.players = state.players.map(item => item.id === playerId ? { ...item, reviveCharge: true } : item);
    rewardText = "REVIVE A PLAYER";
    addLog(randomWizardReviveRewardLine(player.name));
  }
  clearWizardCardTimer();
  state.activeWizard = {
    ...state.activeWizard,
    phase: "reward",
    reward,
    rewardText,
    flipped: false
  };
  state.wizardCardTimer = setTimeout(() => {
    state.wizardCardTimer = null;
    if (!state.activeWizard || state.activeWizard.playerId !== playerId) return;
    state.activeWizard = { ...state.activeWizard, flipped: true };
    render();
  }, WIZARD_CARD_FLIP_MS);
}

function toggleReviveChooser(playerId) {
  const player = state.players.find(item => item.id === playerId);
  const hasDeadPlayer = state.players.some(item => !item.alive);
  const canUse = Boolean(player?.reviveCharge && player?.alive && state.currentPlayerId === playerId && hasDeadPlayer
    && !state.activeQuestion && !state.activeGift && !state.activeWizard && !state.showWheel);
  if (!canUse) return;
  state.reviveChooserPlayerId = state.reviveChooserPlayerId === playerId ? null : playerId;
  render();
}

function revivePlayer(reviverId, targetId) {
  const reviver = state.players.find(item => item.id === reviverId);
  const target = state.players.find(item => item.id === targetId);
  if (!reviver?.reviveCharge || !target || target.alive) return;
  state.players = state.players.map(item => {
    if (item.id === reviverId) return { ...item, reviveCharge: false };
    if (item.id === targetId) return { ...item, alive: true, health: REVIVE_HEALTH, reached: false };
    return item;
  });
  state.reviveChooserPlayerId = null;
  addLog(randomReviveLine(reviver.name, target.name));
  render();
}

function getAvailableMoves(player) {
  if (!player || !player.alive || player.reached || player.movesRemaining <= 0 || isManaRefreshing(player) || player.lockedRounds > 0) return [];
  const origin = parseKey(player.positionKey);
  return DIRECTIONS.map(direction => {
    const targetX = origin.x + direction.dx;
    const targetY = origin.y + direction.dy;
    if (!inBounds(targetX, targetY)) return null;
    const targetKey = keyOf(targetX, targetY);
    if (!state.board.walkable.has(targetKey)) return null;
    return {
      id: `${player.id}-${direction.id}`,
      label: direction.label,
      directionId: direction.id,
      path: [targetKey],
      targetKey,
      targetTile: state.board.tiles.get(targetKey),
      targetX,
      targetY
    };
  }).filter(Boolean);
}

function syncMoves() {
  state.moves = getAvailableMoves(currentPlayer());
}

function resetGame() {
  clearWheelTimer();
  clearEncounterTimer();
  clearWizardTimer();
  clearWizardCardTimer();
  const board = buildBoard(state.questions.length);
  state.board = board;
  state.revealed = initialVisibility(board);
  state.players = clonePlayers();
  state.askedQuestionIds = [];
  state.currentPlayerId = null;
  state.moves = [];
  state.activeQuestion = null;
  state.showWheel = false;
  state.wheelResult = null;
  state.log = [randomResetLine()];
  state.moveCount = 0;
  state.winnerIds = [];
  state.skippedOnNextWheelId = null;
  state.moveStreaks = {};
  state.activeGift = null;
  state.activeWizard = null;
  state.reviveChooserPlayerId = null;
  state.pendingManaRefreshPlayerId = null;
  state.pendingWizardNoQuestionsLog = false;
  render();
}

function spinWheel() {
  syncManaRefreshes();
  let candidates = state.players.filter(player => (
    player.alive
    && !player.reached
    && player.movesRemaining > 0
    && !isManaRefreshing(player)
    && player.lockedRounds <= 0
  ));
  if (state.skippedOnNextWheelId) {
    const filtered = candidates.filter(player => player.id !== state.skippedOnNextWheelId);
    if (filtered.length) candidates = filtered;
  }
  if (!candidates.length) {
    addLog(randomNoPlayerLine());
    render();
    return;
  }
  clearWheelTimer();
  state.showWheel = true;
  state.wheelResult = null;
  state.currentPlayerId = null;
  state.reviveChooserPlayerId = null;
  state.moves = [];
  render();

  const chosen = candidates[randomInt(0, candidates.length - 1)];
  state.wheelTimer = setTimeout(() => {
    applyQueuedManaRefresh();
    advancePrisonRounds();
    state.wheelResult = chosen.id;
    state.currentPlayerId = chosen.id;
    state.skippedOnNextWheelId = null;
    state.showWheel = false;
    syncMoves();
    addLog(randomWheelLine(chosen.name));
    state.wheelTimer = null;
    render();
  }, WHEEL_SPIN_MS);
}

function openMove(moveId) {
  if (state.showWheel) {
    addLog(randomWaitWheelLine());
    render();
    return;
  }
  const player = currentPlayer();
  if (!player) {
    addLog(randomChoosePlayerLine());
    render();
    return;
  }
  if (!player.alive || player.reached || state.activeQuestion || state.activeWizard || state.activeGift) return;

  const move = state.moves.find(option => option.id === moveId);
  if (!move) return;
  playClickSound();
  state.reviveChooserPlayerId = null;

  const chosenQuestion = resolveSelectedQuestion();
  state.players = state.players.map(item => item.id === player.id
    ? { ...item, positionKey: move.targetKey, reached: move.targetKey === state.board.destinationKey, movesRemaining: Math.max(0, item.movesRemaining - 1) }
    : item);
  state.moveCount += 1;
  playWalkSound();
  revealFromKeys(state.board, state.revealed, move.path, 2);
  addLog(`${player.name} scooted ${move.label.toLowerCase()} to ${tileLabel(move.targetKey)}.`);
  const moveStreak = updateMoveStreak(player.id, move.directionId);
  if (moveStreak.changedAfterLongRun) addLog(randomDirectionChangeLine(player.name));
  if (moveStreak.count >= 6 && (moveStreak.count - 6) % 3 === 0) {
    addLog(randomRepeatedMoveLine(player.name, move.label));
  }

  let updatedPlayer = state.players.find(item => item.id === player.id) || null;
  if (updatedPlayer) pickupPotion(player.id, updatedPlayer.positionKey);
  updatedPlayer = state.players.find(item => item.id === player.id) || null;
  if (updatedPlayer) pickupManaPotion(player.id, updatedPlayer.positionKey);
  updatedPlayer = state.players.find(item => item.id === player.id) || null;
  if (updatedPlayer) pickupMushroom(player.id, updatedPlayer.positionKey);
  updatedPlayer = state.players.find(item => item.id === player.id) || null;
  const outOfMana = updatedPlayer?.movesRemaining === 0;
  if (outOfMana) addLog(randomOutOfManaLine(player.name));
  if (updatedPlayer?.reached) {
    playCheersSound();
    triggerPortalConfetti();
    addLog(randomFinishLine(player.name));
    if (!state.winnerIds.includes(player.id)) state.winnerIds.push(player.id);
    state.currentPlayerId = null;
    syncMoves();
    render();
    return;
  }

  const pendingEncounter = createPendingEncounter(player.id, move, chosenQuestion);
  const pendingWizard = createPendingWizard(player.id, move, chosenQuestion, pendingEncounter);
  const pendingEvent = pendingWizard || pendingEncounter;
  if (updatedPlayer && pickupGift(player.id, updatedPlayer.positionKey, pendingEvent)) {
    state.currentPlayerId = null;
    if (outOfMana) queueManaRefresh(player.id);
    render();
    return;
  }
  if (pendingEvent) {
    queueEvent(pendingEvent);
  } else {
    if (outOfMana) {
      queueManaRefresh(player.id);
      state.currentPlayerId = null;
    } else {
      state.currentPlayerId = player.id;
    }
  }
  render();
}

function finalizeMove(correct) {
  if (!state.activeQuestion) return;
  const { playerId, encounterMonsterKey, kind, wizardKey } = state.activeQuestion;
  const player = state.players.find(item => item.id === playerId);
  if (!player) {
    state.activeQuestion = null;
    render();
    return;
  }

  if (kind === "wizard") {
    state.activeQuestion = null;
    if (correct) {
      setWizardRewardCard(playerId);
    } else {
      const hadShield = Boolean(player.shield);
      state.players = state.players.map(item => {
        if (item.id !== playerId) return item;
        if (item.shield) return { ...item, shield: false, lockedRounds: 2 };
        const nextHealth = Math.max(0, item.health - 1);
        return { ...item, health: nextHealth, alive: nextHealth > 0, lockedRounds: 2 };
      });
      const updatedPlayer = state.players.find(item => item.id === playerId) || null;
      if (hadShield) {
        addLog(randomShieldBreakLine(player.name));
      } else {
        addLog(randomWizardWrongLine(player.name));
        if (updatedPlayer && !updatedPlayer.alive) addLog(randomDefeatedPlayerLine(player.name));
      }
      addLog(randomWizardPrisonLine(player.name));
      triggerDamageFeedback();
      playWizardSound("laugh");
      state.skippedOnNextWheelId = playerId;
      queueManaRefresh(playerId);
      state.currentPlayerId = null;
      if (wizardKey) moveWizardToRandomTile(wizardKey);
      state.activeWizard = null;
      if (state.pendingWizardNoQuestionsLog) {
        addLog(randomWizardNoQuestionsLine());
        state.pendingWizardNoQuestionsLog = false;
      }
    }
    trimMonstersToQuestionLimit();
    syncMoves();
    render();
    return;
  }

  if (correct) {
    if (encounterMonsterKey) {
      const encounterTile = state.board.tiles.get(encounterMonsterKey);
      const encounterMonsterType = encounterTile?.monster;
      const defeatedMonsterName = monsterNameAt(encounterMonsterKey);
      const shouldDisappear = shouldTrimMonsterNow();
      if (encounterMonsterType) playMonsterSound(encounterMonsterType, "die");
      if (encounterTile) encounterTile.monsterDefeatedUntil = Date.now() + 3500;
      addLog(randomMonsterDefeatedLine(player.name, defeatedMonsterName, tileLabel(encounterMonsterKey)));
      addMonsterEffect(player.positionKey, "sword", 1000);
      addMonsterEffect(encounterMonsterKey, "fire", 3500);
      if (shouldDisappear) {
        setTimeout(() => {
          removeMonsterAt(encounterMonsterKey);
          scorchTileAt(encounterMonsterKey, 1000);
          render();
          setTimeout(() => {
            growMushroomAt(encounterMonsterKey, 1500);
            scorchTileAt(encounterMonsterKey, 1000);
            render();
          }, 1000);
          render();
        }, 3500);
      } else {
        setTimeout(() => {
          const respawnKey = moveMonsterToRandomTile(encounterMonsterKey);
          if (respawnKey) {
            scorchTileAt(encounterMonsterKey, 1000);
            render();
            setTimeout(() => {
              growMushroomAt(encounterMonsterKey, 1500);
              scorchTileAt(encounterMonsterKey, 1000);
              render();
            }, 1000);
            addLog(randomMonsterRespawnLine(defeatedMonsterName));
            render();
          }
        }, 3500);
      }
    }
    state.skippedOnNextWheelId = null;
    if (player.movesRemaining <= 0) {
      queueManaRefresh(playerId);
      state.currentPlayerId = null;
    } else {
      state.currentPlayerId = playerId;
    }
  } else {
    const encounterMonsterType = encounterMonsterKey ? state.board.tiles.get(encounterMonsterKey)?.monster : null;
    const trimmedMonsterName = encounterMonsterKey ? monsterNameAt(encounterMonsterKey) : "";
    const shouldDisappear = Boolean(encounterMonsterKey && shouldTrimMonsterNow());
    if (encounterMonsterType) playMonsterSound(encounterMonsterType, "appear");
    const hadShield = Boolean(player.shield);
    state.players = state.players.map(item => {
      if (item.id !== playerId) return item;
      if (item.shield) return { ...item, shield: false };
      const nextHealth = Math.max(0, item.health - 1);
      return { ...item, health: nextHealth, alive: nextHealth > 0 };
    });
    const updatedPlayer = state.players.find(item => item.id === playerId) || null;
    if (hadShield) {
      addLog(randomShieldBreakLine(player.name));
    } else {
      addLog(randomWrongAnswerLine(player.name, tileLabel(player.positionKey)));
      if (updatedPlayer && !updatedPlayer.alive) addLog(randomDefeatedPlayerLine(player.name));
    }
    if (encounterMonsterKey) addMonsterEffect(encounterMonsterKey, "sword", 1000);
    if (shouldDisappear && encounterMonsterKey) {
      setTimeout(() => {
        if (removeMonsterAt(encounterMonsterKey)) {
          addLog(randomMonsterGoneLine(trimmedMonsterName));
          render();
        }
      }, 3500);
    }
    triggerDamageFeedback();
    state.skippedOnNextWheelId = playerId;
    queueManaRefresh(playerId);
    state.currentPlayerId = null;
  }

  state.activeQuestion = null;
  syncMoves();

  const remainingActivePlayers = state.players.filter(item => item.alive && !item.reached && item.movesRemaining > 0);
  if (!remainingActivePlayers.length) {
    state.winnerIds = state.players.filter(item => item.reached).map(item => item.id);
  }

  render();
}

function addQuestion() {
  const prompt = els.questionPrompt.value.trim();
  const note = els.questionNote.value.trim();
  const answer = els.questionAnswer.value.trim();
  if (!prompt) return;
  const question = {
    id: `q-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    prompt,
    note,
    answer
  };
  state.questions.push(question);
  state.selectedQuestionId = question.id;
  els.questionPrompt.value = "";
  els.questionNote.value = "";
  els.questionAnswer.value = "";
  trimMonstersToQuestionLimit();
  render();
}

function preloadQuestions() {
  const parsed = parsePreloadedQuestions(preloadedQuestionsData);
  if (!parsed.length) return;
  const existingKeys = new Set(state.questions.map(question => `${question.prompt}::${question.answer || ""}`));
  const additions = parsed.filter(question => !existingKeys.has(`${question.prompt}::${question.answer || ""}`));
  if (!additions.length) {
    addLog("Preloaded questions are already in the bank.");
    render();
    return;
  }
  state.questions.push(...additions);
  if (!state.selectedQuestionId && additions[0]) state.selectedQuestionId = additions[0].id;
  trimMonstersToQuestionLimit();
  addLog(`Loaded ${additions.length} questions.`);
  render();
}

function removeQuestion(id) {
  state.questions = state.questions.filter(question => question.id !== id);
  state.askedQuestionIds = state.askedQuestionIds.filter(questionId => questionId !== id);
  syncSelectedQuestion();
  trimMonstersToQuestionLimit();
  render();
}

function updatePlayerName(id, value) {
  state.players = state.players.map(player => player.id === id ? { ...player, name: value } : player);
  render();
}

function leaderboardPlayers() {
  return [...state.players].sort((a, b) => {
    if (a.reached !== b.reached) return a.reached ? -1 : 1;
    if (a.alive !== b.alive) return a.alive ? -1 : 1;
    const distanceDelta = playerDistance(a) - playerDistance(b);
    if (distanceDelta !== 0) return distanceDelta;
    return b.health - a.health;
  });
}

function isVisible(key) {
  return state.revealed.has(key) || key === state.board.destinationKey;
}

function brightVisibleKeys() {
  const visible = new Set([state.board.destinationKey, ...state.board.startKeys]);
  const destination = parseKey(state.board.destinationKey);
  for (let y = destination.y - 1; y <= destination.y + 1; y += 1) {
    for (let x = destination.x - 1; x <= destination.x + 1; x += 1) {
      if (!inBounds(x, y)) continue;
      visible.add(keyOf(x, y));
    }
  }
  state.players
    .filter(player => player.alive && !player.reached)
    .forEach(player => {
      const origin = parseKey(player.positionKey);
      for (let y = origin.y - 1; y <= origin.y + 1; y += 1) {
        for (let x = origin.x - 1; x <= origin.x + 1; x += 1) {
          if (!inBounds(x, y)) continue;
          visible.add(keyOf(x, y));
        }
      }
    });
  return visible;
}

function drawSoftFog(ctx, px, py) {
  drawRect(ctx, px, py, TILE_SIZE, TILE_SIZE, "rgba(2,6,23,0.38)");
}

function drawRect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

function tileNoise(px, py, seed = 0) {
  const x = Math.floor(px / TILE_SIZE);
  const y = Math.floor(py / TILE_SIZE);
  return Math.abs((x * 928371 + y * 523287 + seed * 193) % 997);
}

function drawGrass(ctx, px, py) {
  const n = tileNoise(px, py, 1);
  drawRect(ctx, px, py, TILE_SIZE, TILE_SIZE, "#3a6b2f");
  drawRect(ctx, px + 1, py + 2, TILE_SIZE - 2, TILE_SIZE - 3, "#467c38");
  drawRect(ctx, px + 3, py + 4, 6, 5, n % 2 === 0 ? "#528a40" : "#32632a");
  drawRect(ctx, px + 12, py + 3, 8, 4, "#5b9648");
  drawRect(ctx, px + 20, py + 8, 6, 5, "#2e5d27");
  drawRect(ctx, px + 6, py + 13, 4, 10, "#5b9648");
  drawRect(ctx, px + 11, py + 18, 7, 5, "#2e5d27");
  drawRect(ctx, px + 21, py + 20, 4, 4, "#5b9648");
  drawRect(ctx, px + 4, py + 24, 10, 2, "rgba(20,45,18,0.25)");
  drawRect(ctx, px + 18, py + 25, 8, 1, "rgba(20,45,18,0.25)");
}

function drawForest(ctx, px, py, role = "single") {
  if (role === "h-member" || role === "v-member") return;
  if (role === "h-root") {
    drawRect(ctx, px, py, TILE_SIZE * 2, TILE_SIZE, "#3a6b2f");
    drawRect(ctx, px + 1, py + 2, TILE_SIZE * 2 - 2, TILE_SIZE - 3, "#467c38");
    drawRect(ctx, px + 6, py + 6, 12, 7, "#5b9648");
    drawRect(ctx, px + 22, py + 10, 10, 6, "#2e5d27");
    drawRect(ctx, px + 38, py + 7, 12, 7, "#5b9648");
    drawRect(ctx, px + 52, py + 14, 8, 6, "#2e5d27");
  } else if (role === "v-root") {
    drawRect(ctx, px, py, TILE_SIZE, TILE_SIZE * 2, "#3a6b2f");
    drawRect(ctx, px + 1, py + 2, TILE_SIZE - 2, TILE_SIZE * 2 - 3, "#467c38");
    drawRect(ctx, px + 4, py + 8, 8, 10, "#5b9648");
    drawRect(ctx, px + 18, py + 12, 7, 7, "#2e5d27");
    drawRect(ctx, px + 8, py + 34, 10, 9, "#5b9648");
    drawRect(ctx, px + 20, py + 48, 6, 7, "#2e5d27");
  } else {
    drawGrass(ctx, px, py);
  }
  const n = tileNoise(px, py, 2);
  if (role === "h-root") {
    drawRect(ctx, px + 19, py + 18, 6, 10, "#5b371a");
    drawRect(ctx, px + 39, py + 18, 6, 10, "#5b371a");
    drawRect(ctx, px + 6, py + 10, 24, 10, "#1e4f2a");
    drawRect(ctx, px + 30, py + 11, 26, 9, "#1e4f2a");
    drawRect(ctx, px + 4, py + 3, 27, 8, "#245f30");
    drawRect(ctx, px + 29, py + 5, 29, 8, "#245f30");
    drawRect(ctx, px + 8, py -3, 19, 8, "#2f7b3a");
    drawRect(ctx, px + 34, py -1, 20, 7, "#2f7b3a");
    drawRect(ctx, px + 12, py -8, 12, 5, "#4f9a50");
    drawRect(ctx, px + 39, py -5, 11, 4, "#4f9a50");
    drawRect(ctx, px + 26, py + 7, 10, 6, "#2f7b3a");
    drawRect(ctx, px + 12, py + 21, 6, 3, "#184623");
    drawRect(ctx, px + 46, py + 21, 6, 3, "#184623");
    if (n % 3 === 0) drawRect(ctx, px + 11, py + 13, 4, 3, "#6aa85f");
    if (n % 5 === 0) drawRect(ctx, px + 47, py + 8, 4, 3, "#6aa85f");
    return;
  }
  if (role === "v-root") {
    drawRect(ctx, px + 13, py + 20, 5, 12, "#5b371a");
    drawRect(ctx, px + 12, py + 16, 8, 10, "#5b371a");
    drawRect(ctx, px + 7, py + 7, 18, 10, "#1e4f2a");
    drawRect(ctx, px + 5, py + 1, 22, 8, "#245f30");
    drawRect(ctx, px + 8, py -4, 16, 7, "#2f7b3a");
    drawRect(ctx, px + 10, py -7, 12, 5, "#4f9a50");
    drawRect(ctx, px + 8, py + 23, 16, 11, "#1e4f2a");
    drawRect(ctx, px + 6, py + 19, 20, 8, "#245f30");
    drawRect(ctx, px + 9, py + 16, 14, 7, "#2f7b3a");
    drawRect(ctx, px + 11, py + 13, 10, 5, "#4f9a50");
    drawRect(ctx, px + 12, py + 10, 8, 4, "#3a6b2f");
    drawRect(ctx, px + 8, py + 37, 3, 3, "#184623");
    drawRect(ctx, px + 20, py + 36, 3, 3, "#184623");
    if (n % 3 === 0) drawRect(ctx, px + 6, py + 12, 3, 3, "#6aa85f");
    if (n % 5 === 0) drawRect(ctx, px + 21, py + 29, 3, 3, "#6aa85f");
    return;
  }
  if (n % 2 === 0) {
    drawRect(ctx, px + 13, py + 16, 5, 11, "#5b371a");
    drawRect(ctx, px + 12, py + 13, 7, 6, "#6b4423");
    drawRect(ctx, px + 7, py + 9, 18, 10, "#1e4f2a");
    drawRect(ctx, px + 5, py + 4, 22, 8, "#245f30");
    drawRect(ctx, px + 8, py, 16, 7, "#2f7b3a");
    drawRect(ctx, px + 10, py -3, 12, 4, "#4f9a50");
    drawRect(ctx, px + 8, py + 21, 3, 3, "#184623");
    drawRect(ctx, px + 20, py + 20, 3, 3, "#184623");
    if (n % 3 === 0) drawRect(ctx, px + 6, py + 12, 3, 3, "#6aa85f");
    if (n % 5 === 0) drawRect(ctx, px + 22, py + 8, 3, 3, "#6aa85f");
    return;
  }
  drawRect(ctx, px + 14, py + 14, 4, 13, "#5b371a");
  drawRect(ctx, px + 13, py + 11, 6, 5, "#6b4423");
  drawRect(ctx, px + 11, py + 8, 10, 5, "#1e4f2a");
  drawRect(ctx, px + 10, py + 3, 12, 6, "#245f30");
  drawRect(ctx, px + 8, py -2, 16, 6, "#2f7b3a");
  drawRect(ctx, px + 11, py -7, 10, 6, "#4f9a50");
  drawRect(ctx, px + 13, py -12, 6, 6, "#6aa85f");
  drawRect(ctx, px + 10, py + 20, 2, 2, "#184623");
  drawRect(ctx, px + 20, py + 19, 2, 2, "#184623");
  if (n % 3 === 0) drawRect(ctx, px + 9, py + 5, 2, 2, "#6aa85f");
  if (n % 5 === 0) drawRect(ctx, px + 21, py + 3, 2, 2, "#86efac");
}

function drawWater(ctx, px, py) {
  const phase = tileNoise(px, py, Math.floor(Date.now() / 240));
  drawRect(ctx, px, py, TILE_SIZE, TILE_SIZE, "#1d4ed8");
  drawRect(ctx, px + 1, py + 2, TILE_SIZE - 2, TILE_SIZE - 4, "#2563eb");
  drawRect(ctx, px + 3, py + 6, 10, 2, "#7dd3fc");
  drawRect(ctx, px + 16, py + 9, 9, 2, "#93c5fd");
  drawRect(ctx, px + 7, py + 14, 14, 2, "#60a5fa");
  drawRect(ctx, px + 5 + (phase % 3), py + 20, 11, 2, "#bfdbfe");
  drawRect(ctx, px + 18 - (phase % 2), py + 24, 7, 1, "#dbeafe");
  drawRect(ctx, px, py + 28, TILE_SIZE, 4, "rgba(15,23,42,0.18)");
}

function drawMountain(ctx, px, py) {
  const n = tileNoise(px, py, 3);
  drawRect(ctx, px, py, TILE_SIZE, TILE_SIZE, "#667085");
  drawRect(ctx, px + 2, py + 18, 10, 10, "#4b5563");
  drawRect(ctx, px + 9, py + 10, 12, 16, "#7b8494");
  drawRect(ctx, px + 18, py + 14, 9, 12, "#9299a6");
  drawRect(ctx, px + 14, py + 6, 8, 6, "#cbd5e1");
  drawRect(ctx, px + 16, py + 8, 4, 2, "#f8fafc");
  drawRect(ctx, px + 6, py + 20, 4, 4, "#3f4855");
  drawRect(ctx, px + 21, py + 19, 3, 5, "#5a6270");
  if (n % 2 === 0) drawRect(ctx, px + 11, py + 16, 3, 2, "#d1d5db");
  if (n % 4 === 0) drawRect(ctx, px + 19, py + 11, 2, 2, "#e5e7eb");
}

function drawRockDecoration(ctx, px, py, role) {
  if (role === "rock-h-member" || role === "rock-v-member") return;
  if (role === "rock-h-root") {
    drawRect(ctx, px + 8, py + 22, 48, 8, "rgba(15,23,42,0.24)");
    drawRect(ctx, px + 10, py + 12, 44, 14, "#4b5563");
    drawRect(ctx, px + 12, py + 6, 40, 10, "#6b7280");
    drawRect(ctx, px + 18, py -1, 28, 9, "#9ca3af");
    drawRect(ctx, px + 24, py -6, 16, 6, "#cbd5e1");
    drawRect(ctx, px + 15, py + 15, 8, 5, "#9ca3af");
    drawRect(ctx, px + 40, py + 14, 7, 5, "#6b7280");
    drawRect(ctx, px + 21, py + 8, 6, 3, "#e5e7eb");
    drawRect(ctx, px + 33, py + 4, 7, 3, "#f3f4f6");
    drawRect(ctx, px + 29, py + 16, 5, 6, "#374151");
    drawRect(ctx, px + 31, py + 19, 2, 5, "#1f2937");
    return;
  }
  if (role === "rock-v-root") {
    drawRect(ctx, px + 4, py + 50, 23, 6, "rgba(15,23,42,0.22)");
    drawRect(ctx, px + 6, py + 32, 19, 20, "#4b5563");
    drawRect(ctx, px + 7, py + 17, 17, 17, "#6b7280");
    drawRect(ctx, px + 9, py + 5, 13, 14, "#9ca3af");
    drawRect(ctx, px + 11, py -2, 9, 8, "#cbd5e1");
    drawRect(ctx, px + 12, py + 11, 5, 3, "#f3f4f6");
    drawRect(ctx, px + 9, py + 38, 4, 8, "#374151");
    drawRect(ctx, px + 18, py + 28, 4, 7, "#6b7280");
    drawRect(ctx, px + 14, py + 46, 2, 5, "#1f2937");
    return;
  }
  drawRect(ctx, px + 8, py + 22, 14, 5, "rgba(15,23,42,0.22)");
  drawRect(ctx, px + 9, py + 12, 13, 11, "#6b7280");
  drawRect(ctx, px + 11, py + 8, 9, 6, "#9ca3af");
  drawRect(ctx, px + 13, py + 11, 4, 2, "#e5e7eb");
  drawRect(ctx, px + 7, py + 18, 5, 3, "#4b5563");
}

function drawSignDecoration(ctx, px, py, role) {
  if (role === "sign-pair-member") return;
  if (role === "sign-pair-root") {
    drawRect(ctx, px + 8, py + 24, 4, 5, "#4b2e12");
    drawRect(ctx, px + 20, py + 24, 4, 5, "#4b2e12");
    drawRect(ctx, px + 35, py + 24, 4, 5, "#4b2e12");
    drawRect(ctx, px + 47, py + 24, 4, 5, "#4b2e12");
    drawRect(ctx, px + 5, py + 10, 22, 10, "#8b5a2b");
    drawRect(ctx, px + 7, py + 12, 18, 6, "#c08a45");
    drawRect(ctx, px + 33, py + 8, 21, 11, "#8b5a2b");
    drawRect(ctx, px + 35, py + 10, 17, 7, "#c08a45");
    drawRect(ctx, px + 11, py + 13, 10, 1, "#5b371a");
    drawRect(ctx, px + 39, py + 11, 9, 1, "#5b371a");
    return;
  }
  const leftFacing = role === "sign-left";
  drawRect(ctx, px + 14, py + 19, 4, 10, "#4b2e12");
  drawRect(ctx, px + 8, py + 8, 16, 9, "#8b5a2b");
  drawRect(ctx, px + 10, py + 10, 12, 5, "#c08a45");
  if (leftFacing) {
    drawRect(ctx, px + 6, py + 11, 4, 3, "#8b5a2b");
  } else {
    drawRect(ctx, px + 22, py + 11, 4, 3, "#8b5a2b");
  }
  drawRect(ctx, px + 12, py + 11, 8, 1, "#5b371a");
}

function drawWellDecoration(ctx, px, py, role) {
  if (role !== "well-root") return;
  drawRect(ctx, px + 8, py + 17, 48, 12, "rgba(15,23,42,0.16)");
  drawRect(ctx, px + 10, py + 15, 44, 34, "#6b4f31");
  drawRect(ctx, px + 12, py + 17, 40, 30, "#8f6a41");
  drawRect(ctx, px + 16, py + 21, 32, 22, "#2f4f66");
  drawRect(ctx, px + 18, py + 23, 28, 18, "#3b82c4");
  drawRect(ctx, px + 22, py + 25, 20, 5, "#7dd3fc");
  drawRect(ctx, px + 17, py + 10, 4, 12, "#5b371a");
  drawRect(ctx, px + 43, py + 10, 4, 12, "#5b371a");
  drawRect(ctx, px + 14, py + 8, 36, 4, "#4b2e12");
  drawRect(ctx, px + 24, py + 4, 16, 4, "#73502a");
  drawRect(ctx, px + 21, py + 1, 22, 3, "#8f6a41");
  drawRect(ctx, px + 28, py + 26, 8, 14, "#a9723f");
}

function drawLogDecoration(ctx, px, py, role) {
  if (role !== "log-root") return;
  drawRect(ctx, px + 6, py + 21, 52, 7, "rgba(15,23,42,0.16)");
  drawRect(ctx, px + 7, py + 15, 50, 9, "#5b371a");
  drawRect(ctx, px + 10, py + 13, 44, 8, "#7a4b21");
  drawRect(ctx, px + 14, py + 11, 36, 5, "#8b5a2b");
  drawRect(ctx, px + 7, py + 14, 4, 10, "#c08a45");
  drawRect(ctx, px + 53, py + 14, 4, 10, "#c08a45");
  drawRect(ctx, px + 9, py + 16, 2, 6, "#8b5a2b");
  drawRect(ctx, px + 55, py + 16, 2, 6, "#8b5a2b");
  drawRect(ctx, px + 18, py + 14, 2, 8, "#5b371a");
  drawRect(ctx, px + 28, py + 15, 2, 7, "#5b371a");
  drawRect(ctx, px + 39, py + 14, 2, 8, "#5b371a");
  drawRect(ctx, px + 22, py + 12, 4, 2, "#6b4423");
  drawRect(ctx, px + 43, py + 12, 4, 2, "#6b4423");
}

function drawHouseDecoration(ctx, px, py, role) {
  if (!role || role.endsWith("member")) return;
  const variant = role.includes("house-2") ? 2 : role.includes("house-3") ? 3 : 1;
  const roofMain = variant === 1 ? "#4b2a21" : variant === 2 ? "#3f3124" : "#493327";
  const roofLight = variant === 1 ? "#6a3d2f" : variant === 2 ? "#5a4733" : "#6b4b37";
  const wallMain = variant === 1 ? "#6d5942" : variant === 2 ? "#5f4b39" : "#735c46";
  const wallLight = variant === 1 ? "#8c7558" : variant === 2 ? "#7c6650" : "#91745a";
  const wood = variant === 2 ? "#3f2816" : "#4b2e12";
  const window = variant === 3 ? "#7f1d1d" : "#f1c27d";
  drawRect(ctx, px + 6, py + 24, 52, 7, "rgba(15,23,42,0.18)");
  drawRect(ctx, px + 14, py -4, 36, 9, roofMain);
  drawRect(ctx, px + 10, py + 4, 44, 8, roofLight);
  drawRect(ctx, px + 6, py + 10, 52, 8, roofMain);
  drawRect(ctx, px + 8, py + 18, 48, 20, wallMain);
  drawRect(ctx, px + 11, py + 20, 42, 16, wallLight);
  drawRect(ctx, px + 17, py + 18, 4, 19, wood);
  drawRect(ctx, px + 30, py + 18, 4, 19, wood);
  drawRect(ctx, px + 43, py + 18, 4, 19, wood);
  drawRect(ctx, px + 11, py + 38, 42, 8, wallMain);
  drawRect(ctx, px + 27, py + 29, 10, 17, wood);
  drawRect(ctx, px + 29, py + 31, 6, 13, "#7a4b21");
  drawRect(ctx, px + 14, py + 24, 8, 8, window);
  drawRect(ctx, px + 16, py + 26, 4, 4, "#dbeafe");
  drawRect(ctx, px + 42, py + 24, 8, 8, window);
  drawRect(ctx, px + 44, py + 26, 4, 4, "#dbeafe");
  drawRect(ctx, px + 24, py + 0, 4, 10, wood);
  drawRect(ctx, px + 23, py -8, 6, 5, "#7c8798");
  if (variant === 1) {
    drawRect(ctx, px + 9, py + 14, 46, 2, "#926d47");
    drawRect(ctx, px + 18, py + 7, 8, 3, "#2b1b12");
    drawRect(ctx, px + 39, py + 21, 10, 12, "#24150d");
    drawRect(ctx, px + 42, py + 23, 4, 8, "#7f1d1d");
    drawRect(ctx, px + 13, py + 32, 8, 2, "#3f2816");
  } else if (variant === 2) {
    drawRect(ctx, px + 12, py + 14, 40, 2, "#4b2e12");
    drawRect(ctx, px + 35, py + 6, 11, 3, "#2b1b12");
    drawRect(ctx, px + 12, py + 22, 10, 10, "#24150d");
    drawRect(ctx, px + 14, py + 24, 6, 6, "#7f1d1d");
    drawRect(ctx, px + 40, py + 34, 9, 3, "#3f2816");
    drawRect(ctx, px + 46, py + 36, 3, 4, "#5b371a");
  } else {
    drawRect(ctx, px + 12, py + 14, 40, 2, "#8b6b48");
    drawRect(ctx, px + 18, py + 4, 20, 3, "#2b1b12");
    drawRect(ctx, px + 28, py + 21, 8, 6, "#24150d");
    drawRect(ctx, px + 29, py + 22, 6, 4, "#7f1d1d");
    drawRect(ctx, px + 14, py + 35, 11, 2, "#3f2816");
    drawRect(ctx, px + 43, py + 17, 5, 4, "#24150d");
  }
  drawRect(ctx, px + 17, py + 41, 28, 2, "rgba(15,23,42,0.18)");
}

function drawCabinDecoration(ctx, px, py, role) {
  if (!role || role.endsWith("member")) return;
  const variant = role.includes("cabin-2") ? 2 : role.includes("cabin-3") ? 3 : 1;
  const roof = variant === 1 ? "#3f2818" : variant === 2 ? "#342318" : "#46301d";
  const roofLight = variant === 1 ? "#5b3b24" : variant === 2 ? "#4b3120" : "#614128";
  const wall = variant === 1 ? "#5a3a22" : variant === 2 ? "#4f331e" : "#664226";
  const wallLight = variant === 1 ? "#765136" : variant === 2 ? "#68472d" : "#7d5635";
  drawRect(ctx, px + 6, py + 26, 52, 7, "rgba(15,23,42,0.18)");
  drawRect(ctx, px + 16, py -8, 34, 10, roof);
  drawRect(ctx, px + 12, py + 0, 42, 9, roofLight);
  drawRect(ctx, px + 7, py + 8, 52, 9, roof);
  drawRect(ctx, px + 43, py -2, 6, 5, "rgba(15,23,42,0.35)");
  drawRect(ctx, px + 14, py + 3, 4, 3, "rgba(15,23,42,0.3)");
  drawRect(ctx, px + 9, py + 16, 48, 30, wall);
  drawRect(ctx, px + 12, py + 18, 42, 26, wallLight);
  drawRect(ctx, px + 12, py + 19, 42, 2, "#4b2e12");
  drawRect(ctx, px + 12, py + 24, 42, 2, "#4b2e12");
  drawRect(ctx, px + 12, py + 29, 42, 2, "#4b2e12");
  drawRect(ctx, px + 12, py + 34, 42, 2, "#4b2e12");
  drawRect(ctx, px + 12, py + 39, 42, 2, "#4b2e12");
  drawRect(ctx, px + 29, py + 27, 10, 19, "#4b2e12");
  drawRect(ctx, px + 31, py + 29, 6, 15, "#6b4423");
  drawRect(ctx, px + 15, py + 24, 8, 8, "#2b1b12");
  drawRect(ctx, px + 14, py + 25, 10, 2, "#8b5a2b");
  drawRect(ctx, px + 16, py + 29, 8, 2, "#5b371a");
  drawRect(ctx, px + 43, py + 24, 8, 8, "#2b1b12");
  drawRect(ctx, px + 42, py + 26, 10, 2, "#8b5a2b");
  drawRect(ctx, px + 44, py + 29, 7, 2, "#5b371a");
  drawRect(ctx, px + 24, py + 2, 5, 15, "#4b2e12");
  drawRect(ctx, px + 23, py -6, 7, 8, "#7c8798");
  if (variant === 1) {
    drawRect(ctx, px + 19, py + 11, 6, 4, "#2b1b12");
    drawRect(ctx, px + 39, py + 13, 6, 3, "#2b1b12");
    drawRect(ctx, px + 41, py + 36, 8, 3, "#3f2816");
    drawRect(ctx, px + 13, py + 41, 7, 2, "#2b1b12");
  } else if (variant === 2) {
    drawRect(ctx, px + 14, py + 10, 8, 4, "#2b1b12");
    drawRect(ctx, px + 41, py + 9, 7, 5, "#2b1b12");
    drawRect(ctx, px + 47, py + 36, 4, 6, "#8b5a2b");
    drawRect(ctx, px + 34, py + 18, 3, 23, "#3a2414");
    drawRect(ctx, px + 10, py + 33, 7, 2, "#2b1b12");
  } else {
    drawRect(ctx, px + 18, py + 11, 20, 3, "#2b1b12");
    drawRect(ctx, px + 42, py + 34, 7, 3, "#2b1b12");
    drawRect(ctx, px + 15, py + 41, 8, 3, "#8b5a2b");
    drawRect(ctx, px + 25, py + 6, 12, 2, "#24150d");
    drawRect(ctx, px + 45, py + 20, 4, 5, "#7f1d1d");
  }
  drawRect(ctx, px + 18, py + 44, 24, 2, "rgba(15,23,42,0.22)");
}

function drawRoad(ctx, px, py, x, y) {
  drawRect(ctx, px, py, TILE_SIZE, TILE_SIZE, "#8b5a2b");
  drawRect(ctx, px + 2, py + 2, TILE_SIZE - 4, TILE_SIZE - 4, "#a9723f");
  drawRect(ctx, px + 5, py + 6, 4, 3, "#8b5a2b");
  drawRect(ctx, px + 18, py + 10, 5, 3, "#8b5a2b");
  drawRect(ctx, px + 11, py + 20, 4, 3, "#8b5a2b");
  DIRECTIONS.forEach(direction => {
    const neighborKey = keyOf(x + direction.dx, y + direction.dy);
    if (!state.board.walkable.has(neighborKey)) return;
    if (direction.id === "up") drawRect(ctx, px + 2, py, TILE_SIZE - 4, 8, "#a9723f");
    if (direction.id === "down") drawRect(ctx, px + 2, py + 24, TILE_SIZE - 4, 8, "#a9723f");
    if (direction.id === "left") drawRect(ctx, px, py + 2, 8, TILE_SIZE - 4, "#a9723f");
    if (direction.id === "right") drawRect(ctx, px + 24, py + 2, 8, TILE_SIZE - 4, "#a9723f");
  });
}

function drawScorchedGround(ctx, px, py) {
  drawRect(ctx, px + 6, py + 19, 20, 7, "rgba(15,23,42,0.34)");
  drawRect(ctx, px + 8, py + 20, 16, 5, "rgba(0,0,0,0.28)");
  drawRect(ctx, px + 11, py + 18, 10, 2, "rgba(71,85,105,0.22)");
}

function drawMushroom(ctx, px, py, growingUntil = 0) {
  const now = Date.now();
  const growth = growingUntil > now
    ? Math.max(0.2, Math.min(1, 1 - ((growingUntil - now) / 1500)))
    : 1;
  const stemH = Math.max(2, Math.round(7 * growth));
  const capH = Math.max(3, Math.round(8 * growth));
  const capW = Math.max(5, Math.round(15 * growth));
  const capX = px + 16 - Math.floor(capW / 2);
  const capY = py + 20 - stemH - capH;
  drawRect(ctx, px + 14, py + 20 - stemH, 4, stemH + 1, "#f8fafc");
  drawRect(ctx, px + 13, py + 20 - stemH + 1, 6, Math.max(2, stemH - 1), "#e5e7eb");
  drawRect(ctx, capX, capY + 2, capW, capH - 2, "#991b1b");
  drawRect(ctx, capX + 1, capY + 1, Math.max(3, capW - 2), capH - 1, "#dc2626");
  drawRect(ctx, capX + 2, capY, Math.max(2, capW - 4), Math.max(2, capH - 3), "#ef4444");
  drawRect(ctx, capX + 2, capY + 2, 2, 2, "#fef2f2");
  drawRect(ctx, capX + capW - 4, capY + 2, 2, 2, "#fef2f2");
  drawRect(ctx, capX + Math.floor(capW / 2) - 1, capY + 3, 2, 2, "#fee2e2");
  drawRect(ctx, capX + 4, capY + 4, 2, 2, "#fee2e2");
  drawRect(ctx, px + 10, py + 24, 12, 2, "rgba(15,23,42,0.22)");

  if (growth >= 0.95) {
    const frame = Math.floor(now / 180) % 4;
    const sparkleFrames = [
      [
        { x: capX - 3, y: capY + 2, c: "#fde68a" },
        { x: capX + capW + 1, y: capY + 5, c: "#fef3c7" },
        { x: px + 15, y: capY - 3, c: "#fef08a" }
      ],
      [
        { x: capX - 1, y: capY + 1, c: "#fef3c7" },
        { x: capX + capW + 2, y: capY + 3, c: "#fde68a" },
        { x: px + 19, y: capY - 2, c: "#fef08a" }
      ],
      [
        { x: capX - 2, y: capY + 4, c: "#fef08a" },
        { x: capX + capW, y: capY + 1, c: "#fef3c7" },
        { x: px + 17, y: capY - 4, c: "#fde68a" }
      ],
      [
        { x: capX - 1, y: capY + 2, c: "#fde68a" },
        { x: capX + capW + 1, y: capY + 4, c: "#fef08a" },
        { x: px + 16, y: capY - 1, c: "#fef3c7" }
      ]
    ];
    sparkleFrames[frame].forEach(sparkle => {
      drawRect(ctx, sparkle.x, sparkle.y + 1, 2, 4, "rgba(255,244,180,0.35)");
      drawRect(ctx, sparkle.x - 1, sparkle.y + 2, 4, 2, sparkle.c);
      drawRect(ctx, sparkle.x, sparkle.y, 2, 6, sparkle.c);
    });
  }
}

function drawMonster(ctx, px, py, type, breathY = 0) {
  const bridge = Math.max(0, -breathY);
  if (type === "slime") {
    drawRect(ctx, px + 9, py + 13 + breathY, 14, 8, "#14532d");
    drawRect(ctx, px + 11, py + 10 + breathY, 10, 4, "#22c55e");
    drawRect(ctx, px + 8, py + 15 + breathY, 16, 7, "#16a34a");
    if (bridge) drawRect(ctx, px + 10, py + 22 + breathY, 12, bridge, "#16a34a");
    drawRect(ctx, px + 10, py + 22, 2, 2, "#166534");
    drawRect(ctx, px + 20, py + 22, 2, 2, "#166534");
    drawRect(ctx, px + 11, py + 14 + breathY, 3, 2, "#7f1d1d");
    drawRect(ctx, px + 18, py + 14 + breathY, 3, 2, "#7f1d1d");
    drawRect(ctx, px + 13, py + 18 + breathY, 6, 2, "#052e16");
    drawRect(ctx, px + 12, py + 19 + breathY, 8, 1, "#dc2626");
    return;
  }

  if (type === "bat") {
    drawRect(ctx, px + 6, py + 12 + breathY, 7, 4, "#1e1b4b");
    drawRect(ctx, px + 19, py + 12 + breathY, 7, 4, "#1e1b4b");
    drawRect(ctx, px + 8, py + 10 + breathY, 5, 3, "#312e81");
    drawRect(ctx, px + 19, py + 10 + breathY, 5, 3, "#312e81");
    drawRect(ctx, px + 12, py + 11 + breathY, 8, 8, "#4c1d95");
    if (bridge) drawRect(ctx, px + 12, py + 19 + breathY, 8, bridge, "#4c1d95");
    drawRect(ctx, px + 11, py + 19, 10, 2, "#2e1065");
    drawRect(ctx, px + 12, py + 9 + breathY, 2, 3, "#111827");
    drawRect(ctx, px + 18, py + 9 + breathY, 2, 3, "#111827");
    drawRect(ctx, px + 13, py + 13 + breathY, 2, 2, "#ef4444");
    drawRect(ctx, px + 17, py + 13 + breathY, 2, 2, "#ef4444");
    drawRect(ctx, px + 14, py + 17 + breathY, 1, 2, "#f8fafc");
    drawRect(ctx, px + 17, py + 17 + breathY, 1, 2, "#f8fafc");
    return;
  }

  if (type === "ogre") {
    drawRect(ctx, px + 9, py + 7 + breathY, 14, 6, "#7f1d1d");
    drawRect(ctx, px + 8, py + 13 + breathY, 16, 10, "#b91c1c");
    if (bridge) drawRect(ctx, px + 10, py + 23 + breathY, 12, bridge, "#b91c1c");
    drawRect(ctx, px + 10, py + 23, 3, 4, "#450a0a");
    drawRect(ctx, px + 19, py + 23, 3, 4, "#450a0a");
    drawRect(ctx, px + 7, py + 14 + breathY, 2, 8, "#7f1d1d");
    drawRect(ctx, px + 23, py + 14 + breathY, 2, 8, "#7f1d1d");
    drawRect(ctx, px + 10, py + 6 + breathY, 3, 2, "#f8fafc");
    drawRect(ctx, px + 19, py + 6 + breathY, 3, 2, "#f8fafc");
    drawRect(ctx, px + 11, py + 14 + breathY, 3, 3, "#111827");
    drawRect(ctx, px + 18, py + 14 + breathY, 3, 3, "#111827");
    drawRect(ctx, px + 13, py + 18 + breathY, 6, 2, "#111827");
    drawRect(ctx, px + 12, py + 20 + breathY, 8, 2, "#fbbf24");
    return;
  }

  if (type === "ghost") {
    drawRect(ctx, px + 10, py + 8 + breathY, 12, 4, "#94a3b8");
    drawRect(ctx, px + 8, py + 12 + breathY, 16, 10, "#e2e8f0");
    if (bridge) drawRect(ctx, px + 10, py + 22 + breathY, 12, bridge, "#e2e8f0");
    drawRect(ctx, px + 10, py + 22, 3, 3, "#cbd5e1");
    drawRect(ctx, px + 15, py + 21, 3, 4, "#cbd5e1");
    drawRect(ctx, px + 20, py + 22, 3, 3, "#cbd5e1");
    drawRect(ctx, px + 11, py + 13 + breathY, 3, 3, "#111827");
    drawRect(ctx, px + 18, py + 13 + breathY, 3, 3, "#111827");
    drawRect(ctx, px + 12, py + 18 + breathY, 8, 2, "#94a3b8");
    drawRect(ctx, px + 13, py + 19 + breathY, 6, 1, "#ef4444");
    return;
  }

  if (type === "spider") {
    drawRect(ctx, px + 11, py + 11 + breathY, 10, 10, "#111827");
    drawRect(ctx, px + 13, py + 8 + breathY, 6, 4, "#1f2937");
    drawRect(ctx, px + 6, py + 10 + breathY, 5, 2, "#0f172a");
    drawRect(ctx, px + 21, py + 10 + breathY, 5, 2, "#0f172a");
    drawRect(ctx, px + 5, py + 15 + breathY, 6, 2, "#0f172a");
    drawRect(ctx, px + 21, py + 15 + breathY, 6, 2, "#0f172a");
    if (bridge) drawRect(ctx, px + 12, py + 21 + breathY, 8, bridge, "#111827");
    drawRect(ctx, px + 7, py + 21, 5, 2, "#0f172a");
    drawRect(ctx, px + 20, py + 21, 5, 2, "#0f172a");
    drawRect(ctx, px + 13, py + 13 + breathY, 2, 2, "#ef4444");
    drawRect(ctx, px + 17, py + 13 + breathY, 2, 2, "#ef4444");
    drawRect(ctx, px + 14, py + 18 + breathY, 4, 2, "#7f1d1d");
    return;
  }

  drawRect(ctx, px + 9, py + 10 + breathY, 14, 12, "#7f1d1d");
  drawRect(ctx, px + 11, py + 8 + breathY, 10, 4, "#b91c1c");
  if (bridge) drawRect(ctx, px + 12, py + 22 + breathY, 8, bridge, "#7f1d1d");
  drawRect(ctx, px + 12, py + 13 + breathY, 3, 3, "#f8fafc");
  drawRect(ctx, px + 17, py + 13 + breathY, 3, 3, "#f8fafc");
  drawRect(ctx, px + 13, py + 18 + breathY, 6, 2, "#111827");
}

function drawWizard(ctx, px, py, breathY = 0) {
  const bridge = Math.max(0, -breathY);
  drawRect(ctx, px + 14, py + 3 + breathY, 3, 2, "#fef3c7");
  drawRect(ctx, px + 11, py + 5 + breathY, 9, 3, "#1e1b4b");
  drawRect(ctx, px + 9, py + 8 + breathY, 13, 2, "#312e81");
  drawRect(ctx, px + 8, py + 10 + breathY, 15, 3, "#6d28d9");
  drawRect(ctx, px + 12, py + 10 + breathY, 7, 5, "#f1d0b5");
  drawRect(ctx, px + 11, py + 15 + breathY, 9, 5, "#f8fafc");
  drawRect(ctx, px + 10, py + 20 + breathY, 11, 3, "#e5e7eb");
  drawRect(ctx, px + 9, py + 15 + breathY, 13, 9, "#7c3aed");
  drawRect(ctx, px + 8, py + 24 + breathY, 15, 2, "#6d28d9");
  drawRect(ctx, px + 7, py + 26 + breathY, 17, 2, "#4c1d95");
  if (bridge) drawRect(ctx, px + 11, py + 28 + breathY, 10, bridge, "#4c1d95");
  drawRect(ctx, px + 10, py + 28, 4, 2, "#312e81");
  drawRect(ctx, px + 18, py + 28, 4, 2, "#312e81");
  drawRect(ctx, px + 12, py + 12 + breathY, 2, 2, "#111827");
  drawRect(ctx, px + 17, py + 12 + breathY, 2, 2, "#111827");
  drawRect(ctx, px + 10, py + 17 + breathY, 2, 5, "#e5e7eb");
  drawRect(ctx, px + 20, py + 8 + breathY, 2, 17, "#78350f");
  drawRect(ctx, px + 18, py + 6 + breathY, 6, 3, "#67e8f9");
  drawRect(ctx, px + 21, py + 4 + breathY, 2, 2, "#f5d0fe");
  drawRect(ctx, px + 18, py + 18 + breathY, 2, 2, "#c4b5fd");
  drawRect(ctx, px + 13, py + 6 + breathY, 1, 2, "#fef3c7");
  drawRect(ctx, px + 18, py + 7 + breathY, 1, 1, "#fef3c7");
}

function clampPercent(value) {
  return Math.max(0, Math.min(100, value));
}

function healthFillWidth(health) {
  return Math.round((18 * Math.max(0, Math.min(MAX_HEALTH, health))) / MAX_HEALTH);
}

function renderHealthBarsMarkup(health, prefix) {
  const baseHealth = Math.min(MAX_HEALTH, Math.max(0, health));
  const overflowHealth = Math.max(0, health - MAX_HEALTH);
  const stackClass = prefix === "party" ? "party-bar-stack" : "bar-stack";
  const barClass = prefix === "party" ? "party-bar" : "bar";
  const fillClass = prefix === "party" ? "party-bar-fill" : "bar-fill";

  return `
    <div class="${stackClass}">
      ${overflowHealth > 0 ? `<div class="${barClass}"><div class="${fillClass} over" style="width:${clampPercent((overflowHealth / MAX_HEALTH) * 100)}%"></div></div>` : ""}
      <div class="${barClass}"><div class="${fillClass}" style="width:${clampPercent((baseHealth / MAX_HEALTH) * 100)}%"></div></div>
    </div>
  `;
}

function renderManaBarMarkup(movesRemaining, prefix) {
  const barClass = prefix === "party" ? "party-bar mana-bar" : "bar mana-bar";
  const fillClass = prefix === "party" ? "party-bar-fill mana-fill" : "bar-fill mana-fill";
  return `<div class="${barClass}"><div class="${fillClass}" style="width:${clampPercent((Math.max(0, Math.min(MAX_MOVES, movesRemaining)) / MAX_MOVES) * 100)}%"></div></div>`;
}

function drawStatusBars(ctx, px, py, health, movesRemaining) {
  const overflowHealth = Math.max(0, health - MAX_HEALTH);
  if (overflowHealth > 0) {
    drawRect(ctx, px + 6, py - 9, 20, 4, "#111827");
    drawRect(ctx, px + 7, py - 8, 18, 2, "#1f2937");
    drawRect(ctx, px + 7, py - 8, healthFillWidth(overflowHealth), 2, "#f59e0b");
  }
  drawRect(ctx, px + 6, py - 5, 20, 4, "#111827");
  drawRect(ctx, px + 7, py - 4, 18, 2, "#1f2937");
  drawRect(ctx, px + 7, py - 4, healthFillWidth(health), 2, "#ef4444");
  drawRect(ctx, px + 6, py + 1, 20, 4, "#111827");
  drawRect(ctx, px + 7, py + 2, 18, 2, "#1f2937");
  drawRect(ctx, px + 7, py + 2, moveFillWidth(movesRemaining), 2, "#38bdf8");
}

function drawShield(ctx, px, py) {
  drawRect(ctx, px + 7, py + 5, 18, 2, "rgba(253,224,71,0.82)");
  drawRect(ctx, px + 5, py + 7, 2, 16, "rgba(253,224,71,0.72)");
  drawRect(ctx, px + 25, py + 7, 2, 16, "rgba(253,224,71,0.72)");
  drawRect(ctx, px + 7, py + 23, 18, 2, "rgba(251,191,36,0.78)");

  drawRect(ctx, px + 8, py + 7, 16, 16, "rgba(250,204,21,0.16)");
  drawRect(ctx, px + 10, py + 9, 12, 12, "rgba(253,224,71,0.12)");

  drawRect(ctx, px + 11, py + 8, 4, 2, "rgba(255,255,255,0.22)");
  drawRect(ctx, px + 18, py + 10, 3, 2, "rgba(255,255,255,0.18)");

  drawRect(ctx, px + 9, py + 13, 3, 2, "rgba(245,158,11,0.20)");
  drawRect(ctx, px + 20, py + 15, 2, 3, "rgba(245,158,11,0.22)");
  drawRect(ctx, px + 13, py + 19, 4, 2, "rgba(234,179,8,0.18)");
}

function drawPrison(ctx, px, py) {
  drawRect(ctx, px + 5, py + 5, 22, 2, "rgba(203,213,225,0.85)");
  drawRect(ctx, px + 5, py + 23, 22, 2, "rgba(148,163,184,0.8)");
  drawRect(ctx, px + 5, py + 7, 2, 18, "rgba(148,163,184,0.82)");
  drawRect(ctx, px + 25, py + 7, 2, 18, "rgba(148,163,184,0.82)");
  drawRect(ctx, px + 9, py + 7, 2, 18, "rgba(226,232,240,0.78)");
  drawRect(ctx, px + 14, py + 7, 2, 18, "rgba(226,232,240,0.78)");
  drawRect(ctx, px + 19, py + 7, 2, 18, "rgba(226,232,240,0.78)");
  drawRect(ctx, px + 10, py + 3, 12, 2, "rgba(239,68,68,0.75)");
}

function drawMonsterEffect(ctx, px, py, effect) {
  const age = effect.expiresAt - Date.now();
  const bob = Math.max(0, Math.min(6, Math.floor(age / 250)));
  if (effect.type === "heart") return;
  if (effect.type === "fire") {
    const flicker = Math.floor(Date.now() / 120) % 3;
    const baseY = py + 10 + (flicker === 1 ? -1 : 0);
    drawRect(ctx, px + 9, py + 23, 14, 2, "rgba(15,23,42,0.22)");
    drawRect(ctx, px + 13, baseY + 8, 6, 10, "#7c2d12");
    drawRect(ctx, px + 11, baseY + 6, 10, 8, "#dc2626");
    drawRect(ctx, px + 10, baseY + 11, 12, 8, "#ea580c");
    drawRect(ctx, px + 12, baseY + 13, 8, 6, "#fb923c");
    drawRect(ctx, px + 14, baseY + 15, 4, 4, "#fde68a");
    if (flicker === 0) {
      drawRect(ctx, px + 12, baseY + 3, 2, 4, "#dc2626");
      drawRect(ctx, px + 18, baseY + 4, 2, 3, "#ea580c");
    }
    if (flicker === 1) {
      drawRect(ctx, px + 15, baseY + 2, 2, 5, "#dc2626");
      drawRect(ctx, px + 11, baseY + 5, 2, 3, "#fb923c");
    }
    if (flicker === 2) {
      drawRect(ctx, px + 17, baseY + 3, 2, 4, "#dc2626");
      drawRect(ctx, px + 13, baseY + 4, 2, 3, "#fb923c");
    }
    return;
  }
  if (effect.type === "sword") {
    const { x, y } = parseKey(effect.key);
    const swordTileY = Math.max(0, y - 1);
    const centerX = x * TILE_SIZE + 16;
    const centerY = swordTileY * TILE_SIZE + 24 + bob;
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(Math.PI / 4);
    drawRect(ctx, -1, -11, 2, 10, "#e5e7eb");
    drawRect(ctx, -4, -2, 8, 2, "#94a3b8");
    drawRect(ctx, -2, 0, 4, 3, "#78350f");
    ctx.restore();
  }
}

function drawBanner(ctx, px, py) {
  const phase = Math.floor(Date.now() / 220) % 4;
  const sparkleFrames = [
    [
      { x: 11, y: -13, c: "#f5d0fe" },
      { x: 20, y: -12, c: "#f5d0fe" },
      { x: 4, y: 2, c: "#c4b5fd" },
      { x: 26, y: 8, c: "#c4b5fd" }
    ],
    [
      { x: 12, y: -12, c: "#f5d0fe" },
      { x: 21, y: -10, c: "#ddd6fe" },
      { x: 5, y: 0, c: "#c4b5fd" },
      { x: 25, y: 6, c: "#e9d5ff" }
    ],
    [
      { x: 10, y: -11, c: "#ddd6fe" },
      { x: 22, y: -11, c: "#f5d0fe" },
      { x: 3, y: 6, c: "#c4b5fd" },
      { x: 27, y: 4, c: "#ddd6fe" }
    ],
    [
      { x: 13, y: -13, c: "#f5d0fe" },
      { x: 19, y: -10, c: "#e9d5ff" },
      { x: 5, y: 8, c: "#c4b5fd" },
      { x: 26, y: 5, c: "#f5d0fe" }
    ]
  ];
  drawRect(ctx, px + 5, py + 24, 22, 2, "#334155");
  drawRect(ctx, px + 7, py + 26, 18, 2, "#475569");

  drawRect(ctx, px + 9, py - 11, 14, 2, "#7c3aed");
  drawRect(ctx, px + 7, py - 9, 18, 2, "#8b5cf6");
  drawRect(ctx, px + 5, py - 7, 2, 29, "#8b5cf6");
  drawRect(ctx, px + 25, py - 7, 2, 29, "#8b5cf6");
  drawRect(ctx, px + 7, py + 22, 18, 2, "#8b5cf6");

  drawRect(ctx, px + 10, py - 9, 12, 2, "#c4b5fd");
  drawRect(ctx, px + 7, py - 7, 2, 25, "#c4b5fd");
  drawRect(ctx, px + 23, py - 7, 2, 25, "#c4b5fd");
  drawRect(ctx, px + 10, py + 20, 12, 2, "#c4b5fd");

  drawRect(ctx, px + 9, py - 7, 14, 25, "#312e81");
  drawRect(ctx, px + 11, py - 5, 10, 20, "#2563eb");
  drawRect(ctx, px + 12, py - 3, 8, 16, "#67e8f9");

  drawRect(ctx, px + 11, py - 8, 2, 2, "#e9d5ff");
  drawRect(ctx, px + 19, py - 7, 2, 2, "#e9d5ff");
  drawRect(ctx, px + 13, py + 14, 2, 2, "#a78bfa");
  drawRect(ctx, px + 18, py + 9, 2, 2, "#ddd6fe");

  sparkleFrames[phase].forEach(spark => {
    drawRect(ctx, px + spark.x, py + spark.y, 2, 2, spark.c);
  });
}

function drawCamp(ctx, px, py) {
  const x = Math.floor(px / TILE_SIZE);
  const y = Math.floor(py / TILE_SIZE);
  drawRoad(ctx, px, py, x, y);
  drawRect(ctx, px + 8, py + 8, 16, 12, "#f59e0b");
  drawRect(ctx, px + 10, py + 10, 12, 8, "#fcd34d");
}

function drawTomb(ctx, px, py) {
  drawRect(ctx, px + 11, py + 8, 10, 2, "#e5e7eb");
  drawRect(ctx, px + 9, py + 10, 14, 2, "#cbd5e1");
  drawRect(ctx, px + 8, py + 12, 16, 12, "#94a3b8");
  drawRect(ctx, px + 10, py + 14, 12, 8, "#cbd5e1");
  drawRect(ctx, px + 15, py + 13, 2, 10, "#64748b");
  drawRect(ctx, px + 12, py + 16, 8, 2, "#64748b");
  drawRect(ctx, px + 7, py + 24, 18, 2, "#475569");
}

function drawGift(ctx, px, py, key) {
  const phaseSeed = key.split("").reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
  const bob = Math.round(Math.sin(Date.now() / 320 + phaseSeed) * 2);
  const shadowWobble = Math.round(Math.sin(Date.now() / 320 + phaseSeed) * 1);

  drawRect(ctx, px + 6, py + 24, 20, 2, "#6b2117");
  drawRect(ctx, px + 8 - shadowWobble, py + 26, 16 + shadowWobble * 2, 2, "#7f1d1d");

  drawRect(ctx, px + 8, py + 11 + bob, 16, 12, "#dc2626");
  drawRect(ctx, px + 9, py + 12 + bob, 14, 10, "#ef4444");
  drawRect(ctx, px + 11, py + 14 + bob, 10, 6, "#f87171");

  drawRect(ctx, px + 15, py + 10 + bob, 2, 14, "#fde68a");
  drawRect(ctx, px + 9, py + 16 + bob, 14, 2, "#fde68a");
  drawRect(ctx, px + 13, py + 8 + bob, 6, 2, "#fef3c7");

  drawRect(ctx, px + 12, py + 6 + bob, 3, 2, "#fbbf24");
  drawRect(ctx, px + 17, py + 6 + bob, 3, 2, "#fbbf24");
  drawRect(ctx, px + 11, py + 7 + bob, 3, 2, "#fde68a");
  drawRect(ctx, px + 18, py + 7 + bob, 3, 2, "#fde68a");
  drawRect(ctx, px + 13, py + 5 + bob, 2, 2, "#fef3c7");
  drawRect(ctx, px + 18, py + 5 + bob, 2, 2, "#fef3c7");

  drawRect(ctx, px + 10, py + 13 + bob, 2, 2, "#fecaca");
  drawRect(ctx, px + 21, py + 12 + bob, 1, 2, "#fecaca");
}

function drawPortalConfetti(ctx, effect) {
  const { x, y } = parseKey(effect.key);
  const progress = 1 - Math.max(0, effect.expiresAt - Date.now()) / 1800;
  const phase = Math.floor(Date.now() / 140) % 4;
  const colors = ["#f59e0b", "#ef4444", "#22c55e", "#60a5fa", "#e879f9", "#fde047"];
  for (let oy = -1; oy <= 1; oy += 1) {
    for (let ox = -1; ox <= 1; ox += 1) {
      const tileX = x + ox;
      const tileY = y + oy;
      if (!inBounds(tileX, tileY)) continue;
      const px = tileX * TILE_SIZE;
      const py = tileY * TILE_SIZE;
      const seed = (ox + 2) * 19 + (oy + 2) * 23 + phase * 5;
      const drop = Math.floor(progress * 12);
      drawRect(ctx, px + 6 + (seed % 15), py + 4 + ((seed + drop) % 10), 2, 3, colors[(seed + 0) % colors.length]);
      drawRect(ctx, px + 12 + ((seed + 4) % 10), py + 10 + ((seed + drop + 3) % 8), 2, 2, colors[(seed + 1) % colors.length]);
      drawRect(ctx, px + 22 - ((seed + 2) % 8), py + 7 + ((seed + drop + 1) % 11), 2, 3, colors[(seed + 2) % colors.length]);
      drawRect(ctx, px + 8 + ((seed + 7) % 12), py + 18 + ((seed + drop) % 6), 1, 2, colors[(seed + 3) % colors.length]);
    }
  }
}

function drawSprite(ctx, px, py, role, active, breathY = 0) {
  const bridge = Math.max(0, -breathY);
  if (active) drawRect(ctx, px + 6, py + 4 + breathY, 20, 2, "#fde047");

  if (role === "knight") {
    drawRect(ctx, px + 11, py + 7 + breathY, 10, 5, "#cbd5e1");
    drawRect(ctx, px + 10, py + 12 + breathY, 12, 8, "#94a3b8");
    if (bridge) drawRect(ctx, px + 12, py + 20 + breathY, 8, bridge, "#94a3b8");
    drawRect(ctx, px + 12, py + 20, 3, 5, "#64748b");
    drawRect(ctx, px + 17, py + 20, 3, 5, "#64748b");
    drawRect(ctx, px + 22, py + 9 + breathY, 3, 12, "#e2e8f0");
    drawRect(ctx, px + 21, py + 8 + breathY, 5, 2, "#f8fafc");
    drawRect(ctx, px + 8, py + 12 + breathY, 2, 10, "#78350f");
    drawRect(ctx, px + 6, py + 14 + breathY, 3, 6, "#92400e");
    drawRect(ctx, px + 13, py + 9 + breathY, 2, 2, "#0f172a");
    drawRect(ctx, px + 17, py + 9 + breathY, 2, 2, "#0f172a");
    return;
  }

  if (role === "mage") {
    drawRect(ctx, px + 12, py + 6 + breathY, 8, 4, "#1e1b4b");
    drawRect(ctx, px + 10, py + 10 + breathY, 12, 3, "#7c3aed");
    drawRect(ctx, px + 11, py + 13 + breathY, 10, 10, "#8b5cf6");
    if (bridge) drawRect(ctx, px + 12, py + 23 + breathY, 8, bridge, "#8b5cf6");
    drawRect(ctx, px + 13, py + 8 + breathY, 2, 2, "#fde68a");
    drawRect(ctx, px + 17, py + 8 + breathY, 2, 2, "#fde68a");
    drawRect(ctx, px + 22, py + 7 + breathY, 2, 14, "#78350f");
    drawRect(ctx, px + 20, py + 5 + breathY, 6, 3, "#60a5fa");
    drawRect(ctx, px + 12, py + 23, 3, 3, "#5b21b6");
    drawRect(ctx, px + 17, py + 23, 3, 3, "#5b21b6");
    return;
  }

  if (role === "archer") {
    drawRect(ctx, px + 11, py + 7 + breathY, 10, 4, "#f1c27d");
    drawRect(ctx, px + 10, py + 11 + breathY, 12, 9, "#166534");
    if (bridge) drawRect(ctx, px + 12, py + 20 + breathY, 8, bridge, "#166534");
    drawRect(ctx, px + 12, py + 20, 3, 5, "#14532d");
    drawRect(ctx, px + 17, py + 20, 3, 5, "#14532d");
    drawRect(ctx, px + 21, py + 8 + breathY, 2, 14, "#854d0e");
    drawRect(ctx, px + 23, py + 9 + breathY, 2, 12, "#d1d5db");
    drawRect(ctx, px + 8, py + 9 + breathY, 2, 10, "#854d0e");
    drawRect(ctx, px + 13, py + 8 + breathY, 2, 2, "#0f172a");
    drawRect(ctx, px + 17, py + 8 + breathY, 2, 2, "#0f172a");
    return;
  }

  if (role === "goblin") {
    drawRect(ctx, px + 10, py + 8 + breathY, 12, 6, "#84cc16");
    drawRect(ctx, px + 9, py + 9 + breathY, 2, 3, "#65a30d");
    drawRect(ctx, px + 21, py + 9 + breathY, 2, 3, "#65a30d");
    drawRect(ctx, px + 11, py + 14 + breathY, 10, 7, "#65a30d");
    if (bridge) drawRect(ctx, px + 12, py + 21 + breathY, 8, bridge, "#65a30d");
    drawRect(ctx, px + 12, py + 21, 3, 4, "#3f6212");
    drawRect(ctx, px + 17, py + 21, 3, 4, "#3f6212");
    drawRect(ctx, px + 22, py + 11 + breathY, 3, 10, "#9a3412");
    drawRect(ctx, px + 23, py + 9 + breathY, 4, 4, "#d97706");
    drawRect(ctx, px + 13, py + 10 + breathY, 2, 2, "#7f1d1d");
    drawRect(ctx, px + 17, py + 10 + breathY, 2, 2, "#7f1d1d");
    return;
  }
}

function drawFog(ctx, px, py) {
  drawRect(ctx, px, py, TILE_SIZE, TILE_SIZE, "#020617");
}

function breathingOffset(playerId) {
  const phaseMap = { p1: 0, p2: 1, p3: 2, p4: 3 };
  const phase = phaseMap[playerId] ?? 0;
  return Math.round(Math.sin(Date.now() / 260 + phase) * 1);
}

function monsterBreathingOffset(key, type) {
  const phaseSeed = key.split("").reduce((sum, ch) => sum + ch.charCodeAt(0), 0) + type.length * 7;
  return Math.round(Math.sin(Date.now() / 300 + phaseSeed) * 1);
}

function wizardBreathingOffset(key) {
  const phaseSeed = key.split("").reduce((sum, ch) => sum + ch.charCodeAt(0), 0) + 91;
  return Math.round(Math.sin(Date.now() / 280 + phaseSeed) * 1);
}

function renderTrack() {
  state.monsterEffects = state.monsterEffects.filter(effect => effect.expiresAt > Date.now());
  state.portalEffects = state.portalEffects.filter(effect => effect.expiresAt > Date.now());
  els.track.innerHTML = "";
  els.track.classList.toggle("damage", state.damageUntil > Date.now());
  const brightVisible = brightVisibleKeys();
  const canvas = document.createElement("canvas");
  canvas.className = "map-canvas";
  canvas.width = MAP_COLS * TILE_SIZE;
  canvas.height = MAP_ROWS * TILE_SIZE;
  canvas.style.aspectRatio = `${MAP_COLS}/${MAP_ROWS}`;
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = false;

  for (let y = 0; y < MAP_ROWS; y += 1) {
    for (let x = 0; x < MAP_COLS; x += 1) {
      const key = keyOf(x, y);
      const px = x * TILE_SIZE;
      const py = y * TILE_SIZE;
      const terrain = state.board.terrain.get(key);
      const forestRole = state.board.forestStructures.get(key) || null;
      if (terrain === "road") drawRoad(ctx, px, py, x, y);
      if (terrain === "forest" || forestRole) drawForest(ctx, px, py, forestRole || "single");
      if (terrain === "water") drawWater(ctx, px, py);
      if (terrain === "mountain") drawMountain(ctx, px, py);
      if (terrain === "grass" && !forestRole) drawGrass(ctx, px, py);

      const tile = state.board.tiles.get(key);
      if (brightVisible.has(key)) {
        if (tile?.scorchedUntil > Date.now()) drawScorchedGround(ctx, px, py);
        if (tile?.mushroom) drawMushroom(ctx, px, py, tile.mushroomGrowingUntil);
        if (tile?.gift) drawGift(ctx, px, py, key);
        if (tile?.kind === "monster") drawMonster(ctx, px, py, tile.monster, monsterBreathingOffset(key, tile.monster));
        if (tile?.wizard) drawWizard(ctx, px, py, wizardBreathingOffset(key));
        if (tile?.kind === "finish") drawBanner(ctx, px, py);
        if (tile?.kind === "start") drawCamp(ctx, px, py);
        const effect = state.monsterEffects.find(item => item.key === key);
        if (effect) drawMonsterEffect(ctx, px, py, effect);
      }
    }
  }

  for (let y = 0; y < MAP_ROWS; y += 1) {
    for (let x = 0; x < MAP_COLS; x += 1) {
      const key = keyOf(x, y);
      if (!isVisible(key)) continue;
      const px = x * TILE_SIZE;
      const py = y * TILE_SIZE;
      const decorationRole = state.board.decorations.get(key) || null;
      if (decorationRole?.startsWith("log")) drawLogDecoration(ctx, px, py, decorationRole);
      if (decorationRole?.startsWith("rock")) drawRockDecoration(ctx, px, py, decorationRole);
      if (decorationRole?.startsWith("sign")) drawSignDecoration(ctx, px, py, decorationRole);
      if (decorationRole?.startsWith("well")) drawWellDecoration(ctx, px, py, decorationRole);
      if (decorationRole?.startsWith("cabin")) drawCabinDecoration(ctx, px, py, decorationRole);
      if (decorationRole?.startsWith("house")) drawHouseDecoration(ctx, px, py, decorationRole);
    }
  }

  for (let y = 0; y < MAP_ROWS; y += 1) {
    for (let x = 0; x < MAP_COLS; x += 1) {
      const key = keyOf(x, y);
      const px = x * TILE_SIZE;
      const py = y * TILE_SIZE;
      if (!isVisible(key)) {
        drawFog(ctx, px, py);
        continue;
      }
      if (!brightVisible.has(key)) drawSoftFog(ctx, px, py);
    }
  }

  state.players.filter(player => !player.alive && brightVisible.has(player.positionKey)).forEach(player => {
    const { x, y } = parseKey(player.positionKey);
    drawTomb(ctx, x * TILE_SIZE, y * TILE_SIZE);
  });

  state.players.filter(player => player.alive && !player.reached && brightVisible.has(player.positionKey)).forEach(player => {
    const { x, y } = parseKey(player.positionKey);
    const breathY = breathingOffset(player.id);
    drawStatusBars(ctx, x * TILE_SIZE, y * TILE_SIZE, player.health, displayedMovesRemaining(player));
    if (player.shield) drawShield(ctx, x * TILE_SIZE, y * TILE_SIZE);
    drawSprite(ctx, x * TILE_SIZE, y * TILE_SIZE, player.role, player.id === state.currentPlayerId, breathY);
    if (player.lockedRounds > 0) drawPrison(ctx, x * TILE_SIZE, y * TILE_SIZE);
  });

  state.portalEffects.forEach(effect => drawPortalConfetti(ctx, effect));

  const overlay = document.createElement("div");
  overlay.className = "map-ui";
  const active = currentPlayer();
  if (active && !state.activeQuestion && !state.showWheel) {
    const movePad = document.createElement("div");
    movePad.className = "move-pad";
    DIRECTIONS.forEach(direction => {
      const move = state.moves.find(option => option.directionId === direction.id) || null;
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `move-dot pad-${direction.id}` + (move ? "" : " disabled");
      dot.textContent = direction.id === "up"
        ? "↑"
        : direction.id === "down"
          ? "↓"
          : direction.id === "left"
            ? "←"
            : "→";
      dot.title = move ? move.label : `${direction.label} unavailable`;
      if (move) dot.addEventListener("click", () => openMove(move.id));
      movePad.appendChild(dot);
    });
    overlay.appendChild(movePad);
  }

  state.monsterEffects
    .filter(effect => effect.type === "heart" && brightVisible.has(effect.key))
    .forEach(effect => {
      const { x, y } = parseKey(effect.key);
      const heartTileY = Math.max(0, y - 1);
      const img = document.createElement("img");
      img.className = "monster-effect-img";
      img.src = heartEffectSrc;
      img.alt = "Heart";
      img.style.left = `${((x + 0.25) / MAP_COLS) * 100}%`;
      img.style.top = `${((heartTileY + 0.5) / MAP_ROWS) * 100}%`;
      img.style.width = `${100 / (MAP_COLS * 2)}%`;
      img.style.height = `${100 / (MAP_ROWS * 2)}%`;
      overlay.appendChild(img);
    });

  [...state.board.tiles.values()]
    .filter(tile => tile.potion && brightVisible.has(tile.key))
    .forEach(tile => {
      const img = document.createElement("img");
      img.className = "pickup-img";
      img.src = potionEffectSrc;
      img.alt = "Potion";
      img.style.left = `${((tile.x + 0.2) / MAP_COLS) * 100}%`;
      img.style.top = `${((tile.y + 0.15) / MAP_ROWS) * 100}%`;
      img.style.width = `${100 / (MAP_COLS * 1.8)}%`;
      img.style.height = `${100 / (MAP_ROWS * 1.8)}%`;
      overlay.appendChild(img);
    });

  [...state.board.tiles.values()]
    .filter(tile => tile.manaPotion && brightVisible.has(tile.key))
    .forEach(tile => {
      const img = document.createElement("img");
      img.className = "pickup-img";
      img.src = manaPotionEffectSrc;
      img.alt = "Mana Potion";
      img.style.left = `${((tile.x + 0.2) / MAP_COLS) * 100}%`;
      img.style.top = `${((tile.y + 0.15) / MAP_ROWS) * 100}%`;
      img.style.width = `${100 / (MAP_COLS * 1.8)}%`;
      img.style.height = `${100 / (MAP_ROWS * 1.8)}%`;
      overlay.appendChild(img);
    });

  els.track.appendChild(canvas);
  els.track.appendChild(overlay);
}

function renderRoads() {}

function renderPlayers() {
  els.players.innerHTML = "";
  state.players.forEach(player => {
    const shownMoves = Math.floor(displayedMovesRemaining(player));
    const wrap = document.createElement("div");
    wrap.className = "player";
    const currentBadge = state.currentPlayerId === player.id ? `<div class="badge">Current</div>` : "";
    wrap.innerHTML = `
      <div class="player-top">
        <div class="player-main">
          <div class="avatar ${player.avatar}">${escapeHtml(player.name[0])}</div>
          <div style="min-width:0;width:100%;">
            <input data-player-id="${player.id}" value="${escapeHtml(player.name)}" />
            <div class="meta">
              <span>Tile: ${escapeHtml(tileLabel(player.positionKey))}</span>
              <span>•</span>
              <span>${player.reached ? "0 away" : `${playerDistance(player)} away`}</span>
              <span>•</span>
              <span>${player.reached ? "Arrived" : player.alive ? "Exploring" : "Defeated"}</span>
            </div>
          </div>
        </div>
        ${currentBadge}
      </div>
        <div class="health-row">
          <div class="health-text">❤️ ${player.health}/${MAX_HEALTH}</div>
          ${renderHealthBarsMarkup(player.health, "player")}
        </div>
        ${player.shield ? `<div class="small">Shield: ready</div>` : ""}
      `;
    wrap.insertAdjacentHTML("beforeend", `
      <div class="mana-row">
        <div class="mana-text">💧 ${shownMoves}/${MAX_MOVES}</div>
        ${renderManaBarMarkup(displayedMovesRemaining(player), "player")}
      </div>
    `);
    els.players.appendChild(wrap);
  });

  els.players.querySelectorAll("input[data-player-id]").forEach(input => {
    input.addEventListener("input", event => updatePlayerName(event.target.dataset.playerId, event.target.value));
  });
}

function renderPartyStrip() {
  if (!els.partyStrip) return;
  els.partyStrip.innerHTML = "";
  const deadPlayers = state.players.filter(player => !player.alive);
  state.players.forEach(player => {
    const shownMoves = Math.floor(displayedMovesRemaining(player));
    const chip = document.createElement("div");
    const classes = ["party-chip"];
    if (state.currentPlayerId === player.id) classes.push("current");
    if (!player.alive) classes.push("out");
    if (!player.alive && state.reviveChooserPlayerId && state.reviveChooserPlayerId !== player.id) classes.push("revive-select");
    chip.className = classes.join(" ");

    let statusText = "On the road";
    if (player.reached) {
      statusText = "At the destination";
    } else if (!player.alive) {
      statusText = "Out for now";
    } else if (isManaRefreshing(player)) {
      statusText = "Mana refilling";
    } else if (player.movesRemaining <= 0) {
      statusText = "Out of mana";
    } else if (player.lockedRounds > 0) {
      statusText = `Locked ${player.lockedRounds} round${player.lockedRounds === 1 ? "" : "s"}`;
    } else if (player.shield) {
      statusText = "Shield up";
    } else if (player.slayNextMonster) {
      statusText = "Monster card ready";
    } else if (player.reviveCharge) {
      statusText = "Revive ready";
    }

    const reviveReady = Boolean(
      player.reviveCharge
      && player.alive
      && state.currentPlayerId === player.id
      && deadPlayers.length
      && !state.activeQuestion
      && !state.activeGift
      && !state.activeWizard
      && !state.showWheel
    );
    const wingClass = ["blessing-btn", "wings"];
    if (player.reviveCharge && !reviveReady) wingClass.push("dim");
    if (reviveReady) wingClass.push("ready");
    if (state.reviveChooserPlayerId === player.id) wingClass.push("active");
    const wingMarkup = player.reviveCharge
      ? `<button class="${wingClass.join(" ")}" type="button" data-revive-source="${player.id}" title="Revive a fallen champion"></button>`
      : "";

    chip.innerHTML = `
      <div class="party-face ${escapeHtml(player.role)}"><span></span></div>
      <div class="party-meta">
        <div class="party-name-row">
          <strong>${escapeHtml(player.name)}</strong>
          <div class="party-name-tools">
            <span class="party-hp-text">${player.health}/${MAX_HEALTH} • <span class="party-mana-text">${shownMoves}/${MAX_MOVES}</span></span>
            ${wingMarkup}
          </div>
        </div>
        ${renderHealthBarsMarkup(player.health, "party")}
        ${renderManaBarMarkup(displayedMovesRemaining(player), "party")}
        <div class="party-status">${escapeHtml(statusText)}</div>
      </div>
    `;
    if (!player.alive && state.reviveChooserPlayerId) {
      chip.addEventListener("click", () => revivePlayer(state.reviveChooserPlayerId, player.id));
    }
    els.partyStrip.appendChild(chip);
  });

  els.partyStrip.querySelectorAll("[data-revive-source]").forEach(button => {
    button.addEventListener("click", event => {
      event.stopPropagation();
      toggleReviveChooser(event.currentTarget.dataset.reviveSource);
    });
  });
}

function renderQuestionSelect() {
  syncSelectedQuestion();
  els.questionSelect.innerHTML = "";
  const available = availableQuestions();
  if (!available.length) {
    const option = document.createElement("option");
    option.textContent = state.questions.length ? "No unused questions available" : "No questions available";
    option.value = "";
    els.questionSelect.appendChild(option);
    els.questionSelect.disabled = true;
    return;
  }
  els.questionSelect.disabled = false;
  const randomOption = document.createElement("option");
  randomOption.value = "random";
  randomOption.textContent = "Random";
  randomOption.selected = state.selectedQuestionId === "random";
  els.questionSelect.appendChild(randomOption);
  available.forEach(question => {
    const option = document.createElement("option");
    option.value = question.id;
    option.textContent = question.prompt;
    option.selected = question.id === state.selectedQuestionId;
    els.questionSelect.appendChild(option);
  });
}

function renderQuestionList() {
  els.questionList.innerHTML = "";
  if (!state.questions.length) {
    const empty = document.createElement("div");
    empty.className = "question-item muted";
    empty.textContent = "No questions saved yet.";
    els.questionList.appendChild(empty);
    return;
  }
  state.questions.forEach(question => {
    const item = document.createElement("div");
    item.className = "question-item";
    const asked = state.askedQuestionIds.includes(question.id);
    item.innerHTML = `
      <div class="question-head">
        <div>
          <div style="font-weight:600; line-height:1.45;">${escapeHtml(question.prompt)}</div>
          ${question.note ? `<div class="small">${escapeHtml(question.note)}</div>` : ""}
          ${question.answer ? `<div class="small">Answer: ${escapeHtml(question.answer)}</div>` : ""}
          ${asked ? `<div class="small">Already used</div>` : ""}
        </div>
        <button class="btn-ghost" data-remove-question="${question.id}">Delete</button>
      </div>
    `;
    els.questionList.appendChild(item);
  });
  els.questionList.querySelectorAll("[data-remove-question]").forEach(button => {
    button.addEventListener("click", event => removeQuestion(event.target.dataset.removeQuestion));
  });
}

function renderLeaderboard() {
  els.leaderboard.innerHTML = "";
  leaderboardPlayers().forEach((player, idx) => {
    const item = document.createElement("div");
    item.className = "leader-item";
    const status = player.reached
      ? `<span class="badge" style="background:#facc15;color:#111827">Finished</span>`
      : player.alive
        ? `<span class="badge-muted badge">Alive</span>`
        : `<span class="badge" style="background:#ef4444;color:white">Out</span>`;
    item.innerHTML = `
      <div class="leader-top">
        <div style="display:flex; gap:12px; align-items:center;">
          <div class="rank">${idx + 1}</div>
          <div>
            <div style="font-weight:600;">${escapeHtml(player.name)}</div>
            <div class="small">${escapeHtml(tileLabel(player.positionKey))} • ${playerDistance(player)} to destination • HP ${player.health}</div>
          </div>
        </div>
        <div>${status}</div>
      </div>
    `;
    els.leaderboard.appendChild(item);
  });
}

function renderLog() {
  els.log.innerHTML = "";
  state.log.forEach((entry, i) => {
    const div = document.createElement("div");
    div.className = "log-item";
    div.textContent = entry;
    div.dataset.key = `${i}-${entry}`;
    els.log.appendChild(div);
  });
}

function renderLatestLogBar() {
  const target = (state.log[0] || "No events yet.").toUpperCase();
  if (state.latestLogTarget !== target) {
    state.latestLogTarget = target;
    state.latestLogRendered = "";
    clearLogTypingTimer();
  }

  if (state.latestLogRendered === target) {
    els.latestLogBar.textContent = state.latestLogRendered;
    return;
  }

  const nextLength = Math.min(target.length, state.latestLogRendered.length + 1);
  const nextChar = target[nextLength - 1] || "";
  state.latestLogRendered = target.slice(0, nextLength);
  els.latestLogBar.textContent = state.latestLogRendered;
  playLogTypeSound(nextChar);

  if (state.latestLogRendered !== target) {
    state.logTypingTimer = setTimeout(() => {
      state.logTypingTimer = null;
      renderLatestLogBar();
    }, 24);
  }
}

function renderWheel() {
  els.spinner.classList.toggle("spin", state.showWheel);
  if (state.showWheel) {
    els.wheelStatus.textContent = "Rolling the dice...";
    els.wheelResultText.textContent = "";
    return;
  }
  els.wheelStatus.textContent = "Current champion";
  const player = currentPlayer();
  if (player) {
    els.wheelResultText.textContent = player.name;
    return;
  }
  if (state.wheelResult) {
    const found = state.players.find(item => item.id === state.wheelResult);
    els.wheelResultText.textContent = found ? found.name : "No one selected";
    return;
  }
  els.wheelResultText.textContent = "No one selected";
}

function renderWinner() {
  const names = state.winnerIds.map(id => state.players.find(player => player.id === id)?.name).filter(Boolean);
  if (!names.length) {
    els.winnerBanner.classList.add("hidden");
    return;
  }
  els.winnerBanner.classList.remove("hidden");
  els.winnerPlural.textContent = names.length > 1 ? "s" : "";
  els.winnerNames.textContent = names.join(", ");
}

function renderModal() {
  if (!state.activeQuestion) {
    els.questionModal.classList.add("hidden");
    return;
  }
  els.modalQuestionAnswer.classList.add("hidden");
  els.modalQuestionAnswer.textContent = "";
  els.revealAnswerBtn.classList.add("hidden");
  const player = state.players.find(item => item.id === state.activeQuestion.playerId);
  if (state.activeQuestion.kind === "wizard") {
    els.questionModalTitle.textContent = "Wizard's Trial";
    els.modalQuestionTag.textContent = "Wizard's Question";
    if (els.modalAlert) els.modalAlert.innerHTML = "";
    els.questionBox.classList.remove("hidden");
    els.noQuestionBox.classList.add("hidden");
    els.modalQuestionPrompt.textContent = state.activeQuestion.question?.prompt || "";
    els.modalQuestionNote.textContent = state.activeQuestion.question?.note || "";
    if (state.activeQuestion.question?.answer) {
      els.revealAnswerBtn.classList.remove("hidden");
    }
    els.questionModal.classList.remove("hidden");
    return;
  }
  els.questionModalTitle.textContent = "Obstacle in the shadows";
  els.modalQuestionTag.textContent = "Question";
  const move = state.activeQuestion.move;
  const encounterName = state.activeQuestion.encounterMonsterKey ? monsterNameAt(state.activeQuestion.encounterMonsterKey) : "monster";
  const encounter = state.activeQuestion.encounterMonsterKey
    ? ` ${escapeHtml(encounterName)} is within sight near ${escapeHtml(tileLabel(state.activeQuestion.encounterMonsterKey))}.`
    : " The road looks clear.";
  if (els.modalAlert) {
    els.modalAlert.innerHTML = `${escapeHtml(player ? player.name : "An explorer")} attempts <strong>${escapeHtml(move.label)}</strong> toward <strong>${escapeHtml(tileLabel(move.targetKey))}</strong>.${encounter}${state.activeQuestion.question ? " Answer to continue." : " Judge the move directly."}`;
  }
  if (state.activeQuestion.question) {
    els.questionBox.classList.remove("hidden");
    els.noQuestionBox.classList.add("hidden");
    els.modalQuestionPrompt.textContent = state.activeQuestion.question.prompt;
    els.modalQuestionNote.textContent = state.activeQuestion.question.note || "";
    if (state.activeQuestion.question.answer) {
      els.revealAnswerBtn.classList.remove("hidden");
    }
  } else {
    els.questionBox.classList.add("hidden");
    els.noQuestionBox.classList.remove("hidden");
  }
  els.questionModal.classList.remove("hidden");
}

function renderWizardModal() {
  if (!state.activeWizard) {
    els.wizardModal.classList.add("hidden");
    return;
  }
  if (state.activeWizard.phase === "question") {
    els.wizardModal.classList.add("hidden");
    return;
  }
  const player = state.players.find(item => item.id === state.activeWizard.playerId);
  els.wizardOfferActions.classList.toggle("hidden", state.activeWizard.phase !== "offer");
  els.wizardCardWrap.classList.toggle("hidden", state.activeWizard.phase !== "reward");
  els.wizardContinueBtn.classList.toggle("hidden", state.activeWizard.phase !== "reward" || !state.activeWizard.flipped);
  if (state.activeWizard.phase === "offer") {
    els.wizardModalTitle.textContent = "The Wizard Appears";
    els.wizardAlert.innerHTML = `${escapeHtml(wizardDisplayName())} offers ${escapeHtml(player ? player.name : "this champion")} a deal: answer one question for a powerful reward, but miss it and pay the price. Or walk away and leave the magic alone.`;
  } else {
    els.wizardModalTitle.textContent = "The Wizard's Card";
    els.wizardAlert.innerHTML = `${escapeHtml(player ? player.name : "This champion")} earned a card from ${escapeHtml(wizardDisplayName())}.`;
  }
  els.wizardCard.classList.toggle("flipped", Boolean(state.activeWizard.flipped));
  els.wizardCardText.textContent = state.activeWizard.rewardText || "";
  els.wizardModal.classList.remove("hidden");
}

function renderGiftModal() {
  if (!state.activeGift) {
    els.giftModal.classList.add("hidden");
    return;
  }
  const player = state.players.find(item => item.id === state.activeGift.playerId);
  els.giftAlert.innerHTML = `${escapeHtml(player ? player.name : "A champion")} found a gift. Open it and see what is inside.`;
  els.giftStage.classList.toggle("opened", state.activeGift.opened);
  els.giftClickText.classList.toggle("hidden", state.activeGift.opened);
  els.giftMessage.classList.toggle("hidden", !state.activeGift.opened);
  els.giftContinueBtn.classList.toggle("hidden", !state.activeGift.opened);
  els.giftMessage.textContent = state.activeGift.rewardText || "";
  els.giftModal.classList.remove("hidden");
}

function render() {
  const activeNameInput = document.activeElement?.matches?.("input[data-player-id]")
    ? {
        playerId: document.activeElement.dataset.playerId,
        start: document.activeElement.selectionStart ?? null,
        end: document.activeElement.selectionEnd ?? null
      }
    : null;
  syncManaRefreshes();
  syncMoves();
  renderPartyStrip();
  renderTrack();
  renderRoads();
  renderPlayers();
  if (activeNameInput?.playerId) {
    const input = els.players.querySelector(`input[data-player-id="${activeNameInput.playerId}"]`);
    if (input) {
      input.focus();
      if (activeNameInput.start !== null && activeNameInput.end !== null) {
        input.setSelectionRange(activeNameInput.start, activeNameInput.end);
      }
    }
  }
  renderQuestionSelect();
  renderQuestionList();
  renderLeaderboard();
  renderLog();
  renderLatestLogBar();
  renderWheel();
  renderWinner();
  renderModal();
  renderGiftModal();
  renderWizardModal();
  const player = currentPlayer();
  els.currentTurnText.textContent = player ? `${player.name} at ${tileLabel(player.positionKey)}` : "None selected";
  if (els.monsterCountText) els.monsterCountText.textContent = String(currentMonsterCount());
  if (els.wizardCountText) els.wizardCountText.textContent = String(currentWizardCount());
  els.movesBadge.textContent = state.moveCount;
  els.destinationBadge.textContent = tileLabel(state.board.destinationKey);
  if (els.musicVolumeValue) els.musicVolumeValue.textContent = `${Math.round(audioSettings.musicVolume * 100)}%`;
  if (els.effectsVolumeValue) els.effectsVolumeValue.textContent = `${Math.round(audioSettings.effectsVolume * 100)}%`;
}

function runPortalAnimation() {
  if (!document.body.classList.contains("started")) {
    portalAnimationFrame = null;
    return;
  }
  renderTrack();
  portalAnimationFrame = window.setTimeout(runPortalAnimation, 220);
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function normalizeUiText() {
  if (els.spinWheelBtn) els.spinWheelBtn.textContent = "Roll dice";
  if (els.runWheelBtn) els.runWheelBtn.textContent = "Roll dice";
  if (els.resetBtn) els.resetBtn.textContent = "Reset game";
  if (els.resetPanelBtn) els.resetPanelBtn.textContent = "Reset game";
  const cardTitles = Array.from(document.querySelectorAll(".card-title"));
  const turnCard = cardTitles.find(node => node.textContent.toLowerCase().includes("turn"));
  if (turnCard) turnCard.textContent = "Turn and Dice Control";
  if (els.spinner && !els.spinner.dataset.lockedLabel) {
    els.spinner.textContent = "🎲";
    els.spinner.dataset.lockedLabel = "true";
  }
}

function playAudioSrc(src, loop = false) {
  if (!music.audio) return;
  music.audio.loop = loop;
  music.audio.volume = audioSettings.musicVolume;
  if (music.audio.src !== new URL(src, window.location.href).href) {
    music.audio.src = src;
  }
  const playPromise = music.audio.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(() => {});
  }
}

function playSplashTheme() {
  music.mode = "splash";
  playAudioSrc(splashThemeSrc, true);
}

function playNextGameTheme() {
  if (!music.audio) return;
  music.mode = "game";
  const src = gameThemeQueue[music.gameIndex];
  playAudioSrc(src, false);
  if (music.gameIndex === 0) {
    music.gameIndex = 1;
  } else {
    music.gameIndex = music.gameIndex === 1 ? 2 : 1;
  }
}

function startGame() {
  playClickSound();
  document.body.classList.remove("prestart");
  document.body.classList.add("started");
  document.body.classList.remove("panels-visible");
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  if (els.startGameBtn) els.startGameBtn.blur();
  resumeSfxContext();
  if (music.audio) {
    music.audio.pause();
    music.audio.currentTime = 0;
  }
  music.gameIndex = 0;
  playNextGameTheme();
  if (portalAnimationFrame === null) runPortalAnimation();
}

function beginPanels() {
  playClickSound();
  document.body.classList.add("panels-visible");
  if (els.beginBtn) els.beginBtn.blur();
  requestAnimationFrame(() => {
    els.gamePanel?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function updateMusicVolume(value) {
  audioSettings.musicVolume = Math.max(0, Math.min(1, value / 100));
  if (music.audio) music.audio.volume = audioSettings.musicVolume;
  render();
}

function updateEffectsVolume(value) {
  audioSettings.effectsVolume = Math.max(0, Math.min(1, value / 100));
  render();
}

function isTypingTarget(target) {
  if (!target) return false;
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable;
}

function moveIdForDirection(directionId) {
  return state.moves.find(option => option.directionId === directionId)?.id || null;
}

function handleMovementKeydown(event) {
  if (isTypingTarget(event.target)) return;
  if ((event.key === " " || event.code === "Space") && !state.activeQuestion && !state.activeGift && !state.activeWizard) {
    event.preventDefault();
    spinWheel();
    return;
  }
  if (state.showWheel || state.activeQuestion || state.activeGift || state.activeWizard) return;

  const directionByKey = {
    ArrowUp: "up",
    ArrowDown: "down",
    ArrowLeft: "left",
    ArrowRight: "right",
    "8": "up",
    "2": "down",
    "4": "left",
    "6": "right"
  };

  const directionId = directionByKey[event.key] || directionByKey[event.code === "Numpad8" ? "8" : event.code === "Numpad2" ? "2" : event.code === "Numpad4" ? "4" : event.code === "Numpad6" ? "6" : ""];
  if (!directionId) return;

  const moveId = moveIdForDirection(directionId);
  if (!moveId) return;
  event.preventDefault();
  openMove(moveId);
}

if (music.audio) {
  music.audio.addEventListener("ended", () => {
    if (music.mode === "game") playNextGameTheme();
  });
  playSplashTheme();
}

if (els.startGameBtn) {
  els.startGameBtn.addEventListener("click", startGame);
}

if (els.beginBtn) {
  els.beginBtn.addEventListener("click", beginPanels);
}

if (els.playSplashMusicBtn) {
  els.playSplashMusicBtn.addEventListener("click", () => {
    resumeSfxContext();
    playSplashTheme();
    els.playSplashMusicBtn.blur();
  });
}

if (els.musicVolumeSlider) {
  els.musicVolumeSlider.addEventListener("input", event => {
    updateMusicVolume(Number(event.target.value));
  });
}

if (els.effectsVolumeSlider) {
  els.effectsVolumeSlider.addEventListener("input", event => {
    updateEffectsVolume(Number(event.target.value));
  });
}

if (els.spinWheelBtn) els.spinWheelBtn.addEventListener("click", spinWheel);
if (els.runWheelBtn) els.runWheelBtn.addEventListener("click", spinWheel);
if (els.resetBtn) els.resetBtn.addEventListener("click", resetGame);
if (els.resetPanelBtn) els.resetPanelBtn.addEventListener("click", resetGame);
els.toggleQuestionFormBtn.addEventListener("click", () => {
  els.questionFormWrap.classList.toggle("hidden");
});
if (els.preloadQuestionsBtn) {
  els.preloadQuestionsBtn.addEventListener("click", preloadQuestions);
}
els.saveQuestionBtn.addEventListener("click", addQuestion);
els.questionSelect.addEventListener("change", event => {
  state.selectedQuestionId = event.target.value;
  render();
});
els.giftStage.addEventListener("click", openGiftBox);
els.giftStage.addEventListener("keydown", event => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    openGiftBox();
  }
});
els.giftContinueBtn.addEventListener("click", closeGiftModal);
els.wizardAcceptBtn.addEventListener("click", acceptWizardOffer);
els.wizardRejectBtn.addEventListener("click", rejectWizardOffer);
els.wizardContinueBtn.addEventListener("click", continueWizardReward);
els.revealAnswerBtn.addEventListener("click", revealQuestionAnswer);
els.rightBtn.addEventListener("click", () => finalizeMove(true));
els.wrongBtn.addEventListener("click", () => finalizeMove(false));
window.addEventListener("keydown", handleMovementKeydown);

render();
normalizeUiText();
