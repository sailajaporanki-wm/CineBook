import { useState } from "react";

import "./App.css";
import Header from "./components/shared/Header";
import MovieCard from "./components/shared/MovieCard";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const movies = [
    {
      id: 1,
      title: "Interstellar",
      poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
      genre: "Sci-Fi / Adventure",
      rating: 8.7,
      language: "English",
    },
    {
      id: 2,
      title: "Inception",
      poster: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
      genre: "Sci-Fi / Thriller",
      rating: 8.8,
      language: "English",
    },
    {
      id: 3,
      title: "Avatar",
      poster: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg",
      genre: "Sci-Fi / Adventure",
      rating: 7.8,
      language: "English",
    },
    {
      id: 4,
      title: "The Dark Knight",
      poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
      genre: "Action / Drama",
      rating: 9.0,
      language: "English",
    },
  ];

  const filteredMovies = movies.filter((movie) =>
  movie.title.toLowerCase().includes(searchTerm.toLowerCase())
);
  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <div className="container">
          <section className="welcome-section">
            <span className="eyebrow">Now in theatres</span>
            <h1>Discover Movies</h1>
            <p>Find your next cinematic experience.</p>

            <div className="search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                className="search-input"
                type="search"
                placeholder="Search for movies..."
                aria-label="Search for movies"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />
            </div>
          </section>

          <section className="movies-section">
            <div className="section-head">
              <h2>Now Showing</h2>
              <span>
                {filteredMovies.length} {filteredMovies.length === 1 ? "movie" : "movies"}
              </span>
            </div>

            {filteredMovies.length > 0 ? (
              <div className="movie-grid">
                {filteredMovies.map((movie) => (
                  <MovieCard key={movie.id} {...movie} />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                No movies match “{searchTerm}”.
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;
