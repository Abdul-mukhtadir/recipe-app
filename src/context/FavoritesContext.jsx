import React, { createContext, useContext, useState, useEffect } from "react";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    try {
      const stored = localStorage.getItem("savor_favorites");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("savor_favorites", JSON.stringify(favorites));
  }, [favorites]);

  const addFavorite = (meal) => {
    setFavorites((prev) => {
      if (prev.find((m) => m.idMeal === meal.idMeal)) return prev;
      return [...prev, meal];
    });
  };

  const removeFavorite = (mealId) => {
    setFavorites((prev) => prev.filter((m) => m.idMeal !== mealId));
  };

  const isFavorite = (mealId) => favorites.some((m) => m.idMeal === mealId);

  const toggleFavorite = (meal) => {
    if (isFavorite(meal.idMeal)) {
      removeFavorite(meal.idMeal);
    } else {
      addFavorite(meal);
    }
  };

  return (
    <FavoritesContext.Provider
      value={{ favorites, addFavorite, removeFavorite, isFavorite, toggleFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}
