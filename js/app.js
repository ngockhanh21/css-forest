import { initSandbox } from "./sandbox.js";
import { PLANT_SVGS } from "./plants.js";
import { createForestAmbience } from "./ambience.js";

const elements = {
  ambienceToggle: document.querySelector("#ambience-toggle"),
  ambienceVolume: document.querySelector("#ambience-volume"),
  appShell: document.querySelector(".app-shell"),
  chapter: document.querySelector("#lesson-chapter"),
  checkButton: document.querySelector("#check-result"),
  cheatCopyStatus: document.querySelector("#cheat-copy-status"),
  cheatSheet: document.querySelector("#cheat-sheet"),
  cheatSheetBackdrop: document.querySelector("#cheat-sheet-backdrop"),
  closeCheatSheet: document.querySelector("#close-cheat-sheet"),
  counter: document.querySelector("#lesson-counter"),
  htmlEditor: document.querySelector("#html-editor"),
  lessonNav: document.querySelector("#lesson-nav"),
  lessonTitle: document.querySelector("#lesson-title"),
  openCheatSheet: document.querySelector("#open-cheat-sheet"),
  plantReward: document.querySelector("#plant-reward"),
  progress: document.querySelector("#forest-progress"),
  progressCount: document.querySelector("#progress-count"),
  progressPercent: document.querySelector("#progress-percent"),
  experienceStatus: document.querySelector("#experience-status"),
  sandboxStatus: document.querySelector("#sandbox-status"),
  preview: document.querySelector("#sandbox-preview"),
  challenge: document.querySelector("#challenge-text"),
  theory: document.querySelector("#theory-content"),
  themeToggle: document.querySelector("#theme-toggle"),
  workspace: document.querySelector("#workspace"),
  cssEditor: document.querySelector("#css-editor"),
  resetButton: document.querySelector("#reset-code"),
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
let lessons = [];
let currentLesson = null;
let switchTimer;
let storageReadFailed = false;
let experienceStatusTimer;
const ambience = createForestAmbience();

const sandbox = initSandbox({
  htmlEditor: elements.htmlEditor,
  cssEditor: elements.cssEditor,
  preview: elements.preview
});

elements.checkButton.addEventListener("click", checkCurrentLesson);
elements.resetButton.addEventListener("click", resetLessonCode);
elements.cssEditor.addEventListener("keydown", handleCssEditorTab);
elements.openTerrarium.addEventListener("click", () => {
  renderTerrarium();
  elements.terrariumDialog.showModal();
});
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
loadCurriculum();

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
  document.querySelector('meta[name="theme-color"]').content = darkMode ? "#111C16" : "#F5F2EB";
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
    elements.ambienceToggle.textContent = `Âm thanh rừng: ${isPlaying ? "Bật" : "Tắt"}`;
    showExperienceStatus(isPlaying ? "Đang phát tiếng mưa rừng tổng hợp." : "");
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
    const invalidPlants = curriculum.filter(lesson =>
      !lesson.plantId || !lesson.plantDescription || !PLANT_SVGS[lesson.plantId]);
    const plantIds = curriculum.map(lesson => lesson.plantId);
    if (invalidPlants.length > 0) {
      throw new Error(`Thiếu minh họa hoặc mô tả thực vật cho: ${invalidPlants.map(lesson => lesson.id).join(", ")}.`);
    }
    if (new Set(plantIds).size !== plantIds.length) {
      throw new Error("Mỗi bài học cần một plantId riêng biệt.");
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

    renderNavigation();
    elements.counter.textContent = `${lessons.length} bài học`;
    elements.openTerrarium.disabled = false;
    updateProgress();
    const restoredLessonId = LEGACY_LESSON_IDS[savedProgress.currentLessonId] || savedProgress.currentLessonId;
    const restoredLesson = lessons.find(lesson => lesson.id === restoredLessonId);
    selectLesson(restoredLesson || lessons[0], false);
  } catch (error) {
    console.error("Không thể khởi tạo lộ trình CSS Forest:", error);
    elements.lessonNav.innerHTML = "";
    const message = document.createElement("p");
    message.className = "loading-message";
    message.setAttribute("role", "alert");
    message.textContent = "Không tải được lộ trình. Hãy kiểm tra tệp curriculum.json rồi tải lại trang.";
    elements.lessonNav.append(message);
    elements.sandboxStatus.textContent = "Lộ trình học chưa sẵn sàng.";
  }
}

function renderNavigation() {
  const groupedLessons = new Map();
  for (const lesson of lessons) {
    if (!groupedLessons.has(lesson.chapter)) {
      groupedLessons.set(lesson.chapter, []);
    }
    groupedLessons.get(lesson.chapter).push(lesson);
  }

  const fragment = document.createDocumentFragment();
  for (const [chapterName, chapterLessons] of groupedLessons) {
    const group = document.createElement("section");
    group.className = "chapter-group";

    const heading = document.createElement("h2");
    heading.className = "chapter-title";
    heading.textContent = chapterName;
    group.append(heading);

    for (const lesson of chapterLessons) {
      const button = document.createElement("button");
      button.className = "lesson-link";
      button.type = "button";
      button.dataset.lessonId = lesson.id;
      button.setAttribute("aria-label", lesson.title);
      button.addEventListener("click", () => selectLesson(lesson));

      const status = document.createElement("span");
      status.className = "lesson-status-icon";
      status.setAttribute("aria-hidden", "true");
      if (completedLessons.has(lesson.id)) {
        status.classList.add("lesson-status-icon--done");
        status.replaceChildren(createLeafIcon());
      } else {
        status.textContent = "○";
      }

      const title = document.createElement("span");
      title.className = "lesson-name";
      title.textContent = lesson.title;

      button.append(status, title);
      group.append(button);
    }

    fragment.append(group);
  }

  elements.lessonNav.replaceChildren(fragment);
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
  elements.lessonTitle.textContent = lesson.title;
  elements.theory.innerHTML = lesson.theoryHtml;
  elements.challenge.textContent = lesson.challengeText;
  elements.plantReward.textContent = lesson.plantReward;
  currentLesson = lesson;
  elements.htmlEditor.value = lesson.starterHtml;
  elements.cssEditor.value = lesson.starterCss;
  elements.sandboxStatus.textContent = "Bản xem trước cập nhật khi bạn viết.";
  elements.sandboxStatus.className = "sandbox-status";
  elements.checkButton.disabled = completedLessons.has(lesson.id);
  elements.checkButton.textContent = completedLessons.has(lesson.id)
    ? "Đã hoàn thành"
    : "Kiểm tra kết quả";
  elements.resetButton.disabled = false;

  for (const button of elements.lessonNav.querySelectorAll(".lesson-link")) {
    if (button.dataset.lessonId === lesson.id) {
      button.setAttribute("aria-current", "page");
    } else {
      button.removeAttribute("aria-current");
    }
  }

  elements.htmlEditor.dispatchEvent(new Event("input", { bubbles: true }));
  elements.cssEditor.dispatchEvent(new Event("input", { bubbles: true }));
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
      const details = failures
        .map(({ selector, property, expected, actual }) =>
          `${selector} — ${property}: cần ${expected}, hiện tại ${actual}`)
        .join(" | ");
      setSandboxStatus(`Chưa đạt. Hãy kiểm tra: ${details}`, "error");
      return;
    }

    completeLesson(lesson);
    setSandboxStatus(`Tuyệt vời! Bạn đã mở khóa ${lesson.plantReward}.`, "success");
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
  const selectorWithoutHover = selectorWithoutPseudoElement.replace(/:hover\b/g, "");

  let element;
  try {
    element = frameDocument.querySelector(selectorWithoutHover);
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
  if (!selector.includes(":hover")) {
    return () => {};
  }

  const hoverOwnerSelector = selector.slice(0, selector.indexOf(":hover")).trim();
  const hoverOwner = frameDocument.querySelector(hoverOwnerSelector);
  if (!hoverOwner) {
    return () => {};
  }

  const stateClass = `css-forest-hover-check-${Date.now()}`;
  const stateStyle = frameDocument.createElement("style");
  stateStyle.textContent = elements.cssEditor.value.replace(/:hover\b/g, `.${stateClass}`);
  hoverOwner.classList.add(stateClass);
  frameDocument.head.append(stateStyle);

  return () => {
    hoverOwner.classList.remove(stateClass);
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

  const expectedFractions = expectedTracks.map(track => track.match(/^(\d*\.?\d+)fr$/i));
  const actualFractions = actualTracks.map(track => track.match(/^(\d*\.?\d+)fr$/i));
  if (expectedFractions.every(Boolean) && actualFractions.every(Boolean)) {
    return expectedFractions.every((match, index) =>
      Number(match[1]) === Number(actualFractions[index][1]));
  }

  if (!expectedFractions.every(Boolean)) {
    return false;
  }

  const actualSizes = actualTracks.map(track => Number.parseFloat(track));
  const expectedSizes = expectedFractions.map(match => Number(match[1]));
  const actualTotal = actualSizes.reduce((sum, size) => sum + size, 0);
  const expectedTotal = expectedSizes.reduce((sum, size) => sum + size, 0);
  return actualTotal > 0 && expectedSizes.every((size, index) =>
    Math.abs(actualSizes[index] / actualTotal - size / expectedTotal) < 0.03);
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
  elements.terrariumSummary.textContent =
    `${completedLessons.size} / ${lessons.length} loài cây đã được mở khóa`;

  lessons.forEach(lesson => {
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
  elements.progress.value = percentage;
  elements.progress.textContent = `${percentage}%`;
  elements.progressPercent.textContent = `${percentage}%`;
  elements.progressCount.textContent = `${completedLessons.size} / ${lessons.length} bài học đã hoàn thành`;
}
