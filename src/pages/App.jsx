import MovieCard from '../components/MovieCard.jsx'
import { MOVIES } from '../data/movies.data.js'
import { useMemo } from 'react'
import { useDebounce } from '../hooks/useDebounce.js'
import { useOutletContext } from 'react-router-dom'

function App() {
  const { searchTerm } = useOutletContext()
  const debouncedSearchTerm = useDebounce(searchTerm, 400)

  const movies = useMemo(() => {
    return MOVIES.filter((movie) => 
      movie.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase()))
  }, [debouncedSearchTerm])

  return (
    <div className="flex gap-6">
      {movies.length ? (
        movies.map((movie) => (
          <MovieCard
            key={movie.name}
            image={movie.image}
            rating={movie.rating}
            trailerYoutubeId={movie.trailerYoutubeId}
          />
        ))
      ) : (
        <p>No movies found.</p>
      )}
    </div>
  )
}

export default App
