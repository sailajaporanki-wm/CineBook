
import { useState, useEffect } from "react";
import { Grid } from "@mantine/core";

import MovieCard from "../shared/MovieCard";
import { getMovies } from "../../services/movieService";

function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const data = await getMovies();
        setMovies(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main className="main-content">
      <div className="container">
        <section className="welcome-section">
          <span className="eyebrow">Now in theatres</span>
          <h1>Discover Movies</h1>
          <p>Find your next cinematic experience.</p>

          <div className="search">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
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
              {filteredMovies.length}{" "}
              {filteredMovies.length === 1 ? "movie" : "movies"}
            </span>
          </div>

          {loading ? (
            <div className="loading-state">Loading movies...</div>
          ) : error ? (
            <div className="error-state">{error}</div>
          ) : filteredMovies.length > 0 ? (
            // <div className="movie-grid">
            //   {filteredMovies.map((movie) => (
            //     <MovieCard key={movie.id} {...movie} />
            //   ))}
            // </div>
            <Grid gutter={{ base: 14, sm: 24 }}>
  {filteredMovies.map((movie) => (
    <Grid.Col
      key={movie.id}
      span={{ base: 6, sm: 4, lg: 3 }}
    >
      <MovieCard {...movie} />
    </Grid.Col>
  ))}
</Grid>
          ) : (
            <div className="empty-state">
              No movies match "{searchTerm}".
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default Home;
