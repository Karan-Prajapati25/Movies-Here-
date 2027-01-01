import { createContext, useState } from "react"

export const FavouriteContext = createContext();

function FavouriteProvider ({children}) {

    const [favourites , setFavourites] = useState([]);

    const addMovie = (movie)=>{
        
        const isMoviePresent = favourites.some((m)=>m.id===movie.id);
        if(isMoviePresent) return;
        else{
           setFavourites((prev)=>[...prev,movie]);
        }
    }

    const removeMovie = (id)=>{
        setFavourites((prev)=>prev.filter((m)=>m.id!==id))
    }

    return (
        <FavouriteContext.Provider value={{favourites, addMovie, removeMovie}}>
            {children}
        </FavouriteContext.Provider>
    )
}
export default FavouriteProvider