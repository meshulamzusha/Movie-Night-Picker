import express from "express";
import cors from "cors";

import { getMovies } from "./features/movies/movies.controller.js";

const app = express();

app.use(express.json(), cors());

app.get("/api/movies", getMovies);


export default app;
