import FavoriteCard from "./FavoriteCard";
import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";

const FavoritesList = () => {

    const {favorites} = useContext(FavoritesContext);

    return (
        <div className="favorites-list">

            <h1>Favorites</h1>

            {favorites.length === 0 ? 
                (<p>No favorites added yet.</p>
            ) : (
                favorites.map((result, index) => {
                    return ( 
                        <FavoriteCard 
                            key={index}
                            title={result.title}
                            artist={result.artist}
                            artwork={result.artwork}
                        />
                    )
                })
            )}

        </div>
    )
};

export default FavoritesList;