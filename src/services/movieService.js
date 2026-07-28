const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

const fallbackMovies = [
  {
    id: 1,
    title: "Inception",
    poster_path: "/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    vote_average: 8.8,
    release_date: "2010-07-16",
    overview: "A skilled thief enters dreams to steal secrets."
  },
  {
    id: 2,
    title: "Interstellar",
    poster_path: "/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    vote_average: 8.7,
    release_date: "2014-11-07",
    overview: "A team travels through a wormhole to save humanity."
  },
  {
    id: 3,
    title: "The Dark Knight",
    poster_path: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    vote_average: 9.0,
    release_date: "2008-07-18",
    overview: "Batman faces the Joker."
  }
];

export async function getPopularMovies(page = 1) {
  try {
    const response = await fetch(
      `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=${page}`,
      {
        cache: "no-store",
      }
    );

    if (!response.ok) {
      return fallbackMovies;
    }

    const data = await response.json();
    return data.results;
  } catch {
    return fallbackMovies;
  }
}
export async function getMovieDetails(id) {

  const controller = new AbortController();

  const timeout = setTimeout(() => {
    controller.abort();
  }, 2000);

  try {

    const response = await fetch(
      `${BASE_URL}/movie/${id}?api_key=${API_KEY}`,
      {
        cache: "no-store",
        signal: controller.signal,
      }
    );

    clearTimeout(timeout);

    if (!response.ok) {
      return fallbackMovies.find((m) => m.id == id) || fallbackMovies[0];
    }

    return await response.json();

  } catch {

    clearTimeout(timeout);

    return fallbackMovies.find((m) => m.id == id) || fallbackMovies[0];
  }
}