"use client";

import { useState, useEffect } from "react";
import MovieGrid from "./MovieGrid";
import SearchBar from "./SearchBar";
import useDebounce from "../hooks/useDebounce";
import { getPopularMovies } from "../services/movieService";


function Home({ initialMovies }) {

  const [movies, setMovies] = useState(initialMovies || []);
  const [page,setPage] = useState(1);

  const [search,setSearch] = useState("");
  const [loading,setLoading] = useState(false);

  const [showFavorites,setShowFavorites] = useState(false);
  const [favoriteMovies,setFavoriteMovies] = useState([]);


  const debouncedSearch = useDebounce(search,500);



  // LOAD MOVIES

  useEffect(() => {
  if (page === 1) return;

  const loadMovies = async () => {
    setLoading(true);

    try {
      const data = await getPopularMovies(page);

      setMovies((prev) => {
        const combined = [...prev, ...data];

        return combined.filter(
          (movie, index, self) =>
            index === self.findIndex((m) => m.id === movie.id)
        );
      });
    } catch (err) {
      console.log(err);
    }

    setLoading(false);
  };

  loadMovies();
}, [page]);




  // LOAD FAVORITES

  const updateFavorites = ()=>{

    const favs =
    JSON.parse(localStorage.getItem("favorites")) || [];

    setFavoriteMovies(favs);

  };


  useEffect(()=>{

    updateFavorites();


    window.addEventListener(
      "storage",
      updateFavorites
    );


    return()=>{

      window.removeEventListener(
        "storage",
        updateFavorites
      );

    };


  },[]);






  // INFINITE SCROLL

  useEffect(()=>{


    const handleScroll=()=>{


      if(
        !showFavorites &&
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 300 &&
        !loading
      ){

        setPage(prev=>prev+1);

      }


    };


    window.addEventListener(
      "scroll",
      handleScroll
    );


    return()=>{

      window.removeEventListener(
        "scroll",
        handleScroll
      );

    };


  },[loading,showFavorites]);







  const filteredMovies =
  movies.filter(movie=>

    movie.title
    ?.toLowerCase()
    .includes(
      debouncedSearch.toLowerCase()
    )

  );







  return (

<div className="container">


<div className="navbar">


<h1 className="logo">
🎬 CineSphere
</h1>



<div className="nav-links">


<span
onClick={()=>{

setShowFavorites(false);

}}
>
🎬 Discover
</span>



<span
onClick={()=>{

updateFavorites();

setShowFavorites(true);

}}
>
❤️ Favorites ({favoriteMovies.length})
</span>



</div>


</div>





{
!showFavorites &&

<SearchBar
search={search}
setSearch={setSearch}
/>

}




<MovieGrid

movies={
showFavorites
?
favoriteMovies
:
filteredMovies
}

/>




{
loading &&

<h3
style={{
color:"white",
textAlign:"center",
margin:"30px"
}}
>
Loading Movies...
</h3>

}



</div>


  );

}


export default Home;