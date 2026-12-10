import { Outlet } from 'react-router-dom'
import { useState } from 'react'
import { useTheme } from '../hooks/useTheme'

export function Layout() {
    const { theme, toggleTheme } = useTheme()
    const [searchTerm, setSearchTerm] = useState('')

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
                        onChange={(event) => setSearchTerm(event.target.value)}
                    />
                    <button
                        onClick={toggleTheme}
                        className="text-sm px-3 py-1 rounded border border-white/20 dark:border-white/10 hover:bg-white hover:text-black dark:hover:bg-white/10 transition"
                    >
                        {theme === 'dark' ? '🌞' : '🌙'}
                    </button>
                </div>
            </header>
            <main className="flex-1 p-4">
                <Outlet context={{ searchTerm }} />
            </main>
            <footer className="bg-black text-white p-4 text-center">
                &copy; 2024 My Movie App. All rights reserved.
            </footer>
        </div>
    )
}