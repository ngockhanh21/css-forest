export function initSandbox({ htmlEditor, cssEditor, preview }) {
  const refreshPreview = () => {
    const html = htmlEditor.value;
    const css = cssEditor.value;
    const documentSource = [
      "<!doctype html>",
      '<html lang="vi">',
      "<head>",
      '<meta charset="utf-8">',
      '<meta name="viewport" content="width=device-width, initial-scale=1">',
      "<style>",
      "*, *::before, *::after { box-sizing: border-box; }",
      "body { margin: 0; padding: 20px; color: #2c4c3b; font: 16px/1.6 Segoe UI, sans-serif; }",
      css,
      "</style>",
      "</head>",
      "<body>",
      html,
      "</body>",
      "</html>"
    ].join("");

    preview.srcdoc = documentSource;
  };

  htmlEditor.addEventListener("input", refreshPreview);
  cssEditor.addEventListener("input", refreshPreview);
  refreshPreview();
}
