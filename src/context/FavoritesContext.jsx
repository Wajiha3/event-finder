import React, { createContext, useContext, useState } from 'react';

const FavoritesContext = createContext();

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};

export const FavoritesProvider = ({ children }) => {
  const [favoriteEvents, setFavoriteEvents] = useState([]);

  const addToFavorites = (event) => {
    setFavoriteEvents(prev => {
      // Check if event is already in favorites
      if (prev.some(fav => fav.id === event.id)) {
        return prev; // Don't add duplicate
      }
      return [...prev, event];
    });
  };

  const removeFromFavorites = (eventId) => {
    setFavoriteEvents(prev => prev.filter(event => event.id !== eventId));
  };

  const toggleFavorite = (event) => {
    const isFavorite = favoriteEvents.some(fav => fav.id === event.id);
    if (isFavorite) {
      removeFromFavorites(event.id);
    } else {
      addToFavorites(event);
    }
  };

  const isFavorite = (eventId) => {
    return favoriteEvents.some(event => event.id === eventId);
  };

  return (
    <FavoritesContext.Provider value={{
      favoriteEvents,
      addToFavorites,
      removeFromFavorites,
      toggleFavorite,
      isFavorite
    }}>
      {children}
    </FavoritesContext.Provider>
  );
};
