import { lazy, Suspense, useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { MOVIES } from '../data/movies.data.js'

const LazyMovieComments = lazy(() => import('../components/MovieComments.jsx'))

export function MovieDetails() {
    const { id } = useParams()

    const movie = useMemo(() => {
        return MOVIES.find((movie) => movie.trailerYoutubeId === id)
    }, [id])

    if (!movie) return <p>Movie not found</p>

    return (
        <div className="min-h-screen px-6 py-10 bg-black text-white">
            <div className="flex flex-col md:flex-row gap-10 items-start">
                <img
                    src={movie.image}
                    alt="Movie Poster"
                    className="w-2/3 md:w-1/3 h-auto rounded-xl shadow-lg object-cover"
                />
                <div className="flex-1 space-y-4 text-left">
                    <h1 className="text-4xl font-bold">{movie.name}</h1>
                    <p className="text-sm text-gray-400">IMDb: {movie.rating}</p>

                    <p className="text-gray-300 text-sm">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                        Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    </p>

                    <Suspense fallback={<div>Loading...</div>}>
                        <LazyMovieComments />
                    </Suspense>
                </div>
            </div>
        </div>
    )
}