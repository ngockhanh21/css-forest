import { initSandbox } from "./sandbox.js";

const elements = {
  chapter: document.querySelector("#lesson-chapter"),
  completeButton: document.querySelector("#complete-lesson"),
  counter: document.querySelector("#lesson-counter"),
  htmlEditor: document.querySelector("#html-editor"),
  lessonNav: document.querySelector("#lesson-nav"),
  lessonTitle: document.querySelector("#lesson-title"),
  plantReward: document.querySelector("#plant-reward"),
  progress: document.querySelector("#forest-progress"),
  progressCount: document.querySelector("#progress-count"),
  progressPercent: document.querySelector("#progress-percent"),
  sandboxStatus: document.querySelector("#sandbox-status"),
  preview: document.querySelector("#sandbox-preview"),
  challenge: document.querySelector("#challenge-text"),
  theory: document.querySelector("#theory-content"),
  workspace: document.querySelector("#workspace"),
  cssEditor: document.querySelector("#css-editor")
};

const completedLessons = new Set();
let lessons = [];
let switchTimer;

initSandbox({
  htmlEditor: elements.htmlEditor,
  cssEditor: elements.cssEditor,
  preview: elements.preview
});

loadCurriculum();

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

    lessons = curriculum;
    renderNavigation();
    elements.counter.textContent = `${lessons.length} bài học`;
    updateProgress();
    selectLesson(lessons[0], false);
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
      status.textContent = "○";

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
  elements.htmlEditor.value = lesson.starterHtml;
  elements.cssEditor.value = lesson.starterCss;
  elements.sandboxStatus.textContent = "Bản xem trước cập nhật khi bạn viết.";
  elements.completeButton.disabled = completedLessons.has(lesson.id);
  elements.completeButton.textContent = completedLessons.has(lesson.id)
    ? "Đã hoàn thành"
    : "Đánh dấu hoàn thành";

  for (const button of elements.lessonNav.querySelectorAll(".lesson-link")) {
    if (button.dataset.lessonId === lesson.id) {
      button.setAttribute("aria-current", "page");
    } else {
      button.removeAttribute("aria-current");
    }
  }

  elements.completeButton.onclick = () => completeLesson(lesson);
  elements.htmlEditor.dispatchEvent(new Event("input", { bubbles: true }));
  elements.cssEditor.dispatchEvent(new Event("input", { bubbles: true }));
}

function completeLesson(lesson) {
  completedLessons.add(lesson.id);
  const button = elements.lessonNav.querySelector(`[data-lesson-id="${CSS.escape(lesson.id)}"]`);
  if (button) {
    const status = button.querySelector(".lesson-status-icon");
    status.classList.add("lesson-status-icon--done");
    status.replaceChildren(createLeafIcon());
  }

  elements.completeButton.disabled = true;
  elements.completeButton.textContent = "Đã hoàn thành";
  elements.sandboxStatus.textContent = `Bạn đã mở khóa: ${lesson.plantReward}.`;
  updateProgress();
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
  elements.progressPercent.textContent = `${percentage}%`;
  elements.progressCount.textContent = `${completedLessons.size} / ${lessons.length} bài học đã hoàn thành`;
}
