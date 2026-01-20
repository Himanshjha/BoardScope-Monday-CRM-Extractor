export function exportToCSV(records, filename = "export.csv") {
  if (!records.length) return;

  const headers = Object.keys(records[0]);
  const rows = records.map(r =>
    headers.map(h => `"${String(r[h] || "").replace(/"/g, '""')}"`).join(",")
  );

  const csv = [headers.join(","), ...rows].join("\n");

  download(csv, filename, "text/csv");
}

export function exportToJSON(records, filename = "export.json") {
  download(JSON.stringify(records, null, 2), filename, "application/json");
}

function download(content, filename, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();

  URL.revokeObjectURL(url);
}
