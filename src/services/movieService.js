const API_URL = "http://localhost:3000/movies";

export const getMovies = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch movies");
  }

  const data = await response.json();

  return data;
};