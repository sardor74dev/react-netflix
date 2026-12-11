import { useState, memo } from 'react'

function FavoriteButton({}) {
    const [isFavorite, setIsFavorite] = useState(false)

    return (
        <button onClick={() => setIsFavorite(!isFavorite)} className="p-1.5!">
            {isFavorite ? '❤️': '🤍'}
        </button>
    )
}

export default memo(FavoriteButton)