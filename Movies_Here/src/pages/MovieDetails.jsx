import React, { useState, useEffect, useContext } from 'react'
import { useParams } from 'react-router'
import { FavouriteContext } from '../context/FavouriteContext';

function MovieDetails() {

  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  const {favourites, addMovie, removeMovie} = useContext(FavouriteContext);


    const isFavourite = movie ? favourites.some((m)=>m.id===movie.id): false;
  

  useEffect(() => {

    const getData = async () => {
      setLoading(true);

      try {
        const response = await fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${import.meta.env.VITE_TMDB_API_KEY}`);

        if (!response.ok) {
          throw new Error("Error");
        }

        const result = await response.json();
        setMovie(result);
      }
      catch (err) {
        console.log(err.message);
      }
      finally {
        setLoading(false);
      }

    }
    getData();

  }, [id])

    return (
    <div className="bg-black text-white min-h-screen p-8">

      {loading && <h2>Loading Movie Details...</h2>}

      {!loading && !movie && <h2>Movie not found.</h2>}

      {!loading && movie && (

        <div className="max-w-5xl mx-auto mt-10 flex flex-col md:flex-row gap-8">

          <div className="w-full md:w-1/3">
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              className="w-full rounded-lg"
            />
          </div>

         
          <div className="w-full md:w-2/3">

            <h1 className="text-4xl font-bold mb-4">
              {movie.title}
            </h1>

            <p className="text-gray-400 mb-4">
              Release Date: {movie.release_date}
            </p>

            <p className="text-yellow-400 text-xl mb-6">
              ⭐ {movie.vote_average?.toFixed(1)} / 10
            </p>

            <h2 className="text-2xl font-semibold mb-3">
              Overview
            </h2>

            <p className="text-gray-300 leading-7">
              {movie.overview}
            </p>

            <h2 className="text-2xl font-semibold mt-6 mb-3">
              Genres
            </h2>

            <div className="flex flex-wrap gap-2">
              {movie.genres?.map((genre) => (
                <span
                  key={genre.id}
                  className="bg-gray-800 px-3 py-2 rounded-lg"
                >
                  {genre.name}
                </span>
              ))}
            </div>

            <div>
              <button className='mt-7 bg-red-700 text-white p-1 border rounded-lg px-7 font-medium'
                onClick={() => isFavourite ? removeMovie(movie.id) : addMovie(movie)}
              > 
                {isFavourite ? "Remove from Favourites" : "Add to Favourites"}
              </button>
            </div>

          </div>

        </div>
      )}

    </div>
  )
}

export default MovieDetails