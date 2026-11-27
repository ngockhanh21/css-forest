export function initSandbox({ htmlEditor, cssEditor, preview, boxModelToggle }) {
  let debounceTimer;
  let renderRevision = 0;
  let showBoxModel = false;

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
      "*, *::before, *::after { box-sizing: border-box; }",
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

  return { updateNow };
}
