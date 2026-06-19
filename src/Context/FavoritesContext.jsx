import { createContext, useEffect, useState } from "react";

export const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(stored);
  }, []);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (recipe) => {
    setFavorites((prev) => {
      const exists = prev.some((fav) => fav.id === recipe.id);
      if (exists) return prev.filter((fav) => fav.id !== recipe.id);
      return [...prev, recipe];
    });
  };

  const updateRating = (id, rating) => {
    setFavorites((prev) =>
      prev.map((f) => (f.id === id ? { ...f, rating } : f))
    );
  };

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, updateRating }}>
      {children}
    </FavoritesContext.Provider>
  );
};
