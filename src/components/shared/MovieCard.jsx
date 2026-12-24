import { useState } from "react";
import { useNavigate } from "react-router-dom";

// Stable hue per title so each placeholder poster gets its own colour.
function hueFor(text) {
  let hash = 0;
  for (const ch of text) hash = (hash * 31 + ch.charCodeAt(0)) % 360;
  return hash;
}

function MovieCard({ id, title, genre, rating, language, poster }) {
    const navigate = useNavigate();
  const [isFavourite, setIsFavourite] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);
  const showPoster = poster && !posterFailed;

  const handleFavourite = () => {
    setIsFavourite(!isFavourite);
  };

  const hue = hueFor(title);
  const posterStyle = {
    background: `linear-gradient(150deg, hsl(${hue} 70% 45%), hsl(${(hue + 50) % 360} 60% 18%))`,
  };

  return (
    <article className="movie-card">
      <div className="poster" style={posterStyle}>
        {showPoster && (
          <img
            className="poster-img"
            src={poster}
            alt={`${title} poster`}
            loading="lazy"
            onError={() => setPosterFailed(true)}
          />
        )}

        <span className="rating-badge">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
          {rating.toFixed(1)}
        </span>

        <button
          type="button"
          className={`fav-btn${isFavourite ? " is-active" : ""}`}
          onClick={handleFavourite}
          aria-pressed={isFavourite}
          aria-label={isFavourite ? "Remove from favourites" : "Add to favourites"}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill={isFavourite ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>

        {!showPoster && <span className="poster-title">{title}</span>}
      </div>

      <div className="movie-info">
        <div>
          <h3>{title}</h3>
          <div className="meta">
            <span className="tag">{genre}</span>
            <span className="tag">{language}</span>
          </div>
        </div>
        <button
  type="button"
  className="book-btn"
  onClick={() => navigate(`/movies/${id}`)}
>
  Book tickets
</button>
      </div>
    </article>
  );
}

export default MovieCard;
