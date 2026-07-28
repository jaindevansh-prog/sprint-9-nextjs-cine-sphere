"use client";

function MovieModal({ movie, closeModal }) {

  return (
    <div className="modal-overlay">

      <div className="movie-modal">

        <button
          className="close-btn"
          onClick={closeModal}
        >
          ✖
        </button>


        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />


        <div className="modal-info">

          <h1>{movie.title}</h1>


          <p>
            📅 Release Year: {movie.release_date?.slice(0,4)}
          </p>


          <p>
            ⭐ Rating: {movie.vote_average?.toFixed(1)}
          </p>


          <h3>
            Overview
          </h3>


          <p>
            {movie.overview ||
              "No description available for this movie."}
          </p>


        </div>

      </div>

    </div>
  );
}

export default MovieModal;