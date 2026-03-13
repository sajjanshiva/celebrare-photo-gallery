import { useState } from 'react'

function PhotoCard({ photo, isFavourite, onToggleFavourite }) {

  const [isPopping, setIsPopping] = useState(false)

  function handleHeartClick() {
    //  Trigger the pop animation
    setIsPopping(true)
    setTimeout(() => setIsPopping(false), 300)

    // Tell App.jsx to add or remove this photo from favourites
    onToggleFavourite(photo.id)
  }

  return (
    <div className="card group bg-surface rounded-card border border-rose-light shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden">

      <div className="overflow-hidden aspect-[4/3] relative">
        <img
          src={`https://picsum.photos/id/${photo.id}/600/450`}
          alt={`Photo by ${photo.author}`}
          className="card-img w-full h-full object-cover transition-transform duration-500"
          loading="lazy"
        />

        {isFavourite && (
          <div className="absolute top-2 left-2 flex items-center gap-1 bg-surface text-rose text-[10px] font-body font-medium tracking-wider uppercase px-2.5 py-1 rounded-tag shadow-badge">
            <svg className="w-2.5 h-2.5 fill-rose" viewBox="0 0 24 24">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            Saved
          </div>
        )}
      </div>

      
      <div className="flex items-center justify-between px-3.5 py-3 border-t border-rose-light">

        
        <div className="overflow-hidden mr-2">
          <p className="text-[9px] font-body tracking-[0.18em] uppercase text-muted mb-0.5">
            Photographer
          </p>
          <p className="text-sm font-body text-body truncate">
            {photo.author}
          </p>
        </div>

        
        <button
          onClick={handleHeartClick}
          aria-label={isFavourite ? 'Remove from saved' : 'Save photo'}
          className={`
            flex-shrink-0 w-9 h-9 rounded-btn flex items-center justify-center
            border transition-all duration-200
            ${isFavourite
              ? 'bg-rose-bg border-rose-light'    // pink background when saved
              : 'bg-surface border-rose-light hover:bg-rose-bg'  // white when not saved
            }
          `}
        >
          <svg
            className={`w-4 h-4 transition-colors duration-200 ${isPopping ? 'heart-pop' : ''} ${isFavourite ? 'fill-rose stroke-rose' : 'fill-none stroke-rose-dim'}`}
            strokeWidth="1.8"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
            />
          </svg>
        </button>
      </div>
    </div>
  )
}

export default PhotoCard
