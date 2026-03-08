import MovieCard from "../MovieCard/MovieCard";
import "./MoviesGrid.css";
import { useMoviesState } from "../../store/useMoviesState";
import { useEffect, useState } from "react";

const MoviesGrid = () => {
  const movies = useMoviesState((state) => state.movies);
  const setMovies = useMoviesState((state) => state.setMovies);
  const searchQuery = useMoviesState((state) => state.searchQuery);

  const fetchData = async () => {
    try {
      const response = await fetch("http://localhost:3000/api/movies", {
        method: "GET",
      });

      const { movies } = await response.json();
      setMovies(movies);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="movies-container">
      {movies
        .filter(
          (m) =>
            m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            m.genres.some((g) => g.toLowerCase().includes(searchQuery.toLowerCase())),
        )
        .map((m) => (
          <MovieCard key={m.id} movie={m} />
        ))}
    </div>
  );
};

export default MoviesGrid;
