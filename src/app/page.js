import Home from "../components/Home";
import { getPopularMovies } from "../services/movieService";

export default async function Page() {
  const movies = await getPopularMovies();

  return <Home initialMovies={movies} />;
}