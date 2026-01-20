import { queryAll, getColumnValue } from "../../utils/domHelpers.js";

export function parseActivitiesBoard() {
  const rows = queryAll('[data-testid="pulse-row"]');

  return rows.map(row => {
    const cells = queryAll('[data-testid="cell"]', row);

    return {
      id: row.getAttribute("data-pulse-id"),
      type: getColumnValue(cells[0]),
      subject: getColumnValue(cells[1]),
      date: getColumnValue(cells[2]),
      linkedTo: getColumnValue(cells[3])
    };
  });
}
