import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

export default function RecipeCard({ meal, index = 0 }) {
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const favorited = isFavorite(meal.idMeal);

  const handleFavorite = (e) => {
    e.stopPropagation();
    toggleFavorite(meal);
  };

  return (
    <article
      className="group relative bg-white rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-fade-up"
      style={{ animationDelay: `${Math.min(index * 60, 400)}ms`, animationFillMode: "both" }}
      onClick={() => navigate(`/recipe/${meal.idMeal}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && navigate(`/recipe/${meal.idMeal}`)}
      aria-label={`View recipe for ${meal.strMeal}`}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-cream-100">
        {!imgLoaded && !imgError && (
          <div className="absolute inset-0 skeleton" />
        )}
        {!imgError ? (
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${
              imgLoaded ? "opacity-100" : "opacity-0"
            }`}
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-cream-200">
            <span className="text-4xl">🍽️</span>
          </div>
        )}

        {/* Category badge */}
        {meal.strCategory && (
          <div className="absolute top-3 left-3">
            <span className="px-2.5 py-1 bg-white/90 backdrop-blur-sm text-ink-800 text-xs font-mono font-medium rounded-full border border-cream-200">
              {meal.strCategory}
            </span>
          </div>
        )}

        {/* Favorite button */}
        <button
          onClick={handleFavorite}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 ${
            favorited
              ? "bg-ember-500 text-white scale-110"
              : "bg-white/90 backdrop-blur-sm text-ink-500 hover:bg-ember-500 hover:text-white hover:scale-110"
          }`}
          aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
        >
          <svg className="w-4 h-4" fill={favorited ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-display text-lg font-semibold text-ink-900 line-clamp-2 group-hover:text-ember-500 transition-colors leading-snug">
          {meal.strMeal}
        </h3>
        {meal.strArea && (
          <p className="mt-1.5 text-sm text-ink-500 font-body flex items-center gap-1">
            <span>🌍</span>
            <span>{meal.strArea} Cuisine</span>
          </p>
        )}
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs text-ink-400 font-mono">#{meal.idMeal}</span>
          <span className="text-ember-500 text-sm font-medium group-hover:underline">
            View Recipe →
          </span>
        </div>
      </div>
    </article>
  );
}
