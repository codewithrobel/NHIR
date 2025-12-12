export function getRange(period) {
  const now = new Date();
  const endDate = formatDate(now);
  let start = new Date(now);
  if (period === "weekly") start.setDate(start.getDate() - 6);
  else if (period === "monthly") start.setMonth(start.getMonth() - 11, 1);
  else if (period === "yearly") start.setFullYear(start.getFullYear() - 4, 0, 1);
  const startDate = formatDate(start);
  return { startDate, endDate };
}

export function formatDate(d) {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}


