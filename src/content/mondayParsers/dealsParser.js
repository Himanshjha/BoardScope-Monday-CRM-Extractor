import { queryAll, getText, getColumnValue } from "../../utils/domHelpers.js";

export function parseDealsBoard() {
  const groups = queryAll('[data-testid="group"]');
  const deals = [];

  groups.forEach(group => {
    const groupName =
      getText(group.querySelector('[data-testid="group-name"]')) ||
      "Ungrouped";

    const rows = queryAll('[data-testid="pulse-row"]', group);

    rows.forEach(row => {
      const cells = queryAll('[data-testid="cell"]', row);

      deals.push({
        id: row.getAttribute("data-pulse-id"),
        name: getText(cells[0]),
        value: Number(getColumnValue(cells[1])) || 0,
        stage: getColumnValue(cells[2]),
        group: groupName,
        probability: Number(getColumnValue(cells[3])) || null,
        expectedCloseDate: getColumnValue(cells[4]),
        owner: getColumnValue(cells[5]),
        contact: getColumnValue(cells[6])
      });
    });
  });

  return deals;
}
