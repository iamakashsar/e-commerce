import React from 'react';
import { toast } from 'react-toastify';
import { useFavorites } from '../contexts/FavoritesContext';

const FavoriteToggleIcon = ({ product }) => {
  const {
    favoritesLists,
    addItemToFavoriteList,
    removeItemFromFavoriteList,
  } = useFavorites();

  const FAVORITE_LIST_NAME = "Favorites";
  const currentList = favoritesLists[FAVORITE_LIST_NAME] || [];

  const isFavorited = currentList.some(item => item.id === product.id);

  const toggleFavorite = (e) => {
    e.preventDefault();     // ✅ prevent navigating to product detail
    e.stopPropagation();    // ✅ prevent link bubbling

    if (isFavorited) {
      removeItemFromFavoriteList(product.id, FAVORITE_LIST_NAME);
      toast.info("Removed from Favorites");
    } else {
      addItemToFavoriteList(product, FAVORITE_LIST_NAME);
      toast.success("Added to Favorites");
    }
  };

  return (
    <button
      className="btn btn-link p-0 border-0"
      onClick={toggleFavorite}
      aria-label="Toggle favorite"
    >
      <img
        src={
          isFavorited
            ? "/images/icons/favorite.png"
            : "/images/icons/favorite_select.png"
        }
        alt="Favorite Icon"
        style={{ width: "25px", height: "25px" }}
      />
    </button>
  );
};

export default FavoriteToggleIcon;
