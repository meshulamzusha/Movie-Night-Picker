import { useParams } from "react-router";
import { useMoviesState } from "../../store/useMoviesState";
import "./MovieDetails.css"

const MovieDetails = () => {
  const movies = useMoviesState((state) => state.movies);
  const { movieId } = useParams();
  const movie = movies.find((m) => m.id == movieId);

  return (
    <div>
      <h1>
        {movie.title}
        {`(${movie.year})`}
      </h1>
      <div className="details-container">
        <img src={movie.posterUrl} alt="movie poster" />
        <span>{`IMDb: ${movie.rating}`}</span>
        <span> {`Votes: ${movie.votes}`}</span>
        <span>{`Metascore: ${movie.metaScore}`}</span>
        <p>
          <span>Story</span>
          {movie.overview}
        </p>
        <div>Movie ID {movie.id}</div>
        <div>Year {movie.year}</div>
      </div>
    </div>
  );
};

export default MovieDetails;
