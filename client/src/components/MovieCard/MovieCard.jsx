import "./MovieCard.css";
import { useNavigate } from "react-router";

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();

  return (
    <div className="container" onClick={()=>{navigate(`/movie/${movie.id}`)}}>
      <div
        className="movie-header"
        style={{ backgroundImage: `url(${movie.posterUrl})` }}
      >
        {movie.title}
      </div>
      <div className="movie-details">
        <div>Year</div>
        <div>{movie.year}</div>
      </div>
      <div className="movie-details">
        <div>Runtime</div>
        <div>{movie.runtime}</div>
      </div>
      <div className="movie-details">
        <div>Genre</div>
        <div>{movie.genres}</div>
      </div>
      <div className="movie-details">
        <div>Language</div>
        <div>{movie.language}</div>
      </div>
      <button className="select-seats-btn">Select Seats</button>
    </div>
  );
};

export default MovieCard;
