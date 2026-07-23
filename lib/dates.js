// Calendar week (Mon–Sun) and calendar month ranges, as plain YYYY-MM-DD
// strings so they compare directly against the `date` column.

export function getWeekRange(reference = new Date()) {
  const day = reference.getDay(); // 0 Sun .. 6 Sat
  const diffToMonday = day === 0 ? -6 : 1 - day;
  const start = new Date(reference);
  start.setHours(0, 0, 0, 0);
  start.setDate(reference.getDate() + diffToMonday);
  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  return { start: toDateString(start), end: toDateString(end) };
}

export function getMonthRange(reference = new Date()) {
  const start = new Date(reference.getFullYear(), reference.getMonth(), 1);
  const end = new Date(reference.getFullYear(), reference.getMonth() + 1, 0);
  return { start: toDateString(start), end: toDateString(end) };
}

export function toDateString(date) {
  return date.toISOString().slice(0, 10);
}
