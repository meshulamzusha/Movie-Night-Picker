import { create } from "zustand";

export const useMoviesState = create((set) => ({
  movies: [],

  searchQuery: "",

  setMovies: (movies) =>
    set(() => ({
      movies: movies,
    })),

  setSearchQuery: (value) =>
    set(() => ({ searchQuery: value })),
}));
