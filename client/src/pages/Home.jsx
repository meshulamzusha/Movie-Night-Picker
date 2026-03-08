import MoviesGrid from "../components/MoviesGrid/MoviesGrid";
import SearchMovies from "../components/SearchMovies/SearchMovies";

const Home = () => {
  return (
    <div>
      <h1>Movie Night</h1>
      <h4>Search a movie and pick your seats</h4>
      <SearchMovies />
      <MoviesGrid />
    </div>
  );
};

export default Home;
