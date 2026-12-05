import { MovieCard } from './MovieCard'
import { MOVIES } from './movies.data.js'
import { useState } from 'react'
import { useDebounce } from './hooks/useDebounce'

function App() {
  const [searchTerm, setSearchTerm] = useState('')

  const debouncedSearchTerm = useDebounce(searchTerm, 400)

  const movies = MOVIES.filter((movie) => movie.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase()))

  return (
    <div className="min-h-screen w-full bg-black text-white px-6 py-5">
      <header className="mb-10 flex items-center justify-between">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
          alt="Netflix logo"
          className="h-8 w-auto"
        />
        <input
          type="search"
          placeholder="Search movies..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value)
          }}  
        />
      </header>
      <main className="flex gap-6">
        {
          movies.length? movies.map((movie) => (
            <MovieCard
              key={movie.name}
              image={movie.image}
              rating={movie.rating}
            />
          )): <p>No movies found.</p>
        }
      </main>
    </div>
  )
}

export default App
