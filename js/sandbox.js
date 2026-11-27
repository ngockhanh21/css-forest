export function initSandbox({ htmlEditor, cssEditor, preview, boxModelToggle }) {
  let debounceTimer;
  let renderRevision = 0;
  let showBoxModel = false;
  let debugMode = false;

  function createDocumentSource(revision) {
    const html = htmlEditor.value;
    const css = cssEditor.value;
    return [
      "<!doctype html>",
      `<html lang="vi" data-preview-revision="${revision}">`,
      "<head>",
      '<meta charset="utf-8">',
      '<meta name="viewport" content="width=device-width, initial-scale=1">',
      "<style>",
      debugMode ? "" : "*, *::before, *::after { box-sizing: border-box; }",
      "body { margin: 0; padding: 20px; color: #2c4c3b; font: 16px/1.6 Segoe UI, sans-serif; }",
      css,
      showBoxModel
        ? "*, *::before, *::after { outline: 1px dashed #6B9E3E !important; outline-offset: 1px !important; box-shadow: 0 0 0 3px rgb(107 158 62 / 10%), inset 0 0 0 2px rgb(107 158 62 / 9%) !important; }"
        : "",
      "</style>",
      "</head>",
      "<body>",
      html,
      "</body>",
      "</html>"
    ].join("");
  }

  function waitForRevision(revision) {
    return new Promise((resolve, reject) => {
      let attempts = 0;
      const checkFrame = () => {
        const documentRevision = preview.contentDocument
          ?.documentElement
          ?.dataset
          .previewRevision;
        if (documentRevision === String(revision)) {
          resolve();
        } else if (attempts >= 100) {
          reject(new Error("Iframe không hoàn tất cập nhật bản xem trước."));
        } else {
          attempts += 1;
          window.setTimeout(checkFrame, 20);
        }
      };
      checkFrame();
    });
  }

  function updateNow() {
    window.clearTimeout(debounceTimer);
    const revision = ++renderRevision;
    const ready = waitForRevision(revision);
    preview.srcdoc = createDocumentSource(revision);
    return ready;
  }

  function scheduleUpdate() {
    window.clearTimeout(debounceTimer);
    debounceTimer = window.setTimeout(() => {
      const revision = ++renderRevision;
      preview.srcdoc = createDocumentSource(revision);
    }, 300);
  }

  htmlEditor.addEventListener("input", scheduleUpdate);
  cssEditor.addEventListener("input", scheduleUpdate);
  boxModelToggle.addEventListener("change", () => {
    showBoxModel = boxModelToggle.checked;
    window.clearTimeout(debounceTimer);
    const revision = ++renderRevision;
    preview.srcdoc = createDocumentSource(revision);
  });

  function setDebugMode(enabled) {
    if (debugMode === enabled) {
      return;
    }

    debugMode = enabled;
    window.clearTimeout(debounceTimer);
    const revision = ++renderRevision;
    preview.srcdoc = createDocumentSource(revision);
  }

  return { updateNow, setDebugMode };
}

export function analyzeCssQuality(userCss) {
  const css = stripCssCommentsAndStrings(userCss);
  let score = 100;
  const advice = [];

  if (/!\s*important\b/i.test(css)) {
    score -= 20;
    advice.push("Hạn chế !important; ưu tiên bộ chọn hợp lý và thứ tự quy tắc rõ ràng.");
  }
  if (getRuleSelectors(css).some(selector => countSelectorLevels(selector) > 3)) {
    score -= 10;
    advice.push("Rút gọn chuỗi bộ chọn để CSS ít phụ thuộc vào cấu trúc HTML.");
  }
  if (/\{\s*\}/.test(css)) {
    score -= 10;
    advice.push("Xóa các quy tắc rỗng để giữ mã nguồn gọn gàng.");
  }

  return { score: Math.max(0, score), advice };
}

function stripCssCommentsAndStrings(css) {
  let output = "";
  let quote = "";
  let inComment = false;

  for (let index = 0; index < css.length; index += 1) {
    const character = css[index];
    const nextCharacter = css[index + 1];

    if (inComment) {
      if (character === "*" && nextCharacter === "/") {
        output += "  ";
        index += 1;
        inComment = false;
      } else {
        output += character === "\n" ? "\n" : " ";
      }
      continue;
    }

    if (quote) {
      if (character === "\\") {
        output += "  ";
        index += 1;
      } else {
        output += character === "\n" ? "\n" : " ";
        if (character === quote) {
          quote = "";
        }
      }
      continue;
    }

    if (character === "/" && nextCharacter === "*") {
      output += "  ";
      index += 1;
      inComment = true;
    } else if (character === "\"" || character === "'") {
      output += " ";
      quote = character;
    } else {
      output += character;
    }
  }

  return output;
}

function getRuleSelectors(css) {
  const selectors = [];
  let preludeStart = 0;

  for (let index = 0; index < css.length; index += 1) {
    if (css[index] === "{") {
      const prelude = css.slice(preludeStart, index).trim();
      if (prelude && !prelude.startsWith("@")) {
        selectors.push(...splitSelectorGroups(prelude));
      }
      preludeStart = index + 1;
    } else if (css[index] === "}" || css[index] === ";") {
      preludeStart = index + 1;
    }
  }

  return selectors;
}

function splitSelectorGroups(selectorList) {
  const selectors = [];
  let start = 0;
  let parentheses = 0;
  let brackets = 0;

  for (let index = 0; index < selectorList.length; index += 1) {
    const character = selectorList[index];
    if (character === "(") {
      parentheses += 1;
    } else if (character === ")") {
      parentheses = Math.max(0, parentheses - 1);
    } else if (character === "[") {
      brackets += 1;
    } else if (character === "]") {
      brackets = Math.max(0, brackets - 1);
    } else if (character === "," && parentheses === 0 && brackets === 0) {
      selectors.push(selectorList.slice(start, index).trim());
      start = index + 1;
    }
  }

  selectors.push(selectorList.slice(start).trim());
  return selectors.filter(Boolean);
}

function countSelectorLevels(selector) {
  let levels = 0;
  let hasCompound = false;
  let parentheses = 0;
  let brackets = 0;

  for (let index = 0; index < selector.length; index += 1) {
    const character = selector[index];
    if (character === "(") {
      parentheses += 1;
      hasCompound = true;
      continue;
    }
    if (character === ")") {
      parentheses = Math.max(0, parentheses - 1);
      hasCompound = true;
      continue;
    }
    if (character === "[") {
      brackets += 1;
      hasCompound = true;
      continue;
    }
    if (character === "]") {
      brackets = Math.max(0, brackets - 1);
      hasCompound = true;
      continue;
    }
    if (parentheses > 0 || brackets > 0) {
      continue;
    }

    if (/\s/.test(character)) {
      if (hasCompound) {
        let nextIndex = index + 1;
        while (nextIndex < selector.length && /\s/.test(selector[nextIndex])) {
          nextIndex += 1;
        }
        if (nextIndex < selector.length && !/[>+~|]/.test(selector[nextIndex])) {
          levels += 1;
          hasCompound = false;
        }
      }
    } else if (/[>+~|]/.test(character)) {
      if (hasCompound) {
        levels += 1;
        hasCompound = false;
      }
    } else {
      hasCompound = true;
    }
  }

  return levels + Number(hasCompound);
}
