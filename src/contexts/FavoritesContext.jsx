import React, { createContext, useContext, useState } from 'react';

// Create the context
const FavoritesContext = createContext();

// Custom hook for consuming context
export const useFavorites = () => useContext(FavoritesContext);

// Start with empty favorites
const initialFavorites = {}; // ✅ No default items or lists

// Provider component
export const FavoritesProvider = ({ children }) => {
  const [favoritesLists, setFavoritesLists] = useState(initialFavorites);

  // Get total number of favorite items across all lists
  const getTotalFavoriteItems = () => {
    return Object.values(favoritesLists).flat().length;
  };

  // Get all favorite list names
  const getListNames = () => Object.keys(favoritesLists);

  // Add item to a list; create list if it doesn't exist
  const addFavoriteListWithItem = (listName, item) => {
    const cleanName = listName.trim();
    if (!cleanName) return;

    setFavoritesLists(prevLists => {
      const list = prevLists[cleanName] || [];
      const alreadyExists = list.some(i => i.id === item.id);

      return {
        ...prevLists,
        [cleanName]: alreadyExists ? list : [...list, item],
      };
    });
  };

  // Add item to an existing favorite list
  const addItemToFavoriteList = (item, listName) => {
    if (!listName) return;

    setFavoritesLists(prevLists => {
      const list = prevLists[listName] || [];
      if (list.some(i => i.id === item.id)) return prevLists;

      return {
        ...prevLists,
        [listName]: [...list, item],
      };
    });
  };

  // Remove an item from a favorite list
  const removeItemFromFavoriteList = (itemId, listName) => {
    if (!favoritesLists[listName]) return;

    setFavoritesLists(prevLists => ({
      ...prevLists,
      [listName]: prevLists[listName].filter(item => item.id !== itemId),
    }));
  };

  // Optional: delete a whole favorite list
  const deleteFavoriteList = (listName) => {
    const updatedLists = { ...favoritesLists };
    delete updatedLists[listName];
    setFavoritesLists(updatedLists);
  };

  // Provide context values
  const value = {
    favoritesLists,
    getListNames,
    getTotalFavoriteItems,
    addItemToFavoriteList,
    addFavoriteListWithItem,
    removeItemFromFavoriteList,
    deleteFavoriteList, // ✅ optional utility
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
};
