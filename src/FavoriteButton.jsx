import { useState } from 'react'
export function FavoriteButton({}) {
    const [isFavorite, setIsFavorite] = useState(false)

    return (
        <button onClick={() => setIsFavorite(!isFavorite)} className="p-1.5!">
            {isFavorite ? '❤️': '🤍'}
        </button>
    )
}