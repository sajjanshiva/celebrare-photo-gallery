

import PhotoCard from './PhotoCard'

function Gallery({ photos, favourites, onToggleFavourite }) {

  // Empty state — shown when search returns no matches
  if (photos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-28 text-center">
        {/* Search icon */}
        <div className="w-14 h-14 rounded-btn bg-rose-bg border border-rose-light flex items-center justify-center mb-5">
          <svg className="w-6 h-6 text-rose-dim" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </div>
        <p className="font-display text-2xl italic text-body mb-2">No photos found</p>
        <p className="font-body text-sm text-muted">Try searching for a different photographer</p>
      </div>
    )
  }

  return (
  
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
      {photos.map(photo => (
        <PhotoCard
          key={photo.id}
          photo={photo}
          isFavourite={favourites.includes(photo.id)}
          onToggleFavourite={onToggleFavourite}
        />
      ))}
    </div>
  )
}

export default Gallery
