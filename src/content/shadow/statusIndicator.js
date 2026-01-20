let shadowHost = null;

/**
 * Create Shadow DOM container
 */
export function showStatus({ boardType, status }) {
  removeStatus();

  shadowHost = document.createElement("div");
  const shadowRoot = shadowHost.attachShadow({ mode: "open" });

  const container = document.createElement("div");
  container.className = "container";

  const box = document.createElement("div");
  box.className = "box";

  box.innerHTML = `
    <div class="title">BoardScope Extractor</div>
    <div class="status ${status}">
      <span>${getIcon(status)}</span>
      <span>${getMessage(status, boardType)}</span>
    </div>
  `;

  const style = document.createElement("style");
  style.textContent = getStyles();

  container.appendChild(box);
  shadowRoot.append(style, container);
  document.body.appendChild(shadowHost);
}

/**
 * Remove indicator
 */
export function removeStatus() {
  if (shadowHost) {
    shadowHost.remove();
    shadowHost = null;
  }
}

/**
 * Helpers
 */
function getIcon(status) {
  if (status === "loading") return "⏳";
  if (status === "success") return "✅";
  if (status === "error") return "❌";
  return "";
}

function getMessage(status, boardType) {
  if (status === "loading") return `Extracting ${boardType}...`;
  if (status === "success") return `${boardType} extracted successfully`;
  if (status === "error") return `Failed to extract ${boardType}`;
  return "";
}

function getStyles() {
  return `
    ${require("./shadowStyles.css").default}
  `;
}
