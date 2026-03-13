function SearchBar({ searchTerm, onSearch, totalCount, filteredCount }) {
  return (
    <div className="w-full max-w-xl mx-auto mb-10">

      <p className="text-xs font-body tracking-[0.22em] uppercase text-muted mb-2">
        Search Photographs
      </p>

    
      <div className="relative">

        <svg
          className="absolute left-4 top-1/2 -translate-y-1/2 text-rose-dim w-4 h-4"
          fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>

        
        <input
          type="text"
          value={searchTerm}
          onChange={onSearch}           
          placeholder="Search by photographer name..."
          className="
            w-full pl-11 pr-4 py-3
            bg-surface border border-rose-light rounded-input
            font-body text-sm text-body placeholder-rose-dim
            shadow-input
            focus:outline-none focus:border-rose
            transition-colors duration-200
          "
        />
      </div>

      
      {searchTerm && (
        <p className="mt-2 text-xs font-body text-muted text-right">
          Showing{' '}
          <span className="text-rose font-medium">{filteredCount}</span>
          {' '}of {totalCount} photos
        </p>
      )}
    </div>
  )
}

export default SearchBar
