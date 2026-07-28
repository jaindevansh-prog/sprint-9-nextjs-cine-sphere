import { getMovieDetails } from "../../../services/movieService";

export async function generateMetadata({ params }) {
  const { id } = await params;

  const movie = await getMovieDetails(id);

  return {
    title: movie.title,
    description: movie.overview,
  };
}

export default async function MoviePage({ params }) {
  const { id } = await params;

  const movie = await getMovieDetails(id);

  return (
    <div
      style={{
        background: "#111",
        color: "white",
        minHeight: "100vh",
        padding: "40px",
      }}
    >
      <h1>{movie.title}</h1>

      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
        width="300"
      />

      <p>⭐ {movie.vote_average}</p>
      <p>{movie.overview}</p>
    </div>
  );
}