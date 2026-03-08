import "./App.css";
import MoviesGrid from "./components/MoviesGrid/MoviesGrid";
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetaills/MovieDetails";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="movie/:movieId" element={<MovieDetails />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
