import { useState, useReducer, useMemo, useCallback, useEffect } from 'react'

import { useFetchPhotos }                  from './hooks/useFetchPhotos'
import { favouritesReducer, initialState } from './reducer/favouritesReducer'
import SearchBar                           from './components/SearchBar'
import Gallery                             from './components/Gallery'

// The key we use to store favourites in localStorage
const STORAGE_KEY = 'celebrare-favourites'


function App() {

  const { photos, loading, error } = useFetchPhotos()


  const [state, dispatch] = useReducer(
    favouritesReducer,
    initialState,
    () => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY)
        return saved ? { favourites: JSON.parse(saved) } : initialState
      } catch {
        return initialState  // if localStorage data is corrupted, start fresh
      }
    }
  )


  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.favourites))
  }, [state.favourites])


 
  const [searchTerm, setSearchTerm] = useState('')


 // call helps to stop unnecessary rerender of the search bar
  const handleSearch = useCallback((e) => {
    setSearchTerm(e.target.value)
  }, [])  


  
  const handleToggleFavourite = useCallback((photoId) => {
    const alreadySaved = state.favourites.includes(photoId)

    if (alreadySaved) {
      dispatch({ type: 'REMOVE_FAVOURITE', payload: photoId })
    } else {
      dispatch({ type: 'ADD_FAVOURITE', payload: photoId })
    }
  }, [state.favourites])




  const filteredPhotos = useMemo(() => {
    if (!searchTerm.trim()) return photos  // no search = show all

    const term = searchTerm.toLowerCase()
    return photos.filter(photo =>
      photo.author.toLowerCase().includes(term)
    )
  }, [photos, searchTerm])  // only recalculate when these two change



  const favouriteCount = state.favourites.length


  return (
    <div className="min-h-screen bg-page font-body">


      <header className="bg-page border-b border-rose-light px-6 py-7">
        <div className="max-w-6xl mx-auto flex items-center justify-between">

         
          <div>
            
            <p className="text-[9px] font-body tracking-[0.28em] uppercase text-muted mb-1">
             Photo Gallery Web App
            </p>

            
            <h1 className="font-display text-4xl font-bold text-ink leading-none">
              Celebr<em className="italic text-rose not-italic" style={{ fontStyle: 'italic' }}>are</em>
            </h1>

           
            <div className="w-10 h-0.5 bg-rose mt-2 rounded-full" />

            <p className="text-[9px] font-body tracking-[0.22em] uppercase text-muted mt-2">
              
            </p>
          </div>

         
          {favouriteCount > 0 && (
            <div className="flex items-center gap-2.5 bg-surface border border-rose-light px-5 py-2.5 rounded-pill shadow-badge">
              
              <svg className="w-4 h-4 fill-rose" viewBox="0 0 24 24">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              <span className="font-body text-sm font-medium text-body">
                {favouriteCount} saved
              </span>
            </div>
          )}
        </div>
      </header>


      <main className="max-w-6xl mx-auto px-6 py-10">

        
        <SearchBar
          searchTerm={searchTerm}
          onSearch={handleSearch}
          totalCount={photos.length}
          filteredCount={filteredPhotos.length}
        />

        {loading && (
          <div className="flex flex-col items-center justify-center py-28 gap-5">
           
            <div className="spinner w-10 h-10 rounded-full border-[3px] border-rose-light border-t-rose" />
            <p className="font-display text-xl italic text-muted">
              Loading photographs…
            </p>
          </div>
        )}

      
        {!loading && error && (
          <div className="flex flex-col items-center justify-center py-28 gap-4 text-center">
            
            <div className="w-14 h-14 rounded-btn bg-rose-bg border border-rose-light flex items-center justify-center">
              <svg className="w-6 h-6 text-rose" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            <p className="font-display text-2xl italic text-body">Something went wrong</p>
            <p className="font-body text-sm text-rose">{error}</p>
           
            <button
              onClick={() => window.location.reload()}
              className="mt-2 px-6 py-2.5 bg-rose text-white font-body text-sm rounded-btn hover:opacity-90 active:scale-95 transition-all duration-150"
            >
              Try Again
            </button>
          </div>
        )}

        {/* ── Gallery grid ── */}
        {!loading && !error && (
          <>
            {/* Section label + rule */}
            <div className="flex items-center gap-3 mb-5">
              <p className="font-display text-base italic text-muted whitespace-nowrap">
                All Photographs
              </p>
              <div className="flex-1 h-px bg-gradient-to-r from-rose-light to-transparent" />
              <p className="text-xs font-body text-muted">
                {filteredPhotos.length} photos
              </p>
            </div>

            <Gallery
              photos={filteredPhotos}
              favourites={state.favourites}
              onToggleFavourite={handleToggleFavourite}
            />
          </>
        )}
      </main>


      {/* ══ FOOTER ══════════════════════════════════════════════════════════ */}
      <footer className="border-t border-rose-light mt-16 py-6">
        <div className="flex items-center justify-center gap-3">
          <span className="text-[9px] font-body tracking-[0.18em] uppercase text-muted">Celebrare</span>
          <span className="w-1 h-1 rounded-full bg-rose-light" />
          <span className="text-[9px] font-body tracking-[0.18em] uppercase text-muted">Photo Gallery</span>
          <span className="w-1 h-1 rounded-full bg-rose-light" />
          <span className="text-[9px] font-body tracking-[0.18em] uppercase text-muted">React + Vite + Tailwind</span>
          <span className="w-1 h-1 rounded-full bg-rose-light" />
          <span className="text-[12px] font-body tracking-[0.18em] uppercase text-muted">@SHIVA MANI</span>
        </div>
      </footer>

    </div>
  )
}

export default App
