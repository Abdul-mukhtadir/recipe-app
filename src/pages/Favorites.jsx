import React, { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import RecipeCard from "../components/RecipeCard";
import RecipeModal from "../components/RecipeModal";
import { getMealById } from "../utils/api";

export default function Favorites() {
  const { favorites } = useFavorites();
  const navigate = useNavigate();
  const [selectedMeal, setSelectedMeal] = useState(null);

  const handleCardClick = useCallback(async (mealId) => {
    try {
      const full = await getMealById(mealId);
      if (full) setSelectedMeal(full);
    } catch {}
  }, []);

  if (favorites.length === 0) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center px-4 animate-fade-in">
          <div className="text-7xl mb-6">💛</div>
          <h1 className="font-display text-3xl font-bold text-ink-900 mb-3">
            No favorites yet
          </h1>
          <p className="text-ink-500 max-w-sm mx-auto mb-8">
            Browse recipes and tap the heart icon to save your favorites here.
          </p>
          <button
            onClick={() => navigate("/")}
            className="px-6 py-3 bg-ember-500 text-white rounded-xl font-medium hover:bg-ember-600 transition-colors shadow-md"
          >
            Explore Recipes
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="bg-gradient-to-r from-ember-500 to-ember-600 py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="font-mono text-ember-200 text-xs tracking-widest uppercase mb-2">Your Collection</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-1">
            Saved Recipes
          </h1>
          <p className="text-ember-100 text-sm">
            {favorites.length} recipe{favorites.length !== 1 ? "s" : ""} saved
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {favorites.map((meal, i) => (
            <div key={meal.idMeal} onClick={() => handleCardClick(meal.idMeal)}>
              <RecipeCard meal={meal} index={i} />
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <button
            onClick={() => navigate("/")}
            className="px-6 py-3 bg-ink-900 text-white rounded-xl font-medium hover:bg-ink-700 transition-colors"
          >
            ← Find More Recipes
          </button>
        </div>
      </div>

      {selectedMeal && (
        <RecipeModal meal={selectedMeal} onClose={() => setSelectedMeal(null)} />
      )}
    </div>
  );
}