import React from 'react'
import { useContext } from 'react'
import { FavouriteContext } from '../context/FavouriteContext'
import MovieCard from '../components/MovieCard';



function Favourites() {
  const {favourites} = useContext(FavouriteContext);
  return (
    <div>
      {favourites ?
         <div className="grid grid-cols-3 gap-6 p-6">
                {favourites.map((m)=>
                <MovieCard key={m.id} movie={m} />
            )}
          </div>
      : "No Favourites Movie Found." }
    </div>
  )
}

export default Favourites