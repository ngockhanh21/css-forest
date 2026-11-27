const HIGH_SCORE_KEY = "css-forest-speedrun-high-score-v1";

const plants = [
  { tag: "flower", color: "red", age: "young", biome: "tropical", season: "dry", name: "Hoa lửa", icon: "🌺" },
  { tag: "tree", color: "gold", age: "old", biome: "mountain", season: "dry", name: "Cây gạo", icon: "🌳" },
  { tag: "fern", color: "blue", age: "young", biome: "temperate", season: "wet", name: "Dương xỉ lam", icon: "🌿" },
  { tag: "flower", color: "violet", age: "old", biome: "temperate", season: "dry", name: "Lan tím", icon: "🌷" },
  { tag: "tree", color: "red", age: "old", biome: "tropical", season: "dry", name: "Cây si đỏ", icon: "🌳" },
  { tag: "fern", color: "gold", age: "young", biome: "tropical", season: "wet", name: "Dương xỉ vàng", icon: "🌿" },
  { tag: "flower", color: "blue", age: "old", biome: "tropical", season: "dry", name: "Hoa chuông", icon: "🌼" },
  { tag: "tree", color: "violet", age: "young", biome: "temperate", season: "wet", name: "Cây phong tím", icon: "🌳" }
];

const levels = [
  { clue: "Tưới bông hoa màu đỏ đang héo.", wilted: [0] },
  { clue: "Tưới cây thân gỗ già đang héo.", wilted: [1] },
  { clue: "Tưới tất cả dương xỉ đang héo.", wilted: [2, 5] },
  { clue: "Tưới bông hoa thứ hai trong nhóm hoa.", wilted: [3] },
  { clue: "Tưới cây thân gỗ ở vùng nhiệt đới.", wilted: [4] },
  { clue: "Tưới những bông hoa lâu năm đang héo.", wilted: [3, 6] },
  { clue: "Tưới cây thân gỗ non đang héo.", wilted: [7] },
  { clue: "Tưới những bông hoa ở vùng nhiệt đới.", wilted: [0, 6] },
  { clue: "Tưới những cây thân gỗ không thuộc mùa mưa.", wilted: [1, 4] },
  { clue: "Tưới tất cả hoa và dương xỉ non đang héo.", wilted: [0, 2, 5] },
  { clue: "Tưới bông hoa ở vị trí chẵn trong nhóm hoa.", wilted: [3] },
  { clue: "Tưới tất cả cây thân gỗ đang héo.", wilted: [1, 4, 7] },
  { clue: "Tưới những bông hoa không có màu xanh dương.", wilted: [0, 3] },
  { clue: "Tưới cây thân gỗ già ở vùng nhiệt đới.", wilted: [4] },
  { clue: "Tưới dương xỉ hoặc cây thân gỗ ưa ẩm nhưng không xanh dương.", wilted: [5, 7] }
];

const elements = {
  openButton: document.querySelector("#open-speedrun"),
  dialog: document.querySelector("#speedrun-dialog"),
  closeButton: document.querySelector("#close-speedrun"),
  startButton: document.querySelector("#start-speedrun"),
  submitButton: document.querySelector("#submit-speedrun-selector"),
  selectorInput: document.querySelector("#speedrun-selector"),
  garden: document.querySelector("#speedrun-garden"),
  timer: document.querySelector("#speedrun-timer"),
  score: document.querySelector("#speedrun-score"),
  highScore: document.querySelector("#speedrun-high-score"),
  level: document.querySelector("#speedrun-level"),
  challenge: document.querySelector("#speedrun-challenge"),
  status: document.querySelector("#speedrun-status")
};

let currentLevelIndex = 0;
let currentScore = 0;
let highScore = 0;
let remainingSeconds = 60;
let roundResolved = false;
let gameRunning = false;
let highScoreSaveFailed = false;
let timerId;
let advanceTimerId;

elements.openButton.addEventListener("click", () => {
  elements.dialog.showModal();
  elements.startButton.focus();
});
elements.closeButton.addEventListener("click", () => elements.dialog.close());
elements.dialog.addEventListener("click", event => {
  if (event.target === elements.dialog) {
    elements.dialog.close();
  }
});
elements.dialog.addEventListener("close", () => {
  if (gameRunning) {
    finishGame("Ván chơi đã dừng khi bạn rời đấu trường.");
  }
});
elements.startButton.addEventListener("click", startGame);
elements.submitButton.addEventListener("click", submitSelector);
elements.selectorInput.addEventListener("input", updateSelectorHighlights);
elements.selectorInput.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    event.preventDefault();
    submitSelector();
  }
});

loadHighScore();
renderLevel();

function loadHighScore() {
  try {
    const storedScore = window.localStorage.getItem(HIGH_SCORE_KEY);
    if (storedScore !== null) {
      const parsedScore = Number(storedScore);
      if (!Number.isSafeInteger(parsedScore) || parsedScore < 0) {
        throw new TypeError("Điểm kỷ lục đã lưu không đúng định dạng.");
      }
      highScore = parsedScore;
    }
  } catch (error) {
    console.error("Không thể đọc điểm kỷ lục mini-game:", error);
    setStatus("Không thể đọc kỷ lục từ bộ nhớ trình duyệt.");
  }
  updateScoreboard();
}

function startGame() {
  window.clearInterval(timerId);
  window.clearTimeout(advanceTimerId);
  currentLevelIndex = 0;
  currentScore = 0;
  remainingSeconds = 60;
  roundResolved = false;
  gameRunning = true;
  elements.startButton.hidden = true;
  elements.selectorInput.disabled = false;
  elements.submitButton.disabled = false;
  elements.timer.textContent = "60s";
  updateScoreboard();
  renderLevel();
  setStatus("Bắt đầu! Nhập bộ chọn rồi nhấn Enter để tưới cây.");
  elements.selectorInput.focus();
  timerId = window.setInterval(() => {
    remainingSeconds -= 1;
    elements.timer.textContent = `${remainingSeconds}s`;
    if (remainingSeconds <= 0) {
      finishGame("Hết giờ! Hãy thử lại để vượt qua nhiều màn hơn.");
    }
  }, 1000);
}

function renderLevel() {
  const level = levels[currentLevelIndex];
  if (!level) {
    return;
  }

  elements.level.textContent = `Màn ${currentLevelIndex + 1} / ${levels.length}`;
  elements.challenge.textContent = level.clue;
  elements.selectorInput.value = "";
  elements.garden.replaceChildren();

  plants.forEach((plant, index) => {
    const element = document.createElement(plant.tag);
    const isWilted = level.wilted.includes(index);
    element.className = `garden-plant ${plant.color}${isWilted ? " wilted" : ""}`;
    element.dataset.color = plant.color;
    element.dataset.age = plant.age;
    element.dataset.biome = plant.biome;
    element.dataset.season = plant.season;
    element.dataset.icon = plant.icon;
    element.setAttribute("role", "img");
    element.setAttribute("aria-label", `${plant.name}, ${isWilted ? "đang héo" : "khỏe mạnh"}`);
    element.title = `${plant.tag}.${plant.color} · [data-age="${plant.age}"] · ${plant.name}`;
    element.textContent = `${plant.tag}.${plant.color}${isWilted ? ".wilted" : ""} · age:${plant.age} · biome:${plant.biome} · season:${plant.season}`;
    elements.garden.append(element);
  });
}

function updateSelectorHighlights() {
  for (const plant of elements.garden.querySelectorAll(".garden-plant")) {
    plant.classList.remove("selector-match");
  }

  const selector = elements.selectorInput.value.trim();
  if (!selector) {
    setStatus("Nhập bộ chọn phù hợp để highlight cây, rồi nhấn Enter.");
    return;
  }

  try {
    const matches = queryGardenSelector(selector);
    for (const match of matches) {
      match.classList.add("selector-match");
    }
    setStatus(`Bộ chọn đang khớp ${matches.length} cây trong khu vườn.`);
  } catch (error) {
    setStatus("Bộ chọn CSS chưa hợp lệ. Hãy kiểm tra cú pháp rồi thử lại.");
  }
}

function submitSelector() {
  if (!gameRunning || roundResolved) {
    return;
  }

  const selector = elements.selectorInput.value.trim();
  if (!selector) {
    setStatus("Hãy nhập một bộ chọn CSS trước khi tưới cây.");
    return;
  }

  let matches;
  try {
    matches = queryGardenSelector(selector);
  } catch (error) {
    setStatus("Bộ chọn CSS chưa hợp lệ. Hãy kiểm tra cú pháp rồi thử lại.");
    return;
  }

  const wiltedPlants = Array.from(elements.garden.querySelectorAll(".garden-plant.wilted"));
  const matchedPlants = new Set(matches);
  const isExactMatch = matches.length === wiltedPlants.length
    && wiltedPlants.every(plant => matchedPlants.has(plant));

  if (!isExactMatch) {
    setStatus(`Chưa chính xác: bộ chọn khớp ${matches.length} cây, cần chọn đúng ${wiltedPlants.length} cây đang héo.`);
    return;
  }

  roundResolved = true;
  for (const plant of wiltedPlants) {
    plant.classList.remove("wilted");
    plant.classList.add("bloomed");
    plant.textContent = plant.textContent.replace(".wilted", "");
    plant.setAttribute("aria-label", plant.getAttribute("aria-label").replace("đang héo", "đã tươi xanh"));
  }

  const pointsEarned = (currentLevelIndex + 1) * 100;
  currentScore += pointsEarned;
  updateScoreboard();
  const highScoreSaved = saveHighScoreIfNeeded();
  setStatus(highScoreSaved
    ? `Chính xác! Đã tưới ${wiltedPlants.length} cây, +${pointsEarned} điểm.`
    : `Đã cộng ${pointsEarned} điểm nhưng không thể lưu kỷ lục vào trình duyệt.`);

  if (currentLevelIndex === levels.length - 1) {
    finishGame("Tuyệt vời! Bạn đã vượt qua cả 15 màn chơi.");
    return;
  }

  advanceTimerId = window.setTimeout(() => {
    if (!gameRunning) {
      return;
    }
    currentLevelIndex += 1;
    roundResolved = false;
    renderLevel();
    setStatus("Màn mới! Hãy tìm bộ chọn chính xác.");
  }, 500);
}

function saveHighScoreIfNeeded() {
  if (currentScore <= highScore) {
    return !highScoreSaveFailed;
  }

  highScore = currentScore;
  updateScoreboard();
  try {
    window.localStorage.setItem(HIGH_SCORE_KEY, String(highScore));
    highScoreSaveFailed = false;
    return true;
  } catch (error) {
    console.error("Không thể lưu điểm kỷ lục mini-game:", error);
    highScoreSaveFailed = true;
    return false;
  }
}

function finishGame(message) {
  if (!gameRunning) {
    return;
  }

  gameRunning = false;
  window.clearInterval(timerId);
  window.clearTimeout(advanceTimerId);
  elements.selectorInput.disabled = true;
  elements.submitButton.disabled = true;
  elements.startButton.hidden = false;
  elements.startButton.textContent = "Chơi lại";
  const storageNotice = highScoreSaveFailed
    ? " Không thể lưu kỷ lục vào bộ nhớ trình duyệt."
    : "";
  setStatus(`${message} Điểm của bạn: ${currentScore} điểm.${storageNotice}`);
}

function queryGardenSelector(selector) {
  return Array.from(document.querySelectorAll(selector))
    .filter(element => elements.garden.contains(element) && element.classList.contains("garden-plant"));
}

function updateScoreboard() {
  elements.score.textContent = String(currentScore);
  elements.highScore.textContent = String(highScore);
}

function setStatus(message) {
  elements.status.textContent = message;
}
