import { useDebounce } from "../../hooks/useDebounce";
import { useMoviesState } from "../../store/useMoviesState";

const SearchMovies = () => {
  const search = useMoviesState((state) => state.searchQuery);
  const setSearch = useMoviesState((state) => state.setSearchQuery);
  const debouncedSearch = useDebounce(search, 500);

  const handleChange = (e) => {
    setSearch(e.target.value);
  };

  return (
    <div>
      <input
        value={debouncedSearch}
        onChange={handleChange}
        placeholder="Search movie by title or genre..."
      />
    </div>
  );
};

export default SearchMovies;
