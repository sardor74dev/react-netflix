import MovieCard from './MovieCard'
import { MOVIES } from './movies.data.js'
import { useState, useMemo } from 'react'
import { useDebounce } from './hooks/useDebounce'
import { useTheme } from './hooks/useTheme.js'

function App() {
  const {theme, toggleTheme} = useTheme()

  const [searchTerm, setSearchTerm] = useState('')

  const debouncedSearchTerm = useDebounce(searchTerm, 400)

  const movies = useMemo(() => {
    return MOVIES.filter((movie) => 
      movie.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase()))
  }, [debouncedSearchTerm])

  return (
    <div className="min-h-screen w-full bg-white dark:bg-black text-black dark:text-white px-6 py-5">
      <header className="mb-10 flex items-center justify-between">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
          alt="Netflix logo"
          className="h-8 w-auto"
        />
        <div>
          <input
            type="search"
            placeholder="Search movies..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value)
            }}  
          />
          <button
            onClick={toggleTheme}
            className="text-sm px-3 py-1 rounded border border-white/20 dark:border-white/10 hover:bg-white hover:text-black dark:hover:bg-white/10 transition"
          >
            {theme === 'dark' ? '🌞' : '🌙'}
          </button>
        </div>
      </header>
      <main className="flex gap-6">
        {
          movies.length? movies.map((movie) => (
            <MovieCard
              key={movie.name}
              image={movie.image}
              rating={movie.rating}
              trailerYoutubeId={movie.trailerYoutubeId}
            />
          )): <p>No movies found.</p>
        }
      </main>
    </div>
  )
}

export default App
