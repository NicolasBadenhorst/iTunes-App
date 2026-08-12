const SearchBar = ({searchTerm, setSearchTerm, selectedMedia, setSelectedMedia, handleSearch}) => {
    
    return (
        <div className="container search-bar">
            <label htmlFor="search-term">Search: </label>
            <input 
                type="text" 
                name="search-term" 
                id="search-term"
                className="search-term" 
                value={searchTerm} 
                onChange={(e) => setSearchTerm(e.target.value)} 
                placeholder="Search for songs, podcasts or movies..." 
                onKeyDown={(e) => {
                    if (e.key === "Enter"){
                        handleSearch();
                    }}
                }
                required
            />
        
            <label htmlFor="media">Media: </label>
            <select id="media" name="media" value={selectedMedia} onChange={(e) => setSelectedMedia(e.target.value)}>
                <option value="all">All</option>
                <option value="music">Music</option>
                <option value="movie">Movie</option>
                <option value="podcast">Podcast</option>
                <option value="audiobook">Audiobook</option>
                <option value="shortFilm">Short Film</option>
                <option value="tvShow">TV Shows</option>
                <option value="software">Software</option>
                <option value="ebook">Ebook</option>
            </select>

            <button type="button" onClick={handleSearch}>Search</button>
        </div>
    )
};

export default SearchBar;