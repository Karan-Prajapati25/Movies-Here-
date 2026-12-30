import { NavLink } from "react-router"

function MovieCard({movie}) {

    return (

        <div className="bg-neutral-primary-soft block max-w-sm p-6 border border-default rounded-base shadow-xs">
           <NavLink to={`/movie/${movie.id}`} >
                <img className="rounded-base" src= {`https://image.tmdb.org/t/p/w500/${movie.poster_path}`} alt= {movie.title} />
           </NavLink>
            
                <h5 className="mt-6 mb-2 text-2xl font-semibold tracking-tight text-heading">{movie.title}</h5>

                <h2 className="mt-6 mb-2 text-2xl font-semibold tracking-tight text-heading"> Rating : {movie.vote_average}/10 </h2>
                <h1 className="mt-6 mb-2 text-2xl font-semibold tracking-tight text-heading"> Release Date : {movie.release_date} </h1>

            <NavLink to={`/movie/${movie.id}`} className="inline-flex items-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">
                More Details
                <svg className="w-4 h-4 ms-1.5 rtl:rotate-180 -me-0.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 12H5m14 0-4 4m4-4-4-4" /></svg>
            </NavLink>
        </div>

    )
}

export default MovieCard