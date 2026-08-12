import { useContext, useState } from "react";
import { FavoritesContext } from "../context/FavoritesContext";

const ResultCard = ({title, artist, artwork, releaseDate, previewUrl, media}) => {
    
    const {favorites, setFavorites} = useContext(FavoritesContext);

    const [isFavorite, setIsFavorite] = useState(false);

    const handleFavorite = () => {

        const inFavorites = favorites.some((favorite) => {
            if (favorite.title === title && favorite.artist === artist) {
                return true;
            }
        });

        if (!inFavorites) {
            setFavorites([...favorites, {title, artist, artwork}]);
            setIsFavorite(true);

            setTimeout(() => {
                setIsFavorite(false);
            }, 3000);
        }

    };

    return (
        <div className="result-card">

            <img className="artwork" src={artwork} alt="Artwork" />

            {(media === "music" || media === "audiobook") && previewUrl && (
                <audio controls className="audio">
                    <source src={previewUrl} type="audio/mpeg" />
                </audio>
            )}

            <h2>Album Title: {title}</h2>
            <h3>Artist: {artist}</h3>

            <h3>Release Date: {releaseDate.slice(0, 10)}</h3>

            {isFavorite && <p>Added to Favorites</p>}

            <button type="button" className="favorite" onClick={handleFavorite}>
                Add to Favorite
            </button>

        </div>
    )
};

export default ResultCard;