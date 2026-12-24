
import { useParams } from "react-router-dom";

function MovieDetails() {
  const { id } = useParams();

  return (
    <main className="main-content">
      <div className="container">
        <h1>Movie Details</h1>
        <p>Selected Movie ID: {id}</p>
      </div>
    </main>
  );
}

export default MovieDetails;
