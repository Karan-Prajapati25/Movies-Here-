
import MovieCard from "../components/MovieCard"
import { useEffect, useState } from "react";

function Home() {

    const [movie, setMovie] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const getData = async () => {

            try {
                const response = await fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${import.meta.env.VITE_TMDB_API_KEY}`);

                if (!response.ok) {
                    throw new Error("Error");
                }

                const result = await response.json();
                console.log(result);
                setMovie(result.results);
            }
            catch (err) {
                console.log(err.message);
            }
            finally {
                setLoading(false);
            }

        }
        getData();

    }, [])

    return (
        <div>
            {loading && <h4>Loading Movies...</h4>}
            {!loading && movie.length === 0 && <h4>No Movies Found.</h4>}

            <div className="grid grid-cols-3 gap-6 p-6">
                {movie.map((m)=>
                <MovieCard key={m.id} movie={m} />
            )}
            </div>
            
        </div >
    )
}

export default Home