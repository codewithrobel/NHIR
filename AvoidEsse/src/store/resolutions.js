// Simple client-side store for resolved alerts.
// BACKEND: Replace with persistent API endpoints when available (POST/GET /api/resolutions)

const KEY = "resolved_alerts_v1";

function readAll() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeAll(list) {
  localStorage.setItem(KEY, JSON.stringify(list));
}

export function addResolution(alertItem, actionText) {
  const list = readAll();
  const entry = {
    id: `${alertItem.district || alertItem.id}-${Date.now()}`,
    district: alertItem.district || "",
    date: alertItem.date || new Date().toISOString().slice(0, 10),
    action: actionText,
    meta: alertItem,
    resolvedAt: new Date().toISOString(),
  };
  list.unshift(entry);
  writeAll(list);
  return entry;
}

export function getResolutions() {
  return readAll();
}

export function clearResolutions() {
  writeAll([]);
}

export function exportResolutionsCSV() {
  const rows = getResolutions();
  const headers = ["id", "district", "date", "action", "resolvedAt"];
  const csv = [headers.join(",")]
    .concat(
      rows.map((r) =>
        [r.id, r.district, r.date, JSON.stringify(r.action), r.resolvedAt]
          .map((v) => (typeof v === "string" ? v.replace(/\n/g, " ") : v))
          .join(",")
      )
    )
    .join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  return url;
}


