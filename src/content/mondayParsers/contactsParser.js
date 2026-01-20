import { queryAll, getText, getColumnValue } from "../../utils/domHelpers.js";

export function parseContactsBoard() {
  const rows = queryAll('[data-testid="pulse-row"]');

  return rows.map(row => {
    const cells = queryAll('[data-testid="cell"]', row);

    return {
      id: row.getAttribute("data-pulse-id"),
      name: getText(cells[0]),
      email: getColumnValue(cells[1]),
      phone: getColumnValue(cells[2]),
      account: getColumnValue(cells[3]),
      title: getColumnValue(cells[4]),
      owner: getColumnValue(cells[5])
    };
  });
}
