/**
 * Safe DOM helpers for Monday.com
 */

export function getText(el) {
  return el ? el.innerText.trim() : "";
}

export function queryAll(selector, root = document) {
  return Array.from(root.querySelectorAll(selector));
}

export function getColumnValue(cell) {
  if (!cell) return "";

  // Status column
  const status = cell.querySelector('[data-testid="status-label"]');
  if (status) return getText(status);

  // People column
  const people = cell.querySelector('[data-testid="avatar-name"]');
  if (people) return getText(people);

  // Date column
  const date = cell.querySelector('time');
  if (date) return date.getAttribute("datetime") || getText(date);

  // Numbers / Text
  return getText(cell);
}
