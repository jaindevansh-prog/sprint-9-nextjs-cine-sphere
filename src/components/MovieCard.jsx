"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

function MovieCard({ movie }) {
  const [favorite, setFavorite] = useState(false);

  useEffect(() => {
    const favorites =
      JSON.parse(localStorage.getItem("favorites")) || [];

    const isFavorite = favorites.some(
      (item) => item.id === movie.id
    );

    setFavorite(isFavorite);
  }, [movie.id]);

  const handleFavorite = () => {
    let favorites =
      JSON.parse(localStorage.getItem("favorites")) || [];

    if (favorite) {
      favorites = favorites.filter(
        (item) => item.id !== movie.id
      );
    } else {
      favorites.push(movie);
    }

    localStorage.setItem(
      "favorites",
      JSON.stringify(favorites)
    );

    window.dispatchEvent(new Event("storage"));

    setFavorite(!favorite);
  };

  return (
    <Link
      href={`/movie/${movie.id}`}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <div className="movie-card">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          loading="lazy"
        />

        <div className="heart-icon">
          {favorite ? "❤️" : "🤍"}
        </div>

        <div className="movie-info">
          <h3>{movie.title}</h3>

          <p>📅 {movie.release_date?.slice(0, 4)}</p>

          <p>⭐ {movie.vote_average?.toFixed(1)}</p>

          <button
            className="favorite-btn"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleFavorite();
            }}
          >
            {favorite ? "❤️ Favorited" : "🤍 Favorite"}
          </button>
        </div>
      </div>
    </Link>
  );
}

export default MovieCard;