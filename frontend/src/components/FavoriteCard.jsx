import { useContext, useState } from "react";
import { FavoritesContext } from "../context/FavoritesContext";

const FavoriteCard = ({title, artist, artwork}) => {
    
    const {favorites, setFavorites} = useContext(FavoritesContext);

    const handleRemoveFavorite = () => {
        const updatedFavorites = favorites.filter((favorite) => {
            return !(favorite.title === title && favorite.artist === artist);
        });

        setFavorites(updatedFavorites);
    }
    
    return (
        <div className="favorite-card">

            <img className="artwork" src={artwork} alt="Artwork"/>

            <h2>Album Title: {title}</h2>
            <h3>Artist: {artist}</h3>

            <button type="button" className="remove-favorite" onClick={handleRemoveFavorite}>
                Remove Favorite
            </button>

        </div>
    )
};

export default FavoriteCard;