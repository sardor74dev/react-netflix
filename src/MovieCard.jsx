import { useState, memo, useCallback } from 'react'
import FavoriteButton from './FavoriteButton'
import { Modal } from './components/ui/Modal'
import { Link } from 'react-router-dom'

function MovieCard({image, rating, trailerYoutubeId}) {
    const [isOpenTrailer, setIsOpenTrailer] = useState(false)

    const openTrailer = useCallback(() => {
        setIsOpenTrailer(true)
    }, [])

    return (
        <div
            className="relative w-50 rounded-2xl overflow-hidden bg-neutral-900 shadow-lg"
            onClick={openTrailer}
        >
            {isOpenTrailer && (
                <Modal
                    onClose={() => {
                        setIsOpenTrailer(false)
                    }}
                >
                    <iframe
                        width="560"
                        height="315"
                        src={`https://www.youtube.com/embed/${trailerYoutubeId}?si=wvRHvDO72TUt-vE_&amp;controls=0`}
                        title="YouTube video player"
                        frameborder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerpolicy="strict-origin-when-cross-origin"
                        allowfullscreen>
                    </iframe>
                </Modal>
            )}
            <img
                src={image}
                alt="movie poster"
                className="w-full h-auto object-cover"
            />

            <div className="absolute top-2 right-2 z-10 flex gap-2">
                <FavoriteButton />
                <Link
                    to={`/movie/${trailerYoutubeId}`}
                    className="btn"
                >View Details</Link>
            </div>

            <div className="absolute bottom-0 left-0 w-full bg-linear-to-t from-black/80 to-transparent p-2 text-sm text-white font-semibold">
                IMDb rating: {rating}
            </div>
        </div>
    )
}

export default memo(MovieCard)