import { readFile } from "node:fs/promises";

export const getMovies = async (req, res) => {
  try {
    const moviesJson = await readFile("./data/data.json", "utf-8");
    const movies = JSON.parse(moviesJson);

    const moviesResponse = movies.map((m) => ({
      id: m.imdbID,
      title: m.Title,
      year: m.Year,
      runtime: m.Runtime,
      language: m.Language.split(","),
      rating: m.imdbRating,
      genres: m.Genre.split(","),
      overview: m.Plot,
      posterUrl: m.Poster,
      votes: m.imdbVotes,
      metaScore: m.metascore
    }));

    res.status(200).json({
      ok: true,
      movies: moviesResponse,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      ok: false,
      message: "Internal Server Error",
    });
  }
};
