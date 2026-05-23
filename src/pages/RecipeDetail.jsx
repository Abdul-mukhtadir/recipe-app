import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getMealById, extractIngredients } from "../utils/api";
import { useFavorites } from "../context/FavoritesContext";

export default function RecipeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { isFavorite, toggleFavorite } = useFavorites();

  useEffect(() => {
    setLoading(true);
    getMealById(id)
      .then((data) => {
        if (data) setMeal(data);
        else setError("Recipe not found.");
      })
      .catch(() => setError("Failed to load recipe."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="space-y-4 text-center">
          <div className="w-16 h-16 border-4 border-cream-200 border-t-ember-500 rounded-full animate-spin mx-auto" />
          <p className="text-ink-500 font-body">Loading recipe...</p>
        </div>
      </div>
    );
  }

  if (error || !meal) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🍽️</div>
          <h2 className="font-display text-2xl font-bold text-ink-800 mb-2">
            {error || "Recipe not found"}
          </h2>
          <button
            onClick={() => navigate("/")}
            className="mt-4 px-5 py-2.5 bg-ember-500 text-white rounded-xl font-medium hover:bg-ember-600 transition-colors"
          >
            ← Back to Recipes
          </button>
        </div>
      </div>
    );
  }

  const ingredients = extractIngredients(meal);
  const favorited = isFavorite(meal.idMeal);
  const videoId = meal.strYoutube?.split("v=")[1]?.split("&")[0];
  const instructions = meal.strInstructions
    ?.split(/\r?\n/)
    .filter((s) => s.trim().length > 10);

  return (
    <div className="min-h-screen pt-16 pb-12 bg-cream-50">
      {/* Back button */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-ink-500 hover:text-ink-800 transition-colors font-medium text-sm"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to recipes
        </button>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-4 space-y-8">
        {/* Hero */}
        <div className="relative rounded-3xl overflow-hidden shadow-xl animate-fade-in">
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="w-full h-56 sm:h-80 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <div className="flex flex-wrap gap-2 mb-3">
              {meal.strCategory && (
                <span className="px-3 py-1 bg-ember-500 text-white text-xs font-mono rounded-full">
                  {meal.strCategory}
                </span>
              )}
              {meal.strArea && (
                <span className="px-3 py-1 bg-white/20 text-white text-xs font-mono rounded-full">
                  🌍 {meal.strArea}
                </span>
              )}
            </div>
            <h1 className="font-display text-2xl sm:text-4xl font-bold text-white leading-tight">
              {meal.strMeal}
            </h1>
          </div>
          {/* Favorite button */}
          <button
            onClick={() => toggleFavorite(meal)}
            className={`absolute top-5 right-5 w-11 h-11 rounded-full flex items-center justify-center transition-all shadow-lg ${
              favorited
                ? "bg-ember-500 text-white scale-110"
                : "bg-white/20 backdrop-blur-sm text-white hover:bg-ember-500"
            }`}
            aria-label={favorited ? "Remove from favorites" : "Save to favorites"}
          >
            <svg className="w-5 h-5" fill={favorited ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        </div>

        {/* 2-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Ingredients column */}
          <div className="md:col-span-1 space-y-4 animate-fade-up">
            <div className="bg-white rounded-2xl border border-cream-200 p-5">
              <h2 className="font-display text-xl font-semibold text-ink-900 mb-4 flex items-center gap-2">
                🧂 Ingredients
                <span className="text-base font-body font-normal text-ink-400">({ingredients.length})</span>
              </h2>
              <ul className="space-y-2">
                {ingredients.map(({ ingredient, measure }, i) => (
                  <li key={i} className="flex items-center gap-3 py-2 border-b border-cream-100 last:border-0">
                    <img
                      src={`https://www.themealdb.com/images/ingredients/${ingredient}-Small.png`}
                      alt={ingredient}
                      className="w-8 h-8 object-contain rounded-lg bg-cream-100 flex-shrink-0"
                      onError={(e) => { e.target.style.display = "none"; }}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-ink-800 truncate">{ingredient}</p>
                      {measure && <p className="text-xs text-ink-400 font-mono">{measure}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Instructions column */}
          <div className="md:col-span-2 space-y-5 animate-fade-up" style={{ animationDelay: "100ms" }}>
            <div className="bg-white rounded-2xl border border-cream-200 p-5">
              <h2 className="font-display text-xl font-semibold text-ink-900 mb-5 flex items-center gap-2">
                📋 Instructions
              </h2>
              <ol className="space-y-4">
                {instructions?.map((step, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="flex-shrink-0 w-7 h-7 rounded-full bg-ember-100 text-ember-600 text-sm font-bold flex items-center justify-center font-mono mt-0.5">
                      {i + 1}
                    </span>
                    <p className="text-sm text-ink-700 leading-relaxed pt-1">{step.trim()}</p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Video */}
            {videoId && (
              <div className="bg-white rounded-2xl border border-cream-200 p-5 animate-fade-up" style={{ animationDelay: "200ms" }}>
                <h2 className="font-display text-xl font-semibold text-ink-900 mb-4">🎬 Video Tutorial</h2>
                <div className="aspect-video rounded-xl overflow-hidden">
                  <iframe
                    src={`https://www.youtube.com/embed/${videoId}`}
                    title={`${meal.strMeal} tutorial`}
                    className="w-full h-full"
                    allowFullScreen
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  />
                </div>
              </div>
            )}

            {/* Source */}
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
    </div>
  );
}
