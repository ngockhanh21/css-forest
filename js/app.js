import { analyzeCssQuality, initSandbox } from "./sandbox.js";
import { PLANT_SVGS } from "./plants.js";
import { createForestAmbience } from "./ambience.js";

const elements = {
  ambienceToggle: document.querySelector("#ambience-toggle"),
  ambienceVolume: document.querySelector("#ambience-volume"),
  appShell: document.querySelector(".app-shell"),
  applySolution: document.querySelector("#apply-solution"),
  backHome: document.querySelector("#back-home"),
  boxModelToggle: document.querySelector("#box-model-toggle"),
  capstoneBanner: document.querySelector("#capstone-banner"),
  chapterGrid: document.querySelector("#chapter-grid"),
  chapterFilters: [...document.querySelectorAll("[data-level-filter]")],
  debugBanner: document.querySelector("#debug-banner"),
  chapter: document.querySelector("#lesson-chapter"),
  checkButton: document.querySelector("#check-result"),
  cheatCopyStatus: document.querySelector("#cheat-copy-status"),
  cheatSheet: document.querySelector("#cheat-sheet"),
  cheatSheetBackdrop: document.querySelector("#cheat-sheet-backdrop"),
  closeCheatSheet: document.querySelector("#close-cheat-sheet"),
  closeSolution: document.querySelector("#close-solution"),
  counter: document.querySelector("#lesson-counter"),
  completionRing: document.querySelector("#completion-ring"),
  continueLesson: document.querySelector("#continue-lesson"),
  downloadTerrarium: document.querySelector("#download-terrarium"),
  successDialog: document.querySelector("#success-dialog"),
  successTitle: document.querySelector("#success-title"),
  successMessage: document.querySelector("#success-message"),
  successGrade: document.querySelector("#success-grade"),
  successAdvice: document.querySelector("#success-advice"),
  closeSuccess: document.querySelector("#close-success"),
  htmlEditor: document.querySelector("#html-editor"),
  lessonNav: document.querySelector("#lesson-nav"),
  lessonTitle: document.querySelector("#lesson-title"),
  openCheatSheet: document.querySelector("#open-cheat-sheet"),
  plantReward: document.querySelector("#plant-reward"),
  progress: document.querySelector("#forest-progress"),
  progressCount: document.querySelector("#progress-count"),
  progressPercent: document.querySelector("#progress-percent"),
  totalExp: document.querySelector("#total-exp"),
  heroExp: document.querySelector("#hero-exp"),
  explorerLevel: document.querySelector("#explorer-level"),
  homeView: document.querySelector("#home-view"),
  workspaceView: document.querySelector("#workspace-view"),
  homeNav: document.querySelector("#home-nav"),
  workspaceNav: document.querySelector("#workspace-nav"),
  nextLesson: document.querySelector("#next-lesson"),
  workspaceExp: document.querySelector("#workspace-exp"),
  experienceStatus: document.querySelector("#experience-status"),
  hintButton: document.querySelector("#hint-button"),
  hintButtonLabel: document.querySelector("#hint-button-label"),
  hintCount: document.querySelector("#hint-count"),
  hintMessage: document.querySelector("#hint-message"),
  learnerName: document.querySelector("#learner-name"),
  sandboxStatus: document.querySelector("#sandbox-status"),
  preview: document.querySelector("#sandbox-preview"),
  challenge: document.querySelector("#challenge-text"),
  theory: document.querySelector("#theory-content"),
  weatherSelect: document.querySelector("#weather-select"),
  shareButton: document.querySelector("#share-work"),
  themeToggle: document.querySelector("#theme-toggle"),
  workspaceHeader: document.querySelector(".workspace-header"),
  workspace: document.querySelector("#workspace"),
  cssEditor: document.querySelector("#css-editor"),
  resetButton: document.querySelector("#reset-code"),
  solutionButton: document.querySelector("#solution-button"),
  solutionCss: document.querySelector("#solution-css"),
  solutionDialog: document.querySelector("#solution-dialog"),
  terrariumExportStatus: document.querySelector("#terrarium-export-status"),
  openTerrarium: document.querySelector("#open-terrarium"),
  terrariumDialog: document.querySelector("#terrarium-dialog"),
  closeTerrarium: document.querySelector("#close-terrarium"),
  terrariumSummary: document.querySelector("#terrarium-summary"),
  plantCollection: document.querySelector("#plant-collection"),
  storageStatus: document.querySelector("#storage-status")
};

const PROGRESS_STORAGE_KEY = "css-forest-progress-v1";
const THEME_STORAGE_KEY = "css-forest-theme-v1";
const LEGACY_LESSON_IDS = {
  "chap1-syntax-selectors": "chap1-syntax",
  "chap3-clamp": "chap3-has-selector"
};
const completedLessons = new Set();
const failedAttemptsByLesson = new Map();
let lessons = [];
let currentLesson = null;
let currentHintIndex = 0;
let activeChapterFilter = "all";
let switchTimer;
let storageReadFailed = false;
let experienceStatusTimer;
let sharedWork = null;
let sharedWorkError = "";
const ambience = createForestAmbience();

const sandbox = initSandbox({
  htmlEditor: elements.htmlEditor,
  cssEditor: elements.cssEditor,
  preview: elements.preview,
  boxModelToggle: elements.boxModelToggle
});

elements.checkButton.addEventListener("click", checkCurrentLesson);
elements.resetButton.addEventListener("click", resetLessonCode);
elements.cssEditor.addEventListener("keydown", handleCssEditorTab);
elements.shareButton.addEventListener("click", shareCurrentWork);
elements.weatherSelect.addEventListener("change", changeWeather);
elements.closeSuccess.addEventListener("click", () => elements.successDialog.close());
elements.successDialog.addEventListener("click", event => {
  if (event.target === elements.successDialog) {
    elements.successDialog.close();
  }
});
elements.openTerrarium.addEventListener("click", () => {
  renderTerrarium();
  elements.terrariumDialog.showModal();
});
elements.homeNav.addEventListener("click", showHomeView);
elements.workspaceNav.addEventListener("click", showWorkspaceView);
elements.backHome.addEventListener("click", showHomeView);
elements.continueLesson.addEventListener("click", showWorkspaceView);
elements.nextLesson.addEventListener("click", continueToNextLesson);
for (const filterButton of elements.chapterFilters) {
  filterButton.addEventListener("click", () => {
    activeChapterFilter = filterButton.dataset.levelFilter;
    for (const button of elements.chapterFilters) {
      button.setAttribute("aria-pressed", String(button === filterButton));
    }
    renderChapterCards();
  });
}
elements.hintButton.addEventListener("click", revealNextHint);
elements.solutionButton.addEventListener("click", openSolution);
elements.closeSolution.addEventListener("click", () => elements.solutionDialog.close());
elements.applySolution.addEventListener("click", applyCurrentSolution);
elements.solutionDialog.addEventListener("click", event => {
  if (event.target === elements.solutionDialog) {
    elements.solutionDialog.close();
  }
});
elements.downloadTerrarium.addEventListener("click", exportTerrariumCard);
elements.closeTerrarium.addEventListener("click", () => elements.terrariumDialog.close());
elements.terrariumDialog.addEventListener("click", event => {
  if (event.target === elements.terrariumDialog) {
    elements.terrariumDialog.close();
  }
});
elements.themeToggle.addEventListener("click", toggleForestTheme);
elements.ambienceToggle.addEventListener("click", toggleAmbience);
elements.ambienceVolume.addEventListener("input", () => {
  ambience.setVolume(Number(elements.ambienceVolume.value) / 100);
});
elements.openCheatSheet.addEventListener("click", () => setCheatSheetOpen(true));
elements.closeCheatSheet.addEventListener("click", () => setCheatSheetOpen(false));
elements.cheatSheetBackdrop.addEventListener("click", () => setCheatSheetOpen(false));
elements.cheatSheet.addEventListener("click", copyPaletteColor);
document.addEventListener("keydown", event => {
  if (!elements.cheatSheet.classList.contains("is-open")) {
    return;
  }
  if (event.key === "Escape") {
    setCheatSheetOpen(false);
  } else if (event.key === "Tab") {
    keepFocusInsideCheatSheet(event);
  }
});
initializeForestTheme();
applyWeather(elements.weatherSelect.value);
loadCurriculum();
document.addEventListener("DOMContentLoaded", readSharedWorkFromHash, { once: true });
if (document.readyState === "complete") {
  readSharedWorkFromHash();
}

function initializeForestTheme() {
  let darkMode = false;
  try {
    darkMode = window.localStorage.getItem(THEME_STORAGE_KEY) === "dark";
  } catch (error) {
    console.error("Không thể đọc tùy chọn giao diện:", error);
    showExperienceStatus("Không thể đọc tùy chọn giao diện đã lưu.");
  }
  applyForestTheme(darkMode);
}

function toggleForestTheme() {
  const darkMode = !document.body.classList.contains("dark-forest");
  applyForestTheme(darkMode);
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, darkMode ? "dark" : "light");
  } catch (error) {
    console.error("Không thể lưu tùy chọn giao diện:", error);
    showExperienceStatus("Không thể lưu tùy chọn giao diện vào bộ nhớ trình duyệt.");
  }
}

function applyForestTheme(darkMode) {
  document.body.classList.toggle("dark-forest", darkMode);
  elements.themeToggle.setAttribute("aria-pressed", String(darkMode));
  elements.themeToggle.setAttribute(
    "aria-label",
    `Chuyển sang ${darkMode ? "Nắng sớm" : "Đêm rừng"}`
  );
  const icon = document.createElement("span");
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = darkMode ? "☀" : "☾";
  elements.themeToggle.replaceChildren(
    icon,
    document.createTextNode(darkMode ? " Nắng sớm" : " Đêm rừng")
  );
  document.querySelector('meta[name="theme-color"]').content = darkMode ? "#111C16" : "#E8EFE5";
}

async function toggleAmbience() {
  elements.ambienceToggle.disabled = true;
  try {
    if (ambience.isPlaying) {
      ambience.stop();
    } else {
      await ambience.start();
    }
    const isPlaying = ambience.isPlaying;
    elements.ambienceToggle.setAttribute("aria-pressed", String(isPlaying));
    elements.ambienceToggle.textContent = `Chim rừng: ${isPlaying ? "Bật" : "Tắt"}`;
    showExperienceStatus(isPlaying ? "Đang phát tiếng chim rừng tổng hợp." : "");
  } catch (error) {
    console.error("Không thể khởi động âm thanh rừng:", error);
    showExperienceStatus(error.message || "Không thể phát âm thanh rừng trên trình duyệt này.");
  } finally {
    elements.ambienceToggle.disabled = false;
  }
}

function setCheatSheetOpen(open) {
  elements.cheatSheet.classList.toggle("is-open", open);
  elements.cheatSheet.setAttribute("aria-hidden", String(!open));
  elements.openCheatSheet.setAttribute("aria-expanded", String(open));
  elements.cheatSheetBackdrop.hidden = !open;
  document.body.classList.toggle("cheat-sheet-open", open);
  if (open) {
    elements.appShell.setAttribute("inert", "");
    elements.cheatSheet.removeAttribute("inert");
    elements.closeCheatSheet.focus();
  } else {
    elements.appShell.removeAttribute("inert");
    elements.cheatSheet.setAttribute("inert", "");
    elements.openCheatSheet.focus();
  }
}

function keepFocusInsideCheatSheet(event) {
  const focusableElements = elements.cheatSheet.querySelectorAll(
    'button:not(:disabled), input:not(:disabled), [href], [tabindex]:not([tabindex="-1"])'
  );
  const first = focusableElements[0];
  const last = focusableElements[focusableElements.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

async function copyPaletteColor(event) {
  const button = event.target instanceof Element
    ? event.target.closest("[data-copy-color]")
    : null;
  if (!button) {
    return;
  }

  const color = button.dataset.copyColor;
  try {
    await navigator.clipboard.writeText(color);
    elements.cheatCopyStatus.textContent = `Đã sao chép ${color}.`;
  } catch (error) {
    console.error("Không thể sao chép mã màu:", error);
    elements.cheatCopyStatus.textContent = "Không thể sao chép mã màu. Hãy chọn và sao chép thủ công.";
  }
}

function showExperienceStatus(message) {
  window.clearTimeout(experienceStatusTimer);
  elements.experienceStatus.textContent = message;
  if (message) {
    experienceStatusTimer = window.setTimeout(() => {
      elements.experienceStatus.textContent = "";
    }, 5000);
  }
}

async function loadCurriculum() {
  try {
    const response = await fetch("./data/curriculum.json");
    if (!response.ok) {
      throw new Error(`Không thể tải lộ trình học (${response.status}).`);
    }

    const curriculum = await response.json();
    if (!Array.isArray(curriculum) || curriculum.length === 0) {
      throw new Error("Dữ liệu lộ trình học không có bài học nào.");
    }
    const plantLessons = curriculum.filter(lesson => lesson.type !== "debug");
    const invalidPlants = plantLessons.filter(lesson =>
      !lesson.plantId || !lesson.plantDescription || !PLANT_SVGS[lesson.plantId]);
    const plantIds = plantLessons.map(lesson => lesson.plantId);
    if (invalidPlants.length > 0) {
      throw new Error(`Thiếu minh họa hoặc mô tả thực vật cho: ${invalidPlants.map(lesson => lesson.id).join(", ")}.`);
    }
    if (new Set(plantIds).size !== plantIds.length) {
      throw new Error("Mỗi bài học cần một plantId riêng biệt.");
    }
    const invalidPracticeData = curriculum.filter(lesson =>
      !Array.isArray(lesson.hints)
      || lesson.hints.length !== 3
      || lesson.hints.some(hint => typeof hint !== "string" || !hint.trim())
      || typeof lesson.solutionCss !== "string"
      || !lesson.solutionCss.trim());
    if (invalidPracticeData.length > 0) {
      throw new Error(`Thiếu ba gợi ý hoặc lời giải cho: ${invalidPracticeData.map(lesson => lesson.id).join(", ")}.`);
    }

    const lessonsByChapter = new Map();
    for (const lesson of curriculum) {
      if (!lessonsByChapter.has(lesson.chapter)) {
        lessonsByChapter.set(lesson.chapter, []);
      }
      lessonsByChapter.get(lesson.chapter).push(lesson);
    }
    for (const [chapterName, chapterLessons] of lessonsByChapter) {
      const endingLessons = chapterLessons.filter(lesson =>
        lesson.type === "debug" || lesson.isCapstone === true);
      if (endingLessons.length !== 1 || endingLessons[0] !== chapterLessons[chapterLessons.length - 1]) {
        throw new Error(`Chương "${chapterName}" cần có đúng một bài Debug hoặc Capstone ở bài cuối.`);
      }
    }

    lessons = curriculum;
    const savedProgress = readSavedProgress();
    const lessonIds = new Set(lessons.map(lesson => lesson.id));
    for (const lessonId of savedProgress.completedLessonIds) {
      const currentLessonId = LEGACY_LESSON_IDS[lessonId] || lessonId;
      if (lessonIds.has(currentLessonId)) {
        completedLessons.add(currentLessonId);
      }
    }

    elements.counter.textContent = `${lessons.length} bài học`;
    elements.openTerrarium.disabled = false;
    updateProgress();
    const restoredLessonId = LEGACY_LESSON_IDS[savedProgress.currentLessonId] || savedProgress.currentLessonId;
    const restoredLesson = lessons.find(lesson => lesson.id === restoredLessonId);
    selectLesson(restoredLesson || lessons[0], false);
    applyPendingSharedWork();
    if (sharedWorkError) {
      setSandboxStatus(sharedWorkError, "error");
    }
  } catch (error) {
    console.error("Không thể khởi tạo lộ trình CSS Forest:", error);
    elements.lessonNav.innerHTML = "";
    const message = document.createElement("p");
    message.className = "loading-message";
    message.setAttribute("role", "alert");
    message.textContent = "Không tải được lộ trình. Hãy kiểm tra tệp curriculum.json rồi tải lại trang.";
    elements.lessonNav.append(message);
    elements.chapterGrid.replaceChildren(message.cloneNode(true));
    elements.sandboxStatus.textContent = "Lộ trình học chưa sẵn sàng.";
  }
}

function renderNavigation(activeLesson = currentLesson || lessons[0]) {
  if (!activeLesson) {
    return;
  }
  const chapterLessons = lessons.filter(lesson => lesson.chapterId === activeLesson.chapterId);
  const fragment = document.createDocumentFragment();
  for (const [index, lesson] of chapterLessons.entries()) {
    const button = document.createElement("button");
    button.className = "lesson-link";
    if (lesson.isCapstone) {
      button.classList.add("lesson-link--capstone");
    }
    if (lesson.type === "debug") {
      button.classList.add("lesson-link--debug");
    }
    button.type = "button";
    button.dataset.lessonId = lesson.id;
    button.setAttribute(
      "aria-label",
      lesson.isCapstone
        ? `${lesson.title} — Thử thách Tổng hợp Tầng Rừng`
        : lesson.type === "debug"
          ? `${lesson.title} — Nhiệm vụ Cứu Rừng (Debug)`
          : lesson.title
    );
    button.addEventListener("click", () => selectLesson(lesson));

    const status = document.createElement("span");
    status.className = "lesson-status-icon";
    status.setAttribute("aria-hidden", "true");
    if (completedLessons.has(lesson.id)) {
      status.classList.add("lesson-status-icon--done");
      status.replaceChildren(createLeafIcon());
    } else {
      status.textContent = String(index + 1).padStart(2, "0");
    }

    const title = document.createElement("span");
    title.className = "lesson-name";
    title.textContent = lesson.title;
    button.append(status, title);

    if (lesson.isCapstone || lesson.type === "debug") {
      const badge = document.createElement("span");
      badge.className = lesson.isCapstone ? "capstone-badge" : "debug-badge";
      badge.setAttribute("aria-hidden", "true");
      badge.textContent = lesson.isCapstone ? "Tổng hợp" : "Debug";
      button.append(badge);
    }

    if (lesson.id === activeLesson.id) {
      button.setAttribute("aria-current", "page");
    }
    fragment.append(button);
  }

  elements.lessonNav.replaceChildren(fragment);
}

function renderChapterCards() {
  if (lessons.length === 0) {
    return;
  }

  const chapters = [...new Map(lessons.map(lesson => [lesson.chapterId, lesson])).values()]
    .sort((left, right) => left.chapterId - right.chapterId);
  const fragment = document.createDocumentFragment();
  for (const chapterLesson of chapters) {
    const chapterLessons = lessons.filter(lesson => lesson.chapterId === chapterLesson.chapterId);
    if (activeChapterFilter !== "all" && getChapterLevelFilter(chapterLesson.chapterId) !== activeChapterFilter) {
      continue;
    }

    const completedCount = chapterLessons.filter(lesson => completedLessons.has(lesson.id)).length;
    const duration = chapterLessons.reduce((total, lesson) =>
      total + (Number.parseInt(lesson.duration, 10) || 0), 0);
    const exp = chapterLessons.reduce((total, lesson) => total + lesson.exp, 0);
    const card = document.createElement("article");
    card.className = "chapter-card";
    card.dataset.chapterId = String(chapterLesson.chapterId);

    const art = document.createElement("div");
    art.className = "chapter-art";
    art.setAttribute("aria-hidden", "true");
    art.innerHTML = PLANT_SVGS[chapterLesson.plantId];

    const metadata = document.createElement("div");
    metadata.className = "chapter-card-content";
    const eyebrow = document.createElement("div");
    eyebrow.className = "chapter-card-kicker";
    const chapterNumber = document.createElement("span");
    chapterNumber.textContent = `CHƯƠNG ${String(chapterLesson.chapterId).padStart(2, "0")}`;
    const level = document.createElement("span");
    level.className = `level-badge level-badge--${getChapterLevelFilter(chapterLesson.chapterId)}`;
    level.textContent = chapterLesson.chapterLevel;
    eyebrow.append(chapterNumber, level);

    const title = document.createElement("h3");
    title.textContent = chapterLesson.chapter.replace(/^Chương \d+:\s*/, "");
    const summary = document.createElement("p");
    summary.className = "chapter-summary";
    summary.textContent = chapterLesson.chapterSummary;

    const progressHeading = document.createElement("div");
    progressHeading.className = "chapter-progress-heading";
    const progressLabel = document.createElement("span");
    progressLabel.textContent = `${completedCount}/${chapterLessons.length} bài học`;
    const percent = document.createElement("span");
    percent.textContent = `${Math.round(completedCount / chapterLessons.length * 100)}%`;
    progressHeading.append(progressLabel, percent);

    const progress = document.createElement("progress");
    progress.className = "chapter-progress";
    progress.max = chapterLessons.length;
    progress.value = completedCount;
    progress.setAttribute("aria-label", `Tiến độ chương ${chapterLesson.chapterId}`);

    const stats = document.createElement("div");
    stats.className = "chapter-stats";
    const durationLabel = document.createElement("span");
    durationLabel.textContent = `${duration} phút`;
    const expLabel = document.createElement("span");
    expLabel.textContent = `${exp} EXP`;
    stats.append(durationLabel, expLabel);

    const enter = document.createElement("button");
    enter.className = "chapter-enter";
    enter.type = "button";
    enter.textContent = "Vào chương học →";
    enter.addEventListener("click", () => {
      const lesson = currentLesson?.chapterId === chapterLesson.chapterId
        ? currentLesson
        : chapterLessons.find(item => !completedLessons.has(item.id)) || chapterLessons[0];
      selectLesson(lesson, false);
      showWorkspaceView();
    });

    metadata.append(eyebrow, title, summary, progressHeading, progress, stats, enter);
    card.append(art, metadata);
    fragment.append(card);
  }

  elements.chapterGrid.replaceChildren(fragment);
}

function getChapterLevelFilter(chapterId) {
  if (chapterId <= 3) {
    return "basic";
  }
  return chapterId <= 7 ? "intermediate" : "advanced";
}

function showHomeView() {
  elements.homeView.hidden = false;
  elements.workspaceView.hidden = true;
  elements.homeNav.setAttribute("aria-current", "page");
  elements.workspaceNav.removeAttribute("aria-current");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showWorkspaceView() {
  if (!currentLesson && lessons.length > 0) {
    selectLesson(lessons[0], false);
  }
  elements.homeView.hidden = true;
  elements.workspaceView.hidden = false;
  elements.workspaceNav.setAttribute("aria-current", "page");
  elements.homeNav.removeAttribute("aria-current");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function continueToNextLesson() {
  if (!currentLesson) {
    return;
  }
  const currentIndex = lessons.findIndex(lesson => lesson.id === currentLesson.id);
  const nextLesson = lessons[currentIndex + 1];
  if (nextLesson) {
    selectLesson(nextLesson);
  }
}

function selectLesson(lesson, animate = true) {
  clearTimeout(switchTimer);
  persistProgress(lesson.id);

  if (animate) {
    elements.workspace.classList.add("is-switching");
    switchTimer = window.setTimeout(() => {
      renderLesson(lesson);
      elements.workspace.classList.remove("is-switching");
    }, 110);
  } else {
    renderLesson(lesson);
  }
}

function renderLesson(lesson) {
  elements.chapter.textContent = lesson.chapter;
  const chapterLessonIndex = lessons
    .filter(item => item.chapterId === lesson.chapterId)
    .findIndex(item => item.id === lesson.id);
  elements.workspaceExp.textContent =
    `Chương ${lesson.chapterId} / 10 · Bài ${chapterLessonIndex + 1} / 5`;
  elements.continueLesson.textContent = `Tiếp tục bài đang học →`;
  elements.nextLesson.disabled = lessons[lessons.length - 1]?.id === lesson.id;
  elements.nextLesson.textContent = elements.nextLesson.disabled ? "Đã đến bài cuối" : "Bài tiếp theo →";
  elements.capstoneBanner.hidden = !lesson.isCapstone;
  const isDebugLesson = lesson.type === "debug";
  elements.debugBanner.hidden = !isDebugLesson;
  elements.plantReward.parentElement.hidden = isDebugLesson;
  elements.workspaceHeader.classList.toggle("workspace-header--capstone", Boolean(lesson.isCapstone));
  elements.workspaceHeader.classList.toggle("workspace-header--debug", isDebugLesson);
  elements.lessonTitle.textContent = lesson.title;
  elements.theory.innerHTML = lesson.theoryHtml;
  elements.challenge.textContent = lesson.challengeText;
  elements.plantReward.textContent = lesson.plantReward || "";
  currentLesson = lesson;
  elements.htmlEditor.value = lesson.starterHtml;
  elements.cssEditor.value = lesson.starterCss;
  sandbox.setDebugMode(isDebugLesson);
  elements.sandboxStatus.textContent = "Bản xem trước cập nhật khi bạn viết.";
  elements.sandboxStatus.className = "sandbox-status";
  elements.checkButton.disabled = completedLessons.has(lesson.id);
  elements.checkButton.textContent = completedLessons.has(lesson.id)
    ? "Đã hoàn thành"
    : "Kiểm tra kết quả";
  elements.resetButton.disabled = false;
  currentHintIndex = 0;
  updateHintInterface();
  elements.solutionButton.hidden = (failedAttemptsByLesson.get(lesson.id) || 0) < 3;
  renderNavigation(lesson);

  elements.htmlEditor.dispatchEvent(new Event("input", { bubbles: true }));
  elements.cssEditor.dispatchEvent(new Event("input", { bubbles: true }));
}

async function shareCurrentWork() {
  if (!currentLesson || elements.shareButton.disabled) {
    return;
  }

  elements.shareButton.disabled = true;
  try {
    if (!navigator.clipboard || typeof navigator.clipboard.writeText !== "function") {
      throw new Error("Clipboard API không khả dụng trong trình duyệt này.");
    }

    const shareData = JSON.stringify({
      lessonId: currentLesson.id,
      userCss: elements.cssEditor.value
    });
    const encodedShare = btoa(encodeURIComponent(shareData));
    const shareUrl = new URL(window.location.href);
    shareUrl.hash = `share=${encodedShare}`;
    await navigator.clipboard.writeText(shareUrl.href);
    window.history.replaceState(null, "", shareUrl.href);
    setSandboxStatus("Đã sao chép đường link bài làm!", "success");
  } catch (error) {
    console.error("Không thể chia sẻ bài làm:", error);
    setSandboxStatus("Không thể sao chép đường link bài làm. Hãy kiểm tra quyền Clipboard của trình duyệt.", "error");
  } finally {
    elements.shareButton.disabled = false;
  }
}

function readSharedWorkFromHash() {
  if (!window.location.hash.startsWith("#share=")) {
    return;
  }

  try {
    const encodedShare = window.location.hash.slice("#share=".length);
    const sharedData = JSON.parse(decodeURIComponent(atob(encodedShare)));
    if (
      !sharedData
      || typeof sharedData.lessonId !== "string"
      || typeof sharedData.userCss !== "string"
    ) {
      throw new Error("Dữ liệu chia sẻ không đúng định dạng.");
    }
    sharedWork = sharedData;
    applyPendingSharedWork();
  } catch (error) {
    console.error("Không thể đọc bài làm được chia sẻ:", error);
    sharedWorkError = "Đường link bài làm không hợp lệ hoặc đã bị hỏng.";
    setSandboxStatus(sharedWorkError, "error");
  }
}

function applyPendingSharedWork() {
  if (!sharedWork || lessons.length === 0) {
    return;
  }

  const lesson = lessons.find(item => item.id === sharedWork.lessonId);
  if (!lesson) {
    sharedWork = null;
    setSandboxStatus("Bài học trong đường link chia sẻ không tồn tại.", "error");
    return;
  }

  const userCss = sharedWork.userCss;
  sharedWork = null;
  selectLesson(lesson, false);
  elements.cssEditor.value = userCss;
  elements.cssEditor.dispatchEvent(new Event("input", { bubbles: true }));
  showWorkspaceView();
  setSandboxStatus("Đã tải mã CSS được chia sẻ. Bản xem trước đang cập nhật.");
}

function changeWeather() {
  const selectedWeather = elements.weatherSelect.value;
  if (selectedWeather === "rainbow" && completedLessons.size !== lessons.length) {
    elements.weatherSelect.value = "sunny";
    applyWeather("sunny");
    showExperienceStatus("Cầu Vồng Sau Mưa sẽ mở khóa khi hoàn thành 100% chương trình.");
    return;
  }

  applyWeather(selectedWeather);
}

function applyWeather(weather) {
  document.body.dataset.weather = weather;
  elements.weatherSelect.value = weather;
}

function revealNextHint() {
  if (!currentLesson || currentHintIndex >= currentLesson.hints.length) {
    return;
  }

  currentHintIndex += 1;
  updateHintInterface();
}

function updateHintInterface() {
  const hints = currentLesson?.hints || [];
  elements.hintCount.textContent = `${currentHintIndex}/${hints.length || 3}`;
  elements.hintButtonLabel.textContent = currentHintIndex >= hints.length
    ? "Đã mở đủ gợi ý"
    : currentHintIndex === 0
      ? "Gợi ý từ Kiểm lâm"
      : "Xem gợi ý tiếp theo";
  elements.hintButton.disabled = !currentLesson || currentHintIndex >= hints.length;
  elements.hintMessage.textContent = currentHintIndex
    ? `Gợi ý ${currentHintIndex}/3: ${hints[currentHintIndex - 1]}`
    : "Mở từng gợi ý khi bạn cần thêm manh mối.";
}

function openSolution() {
  if (!currentLesson || elements.solutionButton.hidden) {
    return;
  }

  elements.solutionCss.textContent = currentLesson.solutionCss;
  elements.solutionDialog.showModal();
}

function applyCurrentSolution() {
  if (!currentLesson) {
    return;
  }

  elements.cssEditor.value = currentLesson.solutionCss;
  elements.cssEditor.dispatchEvent(new Event("input", { bubbles: true }));
  elements.solutionDialog.close();
  elements.cssEditor.focus();
  setSandboxStatus("Đã áp dụng lời giải mẫu. Hãy xem lại mã và kiểm tra kết quả.");
}

function resetLessonCode() {
  if (!currentLesson) {
    return;
  }

  elements.htmlEditor.value = currentLesson.starterHtml;
  elements.cssEditor.value = currentLesson.starterCss;
  elements.htmlEditor.dispatchEvent(new Event("input", { bubbles: true }));
  elements.cssEditor.dispatchEvent(new Event("input", { bubbles: true }));
  setSandboxStatus("Đã khôi phục mã gốc của bài học.");
}

async function checkCurrentLesson() {
  const lesson = currentLesson;
  if (!lesson || elements.checkButton.disabled) {
    return;
  }

  elements.checkButton.disabled = true;
  elements.resetButton.disabled = true;
  elements.htmlEditor.disabled = true;
  elements.cssEditor.disabled = true;
  for (const button of elements.lessonNav.querySelectorAll(".lesson-link")) {
    button.disabled = true;
  }
  setSandboxStatus("Đang kiểm tra bài thực hành...");

  try {
    await sandbox.updateNow();
    if (currentLesson !== lesson) {
      return;
    }

    const failures = await validateLesson(lesson);
    if (currentLesson !== lesson) {
      return;
    }

    if (failures.length > 0) {
      const attempts = recordFailedAttempt(lesson);
      const details = failures
        .map(({ selector, property, expected, actual }) =>
          `${selector} — ${property}: cần ${expected}, hiện tại ${actual}`)
        .join(" | ");
      setSandboxStatus(`Chưa đạt (lần ${attempts}). Hãy kiểm tra: ${details}`, "error");
      return;
    }

    const quality = analyzeCssQuality(elements.cssEditor.value);
    completeLesson(lesson);
    showCompletionDialog(lesson, quality);
    const rewardMessage = lesson.type === "debug"
      ? "Bạn đã hoàn thành nhiệm vụ sửa lỗi CSS."
      : `Bạn đã mở khóa ${lesson.plantReward}.`;
    setSandboxStatus(`Tuyệt vời! ${rewardMessage} Độ tinh khiết mã nguồn: ${quality.score}/100.`, "success");
  } catch (error) {
    console.error("Không thể kiểm tra bài thực hành:", error);
    setSandboxStatus("Không thể kiểm tra bản xem trước. Hãy tải lại bài học rồi thử lại.", "error");
  } finally {
    elements.htmlEditor.disabled = false;
    elements.cssEditor.disabled = false;
    elements.resetButton.disabled = false;
    for (const button of elements.lessonNav.querySelectorAll(".lesson-link")) {
      button.disabled = false;
    }
    if (currentLesson === lesson) {
      elements.checkButton.disabled = completedLessons.has(lesson.id);
    }
  }
}

function recordFailedAttempt(lesson) {
  const attempts = (failedAttemptsByLesson.get(lesson.id) || 0) + 1;
  failedAttemptsByLesson.set(lesson.id, attempts);
  if (attempts >= 3 && currentLesson === lesson) {
    elements.solutionButton.hidden = false;
  }
  return attempts;
}

async function validateLesson(lesson) {
  const frame = elements.preview;
  const frameDocument = frame.contentDocument;
  const frameWindow = frame.contentWindow;
  if (!frameDocument || !frameWindow || !frameDocument.body) {
    throw new Error("Không truy cập được nội dung iframe xem trước.");
  }

  const originalWidth = frame.style.width;
  const failures = [];
  try {
    for (const rule of lesson.validationRules) {
      const testWidth = getValidationViewportWidth(rule, lesson.validationRules);
      if (testWidth !== null) {
        frame.style.width = `${testWidth}px`;
        await nextFrame();
      }

      failures.push(...evaluateRule(frameDocument, frameWindow, rule));
    }
  } finally {
    frame.style.width = originalWidth;
  }

  return failures;
}

function evaluateRule(frameDocument, frameWindow, rule) {
  const pseudoElementMatch = rule.selector.match(/::(before|after|first-line|first-letter|marker|placeholder|selection)\s*$/i);
  const pseudoElement = pseudoElementMatch ? `::${pseudoElementMatch[1]}` : "";
  const selectorWithoutPseudoElement = pseudoElement
    ? rule.selector.replace(/::(before|after|first-line|first-letter|marker|placeholder|selection)\s*$/i, "")
    : rule.selector;
  const selectorWithoutState = selectorWithoutPseudoElement.replace(/:(?:hover|focus-visible|active)\b/g, "");

  let element;
  try {
    element = frameDocument.querySelector(selectorWithoutState);
  } catch (error) {
    return [{
      selector: rule.selector,
      property: rule.property,
      expected: rule.expected,
      actual: `bộ chọn không hợp lệ (${error.message})`
    }];
  }

  if (!element) {
    return [{
      selector: rule.selector,
      property: rule.property,
      expected: rule.expected,
      actual: "không tìm thấy phần tử"
    }];
  }

  const cleanup = applyValidationState(frameDocument, rule.selector, element);
  try {
    const computedStyle = frameWindow.getComputedStyle(element, pseudoElement || null);
    const properties = expandProperties(rule.property);
    const mismatches = [];

    for (const property of properties) {
      const cssProperty = toCssPropertyName(property);
      const actual = computedStyle.getPropertyValue(cssProperty).trim();
      const expected = normalizeExpectedValue(
        frameDocument,
        frameWindow,
        element,
        cssProperty,
        String(rule.expected)
      );

      if (!valuesMatch(actual, expected, cssProperty, String(rule.expected))) {
        mismatches.push({
          selector: rule.selector,
          property,
          expected,
          actual: actual || "chưa được thiết lập"
        });
      }
    }

    return mismatches;
  } finally {
    cleanup();
  }
}

function applyValidationState(frameDocument, selector, target) {
  const stateMatch = /:(hover|focus-visible|active)\b/.exec(selector);
  if (!stateMatch) {
    return () => {};
  }

  const stateOwnerSelector = selector.slice(0, stateMatch.index).trim();
  const stateOwner = frameDocument.querySelector(stateOwnerSelector);
  if (!stateOwner) {
    return () => {};
  }

  const stateClass = `css-forest-state-check-${Date.now()}`;
  const stateStyle = frameDocument.createElement("style");
  stateStyle.textContent = `${elements.cssEditor.value.replace(/:(?:hover|focus-visible|active)\b/g, `.${stateClass}`)}\n.${stateClass} { transition: none !important; }`;
  stateOwner.classList.add(stateClass);
  frameDocument.head.append(stateStyle);

  return () => {
    stateOwner.classList.remove(stateClass);
    stateStyle.remove();
  };
}

function expandProperties(property) {
  const shorthandProperties = {
    margin: ["marginTop", "marginRight", "marginBottom", "marginLeft"],
    padding: ["paddingTop", "paddingRight", "paddingBottom", "paddingLeft"]
  };
  return shorthandProperties[property] || [property];
}

function toCssPropertyName(property) {
  if (property.startsWith("--")) {
    return property;
  }
  return property.replace(/[A-Z]/g, match => `-${match.toLowerCase()}`);
}

function normalizeExpectedValue(frameDocument, frameWindow, element, property, expected) {
  if (property.startsWith("--")) {
    return expected.trim();
  }

  const probe = frameDocument.createElement(element.tagName || "div");
  const targetStyle = frameWindow.getComputedStyle(element);
  const rect = element.getBoundingClientRect();
  probe.style.position = "fixed";
  probe.style.visibility = "hidden";
  probe.style.pointerEvents = "none";
  probe.style.boxSizing = targetStyle.boxSizing;
  probe.style.width = `${rect.width}px`;
  probe.style.height = `${rect.height}px`;
  probe.style.fontSize = targetStyle.fontSize;
  probe.style.fontFamily = targetStyle.fontFamily;
  probe.style.fontWeight = targetStyle.fontWeight;
  probe.style.lineHeight = targetStyle.lineHeight;
  probe.style.padding = targetStyle.padding;
  probe.style.border = targetStyle.border;

  if (property === "grid-template-columns") {
    probe.style.display = "grid";
    probe.style.gap = targetStyle.gap;
  }

  probe.style.setProperty(property, expected);
  if (!probe.style.getPropertyValue(property)) {
    return expected.trim();
  }

  (element.parentElement || frameDocument.body).append(probe);
  const normalized = frameWindow.getComputedStyle(probe).getPropertyValue(property).trim();
  probe.remove();
  return normalized || expected.trim();
}

function valuesMatch(actual, expected, property, originalExpected) {
  const actualValue = actual.replace(/\s+/g, " ").trim();
  const expectedValue = expected.replace(/\s+/g, " ").trim();
  if (
    property === "grid-template-columns"
    && originalExpected.trim() === "subgrid"
    && actualValue.startsWith("subgrid")
  ) {
    return true;
  }
  if (actualValue === expectedValue) {
    return true;
  }

  if (property === "grid-template-columns") {
    return gridTracksMatch(actualValue, originalExpected)
      || gridTracksMatch(actualValue, expectedValue);
  }

  if (property.startsWith("--") || property === "content") {
    return actualValue.toLowerCase() === expectedValue.toLowerCase();
  }

  return false;
}

function gridTracksMatch(actual, expected) {
  const expectedTracks = expandGridRepeat(expected);
  const actualTracks = actual.match(/-?\d*\.?\d+(?:px|fr)\b/gi);
  if (!actualTracks || actualTracks.length !== expectedTracks.length) {
    return false;
  }

  const expectedValues = expectedTracks.map(track => track.match(/^(\d*\.?\d+)(px|fr)$/i));
  const actualValues = actualTracks.map(track => track.match(/^(\d*\.?\d+)(px|fr)$/i));
  if (expectedValues.some(value => !value) || actualValues.some(value => !value)) {
    return false;
  }

  const fixedTracksMatch = expectedValues.every((match, index) =>
    match[2].toLowerCase() !== "px"
    || (
      actualValues[index][2].toLowerCase() === "px"
      && Math.abs(Number(match[1]) - Number(actualValues[index][1])) <= 0.5
    ));
  if (!fixedTracksMatch) {
    return false;
  }

  const fractionalIndexes = expectedValues
    .map((match, index) => match[2].toLowerCase() === "fr" ? index : -1)
    .filter(index => index !== -1);
  if (fractionalIndexes.length === 0) {
    return true;
  }

  if (fractionalIndexes.every(index => actualValues[index][2].toLowerCase() === "fr")) {
    return fractionalIndexes.every(index =>
      Number(expectedValues[index][1]) === Number(actualValues[index][1]));
  }

  const actualFractionTotal = fractionalIndexes.reduce((total, index) =>
    total + Number(actualValues[index][1]), 0);
  const expectedFractionTotal = fractionalIndexes.reduce((total, index) =>
    total + Number(expectedValues[index][1]), 0);
  return actualFractionTotal > 0 && fractionalIndexes.every(index =>
    Math.abs(
      Number(actualValues[index][1]) / actualFractionTotal
      - Number(expectedValues[index][1]) / expectedFractionTotal
    ) < 0.03);
}

function expandGridRepeat(value) {
  const repeatMatch = value.match(/^repeat\(\s*(\d+)\s*,\s*(.+)\)$/i);
  if (!repeatMatch) {
    return value.split(/\s+/);
  }
  return Array.from({ length: Number(repeatMatch[1]) }, () => repeatMatch[2].trim()).flatMap(track =>
    track.split(/\s+/));
}

function getValidationViewportWidth(rule, rules) {
  const condition = rule.media || rule.condition;
  if (condition) {
    const width = widthForCondition(condition);
    if (width !== null) {
      return rule.container ? width + 40 : width;
    }
  }

  const responsiveRule = rules.find(candidate =>
    candidate !== rule
    && candidate.selector === rule.selector
    && candidate.property === rule.property
    && candidate.media);
  if (responsiveRule) {
    const maxWidth = responsiveRule.media.match(/max-width\s*:\s*([\d.]+)\s*(px|em|rem)/i);
    if (maxWidth) {
      return convertCssLength(maxWidth[1], maxWidth[2]) + 1;
    }
    const minWidth = responsiveRule.media.match(/min-width\s*:\s*([\d.]+)\s*(px|em|rem)/i);
    if (minWidth) {
      return Math.max(1, convertCssLength(minWidth[1], minWidth[2]) - 1);
    }
  }

  return null;
}

function widthForCondition(condition) {
  const maxWidth = condition.match(/max-width\s*:\s*([\d.]+)\s*(px|em|rem)/i);
  if (maxWidth) {
    return Math.max(1, convertCssLength(maxWidth[1], maxWidth[2]) - 1);
  }
  const minWidth = condition.match(/min-width\s*:\s*([\d.]+)\s*(px|em|rem)/i);
  return minWidth ? convertCssLength(minWidth[1], minWidth[2]) + 1 : null;
}

function convertCssLength(value, unit) {
  const pixelsPerUnit = unit.toLowerCase() === "px" ? 1 : 16;
  return Number(value) * pixelsPerUnit;
}

function nextFrame() {
  return new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
}

function completeLesson(lesson) {
  completedLessons.add(lesson.id);
  const button = elements.lessonNav.querySelector(`[data-lesson-id="${CSS.escape(lesson.id)}"]`);
  if (button) {
    const status = button.querySelector(".lesson-status-icon");
    status.classList.add("lesson-status-icon--done");
    status.replaceChildren(createLeafIcon());
  }

  elements.checkButton.disabled = true;
  elements.checkButton.textContent = "Đã hoàn thành";
  updateProgress();
  persistProgress(lesson.id);
  if (elements.terrariumDialog.open) {
    renderTerrarium();
  }
}

function showCompletionDialog(lesson, quality) {
  elements.successTitle.textContent = "Chúc mừng, bạn đã hoàn thành!";
  elements.successMessage.textContent = lesson.type === "debug"
    ? "Bạn đã cứu khu rừng bằng cách tìm và sửa lỗi CSS."
    : `Bạn đã mở khóa ${lesson.plantReward}.`;
  elements.successGrade.textContent = `Giọt Sương Tinh Khiết: ${quality.score}/100 điểm`;
  elements.successAdvice.textContent = quality.advice.length > 0
    ? quality.advice.join(" ")
    : "Mã nguồn gọn gàng, rõ ràng — khu rừng cảm ơn bạn!";
  elements.successDialog.showModal();
}

function setSandboxStatus(message, state = "") {
  elements.sandboxStatus.textContent = message;
  elements.sandboxStatus.className = state
    ? `sandbox-status sandbox-status--${state}`
    : "sandbox-status";
}

function handleCssEditorTab(event) {
  if (event.key !== "Tab" || event.shiftKey || event.altKey || event.ctrlKey || event.metaKey) {
    return;
  }

  event.preventDefault();
  const editor = elements.cssEditor;
  const start = editor.selectionStart;
  const end = editor.selectionEnd;
  editor.setRangeText("  ", start, end, "end");
  editor.dispatchEvent(new Event("input", { bubbles: true }));
}

function readSavedProgress() {
  try {
    const savedValue = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!savedValue) {
      return { completedLessonIds: [], currentLessonId: null };
    }

    const savedProgress = JSON.parse(savedValue);
    if (
      !savedProgress
      || typeof savedProgress !== "object"
      || !Array.isArray(savedProgress.completedLessonIds)
      || (savedProgress.currentLessonId !== null && typeof savedProgress.currentLessonId !== "string")
    ) {
      throw new TypeError("Dữ liệu tiến độ đã lưu không đúng định dạng.");
    }

    return savedProgress;
  } catch (error) {
    storageReadFailed = true;
    console.error("Không thể đọc tiến độ đã lưu:", error);
    showStorageStatus("Không thể đọc dữ liệu tiến độ đã lưu. Tiến độ của phiên này sẽ không được lưu.");
    return { completedLessonIds: [], currentLessonId: null };
  }
}

function persistProgress(currentLessonId = currentLesson?.id || null) {
  if (storageReadFailed) {
    return;
  }

  try {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify({
      completedLessonIds: [...completedLessons],
      currentLessonId
    }));
    showStorageStatus("");
  } catch (error) {
    storageReadFailed = true;
    console.error("Không thể lưu tiến độ:", error);
    showStorageStatus("Không thể lưu tiến độ vào bộ nhớ trình duyệt.");
  }
}

function showStorageStatus(message) {
  elements.storageStatus.textContent = message;
  elements.storageStatus.hidden = !message;
}

function renderTerrarium() {
  const fragment = document.createDocumentFragment();
  const plantLessons = lessons;
  const unlockedPlants = plantLessons.filter(lesson => completedLessons.has(lesson.id)).length;
  elements.terrariumSummary.textContent = `${unlockedPlants} / ${plantLessons.length} loài cây đã được mở khóa`;
  elements.terrariumExportStatus.textContent = "";

  plantLessons.forEach(lesson => {
    const unlocked = completedLessons.has(lesson.id);
    const card = document.createElement("article");
    card.className = `plant-card ${unlocked ? "plant-card--unlocked" : "plant-card--locked"}`;

    const illustration = document.createElement("span");
    illustration.className = "plant-illustration";
    illustration.setAttribute("aria-hidden", "true");

    const copy = document.createElement("div");
    copy.className = "plant-card-copy";

    const name = document.createElement("h3");
    name.textContent = lesson.plantReward;

    const description = document.createElement("p");
    description.textContent = unlocked
      ? lesson.plantDescription
      : "Hoàn thành bài học để khám phá loài cây này.";

    const status = document.createElement("span");
    status.className = "plant-status";
    status.textContent = unlocked ? "Đã mở khóa" : "Chưa khám phá";

    copy.append(name, description, status);
    illustration.innerHTML = PLANT_SVGS[lesson.plantId];
    card.append(illustration, copy);
    fragment.append(card);
  });

  elements.plantCollection.replaceChildren(fragment);
}

async function exportTerrariumCard() {
  const learnerName = elements.learnerName.value.trim();
  if (!learnerName) {
    elements.terrariumExportStatus.textContent = "Hãy nhập tên người học trước khi tải ảnh.";
    elements.learnerName.focus();
    return;
  }

  elements.downloadTerrarium.disabled = true;
  elements.terrariumExportStatus.textContent = "Đang vẽ chứng nhận khu vườn...";
  try {
    const plantImages = await Promise.all(lessons.map(async lesson => ({
      lesson,
      image: await loadPlantImage(lesson),
      unlocked: completedLessons.has(lesson.id)
    })));
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 630;
    const context = canvas.getContext("2d");
    if (!context) {
      throw new Error("Trình duyệt không tạo được vùng vẽ Canvas 2D.");
    }

    drawTerrariumCard(context, learnerName, plantImages);
    const png = await canvasToPng(canvas);
    const downloadUrl = URL.createObjectURL(png);
    const downloadLink = document.createElement("a");
    downloadLink.href = downloadUrl;
    downloadLink.download = "my-css-forest.png";
    document.body.append(downloadLink);
    downloadLink.click();
    downloadLink.remove();
    window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
    elements.terrariumExportStatus.textContent = "Đã tạo và tải ảnh chứng nhận Khu vườn.";
  } catch (error) {
    console.error("Không thể xuất ảnh khu vườn:", error);
    elements.terrariumExportStatus.textContent =
      "Không thể tạo ảnh PNG. Hãy thử lại hoặc kiểm tra hỗ trợ Canvas của trình duyệt.";
  } finally {
    elements.downloadTerrarium.disabled = false;
  }
}

function drawTerrariumCard(context, learnerName, plantImages) {
  const background = context.createLinearGradient(0, 0, 1200, 630);
  background.addColorStop(0, "#10231A");
  background.addColorStop(0.55, "#1D3829");
  background.addColorStop(1, "#2C4C3B");
  context.fillStyle = background;
  context.fillRect(0, 0, 1200, 630);

  drawRoundedRectangle(context, 34, 30, 1132, 570, 28);
  context.fillStyle = "rgb(17 28 22 / 48%)";
  context.fill();
  context.strokeStyle = "rgb(200 230 92 / 48%)";
  context.lineWidth = 2;
  context.stroke();

  context.textAlign = "left";
  context.textBaseline = "alphabetic";
  context.fillStyle = "#C8E65C";
  context.font = "700 18px Segoe UI, Tahoma, sans-serif";
  context.fillText("KHU RỪNG CSS  ·  CHỨNG NHẬN KHU VƯỜN", 72, 82);
  context.fillStyle = "#EAE3D2";
  context.font = "500 18px Segoe UI, Tahoma, sans-serif";
  context.fillText("Khu vườn của", 72, 126);
  context.fillStyle = "#FCFBF7";
  context.font = "700 42px Segoe UI, Tahoma, sans-serif";
  context.fillText(learnerName, 72, 184, 690);

  const completionPercent = lessons.length
    ? Math.round((completedLessons.size / lessons.length) * 100)
    : 0;
  context.textAlign = "right";
  context.fillStyle = "#C8E65C";
  context.font = "800 68px Segoe UI, Tahoma, sans-serif";
  context.fillText(`${completionPercent}%`, 1128, 151);
  context.fillStyle = "#D2DED5";
  context.font = "500 16px Segoe UI, Tahoma, sans-serif";
  context.fillText(`${completedLessons.size} / ${lessons.length} bài học đã hoàn thành`, 1128, 181);

  drawRoundedRectangle(context, 72, 214, 1056, 10, 5);
  context.fillStyle = "rgb(228 236 230 / 18%)";
  context.fill();
  drawRoundedRectangle(context, 72, 214, 1056 * completionPercent / 100, 10, 5);
  context.fillStyle = "#9FCB70";
  context.fill();

  const columns = 10;
  const rows = 5;
  const gridX = 72;
  const gridY = 242;
  const cellWidth = 1056 / columns;
  const rowHeight = 68;
  const imageSize = 43;
  context.textAlign = "center";
  for (const [index, item] of plantImages.entries()) {
    const column = index % columns;
    const row = Math.floor(index / columns);
    const cellX = gridX + column * cellWidth;
    const cellY = gridY + row * rowHeight;
    drawRoundedRectangle(context, cellX + 2, cellY + 2, cellWidth - 4, rowHeight - 4, 8);
    context.fillStyle = item.unlocked ? "rgb(200 230 92 / 11%)" : "rgb(255 255 255 / 4%)";
    context.fill();
    context.strokeStyle = item.unlocked ? "rgb(200 230 92 / 35%)" : "rgb(234 227 210 / 12%)";
    context.lineWidth = 1;
    context.stroke();
    const centerX = cellX + cellWidth / 2;
    context.save();
    context.globalAlpha = item.unlocked ? 1 : 0.22;
    context.drawImage(item.image, centerX - imageSize / 2, cellY + 3, imageSize, imageSize);
    context.restore();
    context.fillStyle = item.unlocked ? "#EAE3D2" : "#A5B6AA";
    context.font = "600 9px Segoe UI, Tahoma, sans-serif";
    drawWrappedCanvasText(context, item.lesson.plantReward, centerX, cellY + 52, cellWidth - 8, 10, 2);
  }
}

function drawWrappedCanvasText(context, text, centerX, baselineY, maxWidth, lineHeight, maxLines) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (line && context.measureText(candidate).width > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) {
    lines.push(line);
  }

  const visibleLines = lines.slice(0, maxLines);
  if (lines.length > maxLines) {
    const lastLine = visibleLines[maxLines - 1];
    visibleLines[maxLines - 1] = `${lastLine.slice(0, Math.max(1, lastLine.length - 1))}…`;
  }
  const firstBaseline = baselineY - ((visibleLines.length - 1) * lineHeight) / 2;
  visibleLines.forEach((canvasLine, index) => {
    context.fillText(canvasLine, centerX, firstBaseline + index * lineHeight, maxWidth);
  });
}

function drawRoundedRectangle(context, x, y, width, height, radius) {
  const corner = Math.min(radius, width / 2, height / 2);
  context.beginPath();
  context.moveTo(x + corner, y);
  context.arcTo(x + width, y, x + width, y + height, corner);
  context.arcTo(x + width, y + height, x, y + height, corner);
  context.arcTo(x, y + height, x, y, corner);
  context.arcTo(x, y, x + width, y, corner);
  context.closePath();
}

function loadPlantImage(lesson) {
  return new Promise((resolve, reject) => {
    const svgBlob = new Blob([PLANT_SVGS[lesson.plantId]], { type: "image/svg+xml" });
    const imageUrl = URL.createObjectURL(svgBlob);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(imageUrl);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(imageUrl);
      reject(new Error(`Không thể tải hình minh họa ${lesson.plantId}.`));
    };
    image.src = imageUrl;
  });
}

function canvasToPng(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => {
      if (!blob) {
        reject(new Error("Canvas không thể mã hóa ảnh PNG."));
        return;
      }
      resolve(blob);
    }, "image/png");
  });
}

function createLeafIcon() {
  const namespace = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(namespace, "svg");
  svg.setAttribute("viewBox", "0 0 20 20");
  const leaf = document.createElementNS(namespace, "path");
  leaf.setAttribute("d", "M16.5 3.5C10 3.7 5 6.2 4.4 11.2c-.4 3.2 1.9 5.1 4.5 4.4 4.8-1.3 7.1-7.4 7.6-12.1Z");
  const stem = document.createElementNS(namespace, "path");
  stem.setAttribute("d", "M5.2 16.3c2.4-3.5 5.3-6.4 9.5-9.5");
  svg.append(leaf, stem);
  return svg;
}

function updateProgress() {
  const percentage = lessons.length
    ? Math.round((completedLessons.size / lessons.length) * 100)
    : 0;
  const courseComplete = lessons.length > 0 && completedLessons.size === lessons.length;
  const totalExp = lessons.reduce((total, lesson) =>
    total + (completedLessons.has(lesson.id) ? lesson.exp : 0), 0);
  elements.progress.value = percentage;
  elements.progress.textContent = `${percentage}%`;
  elements.progressPercent.textContent = `${percentage}%`;
  elements.progressCount.textContent = `${completedLessons.size} / ${lessons.length} bài học đã hoàn thành`;
  elements.completionRing.style.setProperty("--completion", `${percentage * 3.6}deg`);
  elements.completionRing.setAttribute("aria-label", `${percentage}% hoàn thành`);
  elements.totalExp.textContent = totalExp.toLocaleString("vi-VN");
  elements.heroExp.textContent = totalExp.toLocaleString("vi-VN");
  elements.explorerLevel.textContent = totalExp >= 5000
    ? "Đại thụ"
    : totalExp >= 2000
      ? "Kiểm lâm"
      : totalExp >= 500
        ? "Mầm non"
        : "Hạt mầm";
  elements.weatherSelect.querySelector('option[value="rainbow"]').disabled = !courseComplete;
  if (!courseComplete && elements.weatherSelect.value === "rainbow") {
    applyWeather("sunny");
  }
  renderChapterCards();
}
