export const SEAT_TYPES = [
  { value: "classic", label: "Classic", price: 150 },
  { value: "premium", label: "Premium", price: 250 },
  { value: "recliner", label: "Recliner", price: 450 },
];

export const SHOWTIMES = ["10:30", "14:00", "18:30", "21:45"];

export const CONVENIENCE_FEE_PER_TICKET = 30;
export const MAX_TICKETS = 10;

// Local YYYY-MM-DD (toISOString would shift the date across time zones).
function toDateValue(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getNextDays(count = 7) {
  const today = new Date();
  return Array.from({ length: count }, (_, i) => {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
    return {
      value: toDateValue(date),
      day: i === 0 ? "Today" : date.toLocaleDateString("en-IN", { weekday: "short" }),
      date: date.getDate(),
      month: date.toLocaleDateString("en-IN", { month: "short" }),
    };
  });
}

export function formatShowDate(value) {
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function getSeatType(value) {
  return SEAT_TYPES.find((seat) => seat.value === value);
}

export function calculateTotal(seatType, tickets) {
  const price = getSeatType(seatType)?.price ?? 0;
  const count = Number(tickets) || 0;
  const subtotal = price * count;
  const fee = CONVENIENCE_FEE_PER_TICKET * count;
  return { subtotal, fee, total: subtotal + fee };
}

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function formatINR(amount) {
  return inr.format(amount);
}

export function formatBookingId(id) {
  return `CB-${String(id).toUpperCase()}`;
}

// Show start as a local Date, from "YYYY-MM-DD" + "HH:MM".
export function getShowDateTime(date, showtime) {
  const [y, m, d] = date.split("-").map(Number);
  const [hh, mm] = (showtime || "00:00").split(":").map(Number);
  return new Date(y, m - 1, d, hh, mm);
}
