const API_URL = "http://localhost:3000/bookings";

export const createBooking = async (booking) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(booking),
  });

  if (!response.ok) {
    throw new Error("Could not save your booking. Please try again.");
  }

  return response.json();
};

export const getBookings = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Could not load your bookings.");
  }

  return response.json();
};
