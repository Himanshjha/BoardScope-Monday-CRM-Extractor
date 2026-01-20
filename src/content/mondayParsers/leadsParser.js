import { queryAll, getText, getColumnValue } from "../../utils/domHelpers.js";

export function parseLeadsBoard() {
  const rows = queryAll('[data-testid="pulse-row"]');

  return rows.map(row => {
    const cells = queryAll('[data-testid="cell"]', row);

    return {
      id: row.getAttribute("data-pulse-id"),
      name: getText(cells[0]),
      company: getColumnValue(cells[1]),
      status: getColumnValue(cells[2]),
      email: getColumnValue(cells[3]),
      phone: getColumnValue(cells[4]),
      owner: getColumnValue(cells[5])
    };
  });
}
