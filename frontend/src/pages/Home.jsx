import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import FavoritesList from "../components/FavoritesList";
import ResultCard from "../components/ResultCard";
import { searchMusic } from "../services/api";
import { useState } from "react";

const Home = () => {

    const [searchTerm, setSearchTerm] = useState("");
    const [selectedMedia, setSelectedMedia] = useState("all");

    const [results, setResults] = useState([]);

    const [loading, setLoading] = useState(false);

    const [noResultsFound, setNoResultsFound] = useState(false);
    
    const handleSearch = async() => {

        setResults([]);
        setLoading(true);

        try {
            let mediaToSearch = selectedMedia;

            //Had to make a work around for movies
            if (selectedMedia === "movie") {
                mediaToSearch = "all";
            }

            const data = await searchMusic(searchTerm, mediaToSearch);
            
            let filteredResults = data.results;

            if (selectedMedia === "movie") {
                filteredResults = data.results.filter(
                    (result) => result.kind === "feature-movie"
                );
            }
            
            if (filteredResults.length === 0) {
                setNoResultsFound(true);
            } else {
                setNoResultsFound(false);
            }

            setResults(filteredResults);

        } catch (error) {
            console.error("Search failed:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="home-page">
            <Navbar />

            <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} selectedMedia={selectedMedia} setSelectedMedia={setSelectedMedia} handleSearch={handleSearch}/>

            {loading && <p>Searching...</p>}
            {noResultsFound && <p>No results Found.</p>}

            <FavoritesList />

            {results.map((result, index) => {
                return <ResultCard
                            key={index}
                            title={result.trackName}
                            artist={result.artistName}
                            artwork={result.artworkUrl100}
                            releaseDate={result.releaseDate}
                            previewUrl={result.previewUrl}
                            media={selectedMedia}
                        />
            })}

        </div>
    )
};

export default Home;