/**
 * Detect which Monday CRM board the user is currently viewing
 */

export function detectBoardType() {
  const url = window.location.href.toLowerCase();

  if (url.includes("contacts")) return "contacts";
  if (url.includes("deals")) return "deals";
  if (url.includes("leads")) return "leads";
  if (url.includes("activities")) return "activities";

  // Fallback: DOM-based detection
  const boardTitle = document.querySelector('[data-testid="board-name"]');

  if (boardTitle) {
    const text = boardTitle.innerText.toLowerCase();
    if (text.includes("contact")) return "contacts";
    if (text.includes("deal")) return "deals";
    if (text.includes("lead")) return "leads";
    if (text.includes("activit")) return "activities";
  }

  return "unknown";
}
