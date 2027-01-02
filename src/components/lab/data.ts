/* Sample data for an imaginary workshop. Every figure is generated from a fixed formula. */
const wobble = (i: number, s: number) => { const x = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return x - Math.floor(x); };
const END = Date.UTC(2026, 11, 30);
const DAYS = 180;
export type Day = { date: Date; sales: number; jobs: number };
/** Oldest first. */
export const days: Day[] = Array.from({ length: DAYS }, (_, i) => {
  const date = new Date(END - (DAYS - 1 - i) * 864e5), w = date.getUTCDay();
  const pull = [0.62, 0.78, 0.9, 0.84, 0.97, 1.1, 1.2][w];
  const sales = Math.round((15500 + i * 72 + Math.sin(i / 9) * 2600) * pull * (0.84 + wobble(i, 1) * 0.34) / 50) * 50;
  return { date, sales, jobs: Math.max(1, Math.round(sales / (2350 + wobble(i, 2) * 500))) };
});
export const ranges = [{ label: "7 days", n: 7 }, { label: "30 days", n: 30 }, { label: "90 days", n: 90 }] as const;
export const services = [["Full inspection", 0.3], ["Clutch repair", 0.25], ["Brake service", 0.2], ["Oil service", 0.16], ["Battery", 0.09]] as const;
export const hours = ["8", "9", "10", "11", "12", "13", "14", "15", "16", "17"];
export const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
/** Bookings per weekday and hour. */
export const load = weekdays.map((_, d) => hours.map((_, h) => Math.round(Math.max(0, 9 * Math.exp(-((h - 2.2) ** 2) / 5) + 7 * Math.exp(-((h - 7.4) ** 2) / 3.2)) * (0.6 + d * 0.09) * (0.75 + wobble(d * 10 + h, 4) * 0.5))));
export const events = ["Brake check finished on the Swift", "New booking: oil service, 15:30", "Invoice paid for the Honda City", "Clutch kit received from supplier", "Nexon moved to bay 3", "Customer approved extra work", "Battery fitted, road test next", "Reminder sent for tomorrow’s jobs"];
