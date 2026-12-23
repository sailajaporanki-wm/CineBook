
import { useState } from "react";

function MovieCard({ title, genre, rating, language }) {
    const [isFavourite, setIsFavourite] = useState(false);

  const handleFavourite = () => {
    setIsFavourite(!isFavourite);
  };
  

  return (
    <div className="movie-card">
      <h3>{title}</h3>
      <p>{genre}</p>
      <p>⭐ {rating}</p>
      <p>Language: {language}</p>
       <button onClick={handleFavourite}>
        {isFavourite ? "❤️ Favourite" : "🤍 Add to Favourite"}
      </button>
    </div>
  );
}

export default MovieCard;
