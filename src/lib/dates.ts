const dayNames = ["Dom", "Lun", "Mar", "Mie", "Jue", "Vie", "Sab"];
const monthNames = [
  "ene",
  "feb",
  "mar",
  "abr",
  "may",
  "jun",
  "jul",
  "ago",
  "sep",
  "oct",
  "nov",
  "dic",
];

export function toDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function addDays(date: Date, days: number) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

export function isPastDate(dateKey: string) {
  return dateKey < toDateKey(new Date());
}

export function formatDate(dateKey: string) {
  const [year, month, day] = dateKey.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return `${dayNames[date.getDay()]}, ${day} ${monthNames[date.getMonth()]} ${year}`;
}

export function formatShortDate(dateKey: string) {
  const today = toDateKey(new Date());
  const tomorrow = toDateKey(addDays(new Date(), 1));
  if (dateKey === today) return "Hoy";
  if (dateKey === tomorrow) return "Manana";
  const [year, month, day] = dateKey.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return `${dayNames[date.getDay()]} ${day}`;
}

export function getNextAvailableDays(total = 14) {
  return Array.from({ length: total + 6 }, (_, index) => addDays(new Date(), index))
    .filter((date) => date.getDay() !== 0)
    .slice(0, total)
    .map((date) => ({
      date: toDateKey(date),
      label: formatShortDate(toDateKey(date)),
      fullLabel: formatDate(toDateKey(date)),
    }));
}
