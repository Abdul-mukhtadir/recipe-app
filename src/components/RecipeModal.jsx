import React, { useEffect } from "react";
import { useFavorites } from "../context/FavoritesContext";
import { extractIngredients } from "../utils/api";

export default function RecipeModal({ meal, onClose }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorited = isFavorite(meal.idMeal);
  const ingredients = extractIngredients(meal);

  // Lock scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  // Close on Escape
  useEffect(() => {
    const handler = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  const videoId = meal.strYoutube
    ? meal.strYoutube.split("v=")[1]?.split("&")[0]
    : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Recipe: ${meal.strMeal}`}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-ink-900/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full sm:max-w-3xl max-h-[95vh] sm:max-h-[90vh] bg-cream-50 rounded-t-3xl sm:rounded-3xl overflow-hidden flex flex-col animate-fade-up shadow-2xl">
        {/* Hero image + header */}
        <div className="relative h-48 sm:h-64 flex-shrink-0">
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-ink-900/20 to-transparent" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 left-4 w-9 h-9 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-colors"
            aria-label="Close"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Favorite button */}
          <button
            onClick={() => toggleFavorite(meal)}
            className={`absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center transition-all ${
              favorited ? "bg-ember-500 text-white" : "bg-white/20 backdrop-blur-sm text-white hover:bg-ember-500"
            }`}
            aria-label={favorited ? "Remove from favorites" : "Save to favorites"}
          >
            <svg className="w-4 h-4" fill={favorited ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>

          {/* Title overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
            <div className="flex flex-wrap gap-2 mb-2">
              {meal.strCategory && (
                <span className="px-2.5 py-0.5 bg-ember-500/90 text-white text-xs font-mono rounded-full">
                  {meal.strCategory}
                </span>
              )}
              {meal.strArea && (
                <span className="px-2.5 py-0.5 bg-white/20 text-white text-xs font-mono rounded-full">
                  🌍 {meal.strArea}
                </span>
              )}
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white leading-tight">
              {meal.strMeal}
            </h2>
          </div>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {/* Ingredients */}
          <section>
            <h3 className="font-display text-lg font-semibold text-ink-900 mb-3 flex items-center gap-2">
              <span className="w-6 h-6 bg-ember-100 rounded-full flex items-center justify-center text-ember-600 text-sm">🧂</span>
              Ingredients
              <span className="text-sm font-body font-normal text-ink-400">({ingredients.length})</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {ingredients.map(({ ingredient, measure }, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-2.5 bg-white rounded-xl border border-cream-200"
                >
                  <img
                    src={`https://www.themealdb.com/images/ingredients/${ingredient}-Small.png`}
                    alt={ingredient}
                    className="w-8 h-8 object-contain rounded-lg bg-cream-100 flex-shrink-0"
                    onError={(e) => { e.target.style.display = "none"; }}
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-ink-800 truncate">{ingredient}</p>
                    {measure && (
                      <p className="text-xs text-ink-400 font-mono">{measure}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Instructions */}
          <section>
            <h3 className="font-display text-lg font-semibold text-ink-900 mb-3 flex items-center gap-2">
              <span className="w-6 h-6 bg-forest-700/10 rounded-full flex items-center justify-center text-forest-700 text-sm">📋</span>
              Instructions
            </h3>
            <div className="space-y-3">
              {meal.strInstructions
                ?.split(/\r?\n/)
                .filter((s) => s.trim().length > 10)
                .map((step, i) => (
                  <div key={i} className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-ember-100 text-ember-600 text-xs font-bold flex items-center justify-center mt-0.5 font-mono">
                      {i + 1}
                    </span>
                    <p className="text-sm text-ink-700 leading-relaxed">{step.trim()}</p>
                  </div>
                ))}
            </div>
          </section>

          {/* YouTube */}
          {videoId && (
            <section>
              <h3 className="font-display text-lg font-semibold text-ink-900 mb-3 flex items-center gap-2">
                <span>🎬</span> Video Tutorial
              </h3>
              <a
                href={meal.strYoutube}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-xl hover:bg-red-100 transition-colors group"
              >
                <div className="w-12 h-12 bg-red-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-ink-800 group-hover:text-red-600 transition-colors">Watch on YouTube</p>
                  <p className="text-xs text-ink-500 truncate max-w-xs">{meal.strYoutube}</p>
                </div>
              </a>
            </section>
          )}

          {/* Source link */}
          {meal.strSource && (
            <a
              href={meal.strSource}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center py-3 rounded-xl border-2 border-dashed border-ink-300 text-ink-500 text-sm hover:border-ember-400 hover:text-ember-500 transition-all"
            >
              📖 View Original Recipe
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
