import React, { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import RecipeCard from "../components/RecipeCard";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import SkeletonCard from "../components/SkeletonCard";
import RecipeModal from "../components/RecipeModal";
import { useRecipes } from "../hooks/useRecipes";
import { getRandomMeal, getMealById } from "../utils/api";

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedMeal, setSelectedMeal] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [randomLoading, setRandomLoading] = useState(false);

  const {
    meals,
    loading,
    error,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedIngredient,
    setSelectedIngredient,
    clearFilters,
  } = useRecipes();

  const hasActiveFilters = !!(searchQuery || selectedCategory || selectedIngredient);

  // Handle ?random=true from navbar
  useEffect(() => {
    if (searchParams.get("random") === "true") {
      setSearchParams({});
      handleRandom();
    }
  }, []); // eslint-disable-line

  const handleRandom = async () => {
    setRandomLoading(true);
    try {
      const meal = await getRandomMeal();
      if (meal) setSelectedMeal(meal);
    } catch {}
    setRandomLoading(false);
  };

  const handleCardClick = useCallback(async (mealId) => {
    try {
      const full = await getMealById(mealId);
      if (full) setSelectedMeal(full);
    } catch {}
  }, []);

  return (
    <div className="min-h-screen pt-20 pb-12">
      {/* Hero header */}
      <div className="bg-gradient-to-br from-ink-900 via-ink-800 to-ink-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle at 20% 50%, #F97316 0%, transparent 60%), radial-gradient(circle at 80% 20%, #EA580C 0%, transparent 50%)" }}
        />
        <div className="relative max-w-4xl mx-auto px-4 py-12 sm:py-16 text-center">
          <p className="font-mono text-ember-400 text-sm tracking-widest uppercase mb-3 animate-fade-in">
            Discover · Cook · Savor
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight animate-fade-up">
            What will you
            <span className="text-ember-400 italic"> cook </span>
            today?
          </h1>
          <p className="text-ink-300 text-base sm:text-lg mb-8 max-w-xl mx-auto animate-fade-up" style={{ animationDelay: "100ms" }}>
            Explore thousands of recipes from around the world, filter by cuisine, ingredients, and more.
          </p>

          {/* Search bar */}
          <div className="max-w-xl mx-auto animate-fade-up" style={{ animationDelay: "200ms" }}>
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Search for pasta, chicken, sushi..."
            />
          </div>

          {/* Quick actions */}
          <div className="flex items-center justify-center gap-3 mt-4 animate-fade-up" style={{ animationDelay: "300ms" }}>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 transition-all ${
                showFilters || hasActiveFilters
                  ? "bg-ember-500 text-white"
                  : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" />
              </svg>
              {hasActiveFilters ? "Filters active" : "Filters"}
              {hasActiveFilters && (
                <span className="bg-white/30 text-white text-xs rounded-full px-1.5 py-0.5">
                  {[searchQuery, selectedCategory, selectedIngredient].filter(Boolean).length}
                </span>
              )}
            </button>
            <button
              onClick={handleRandom}
              disabled={randomLoading}
              className="px-4 py-2 rounded-full bg-white/10 text-white text-sm font-medium hover:bg-white/20 transition-all flex items-center gap-2 disabled:opacity-60"
            >
              {randomLoading ? "..." : "🎲"} Random Recipe
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {/* Filter bar */}
        {showFilters && (
          <div className="mb-6 animate-fade-up">
            <FilterBar
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              selectedIngredient={selectedIngredient}
              onIngredientChange={setSelectedIngredient}
              onClear={clearFilters}
              hasActiveFilters={hasActiveFilters}
            />
          </div>
        )}

        {/* Active filters summary */}
        {hasActiveFilters && !showFilters && (
          <div className="mb-4 flex flex-wrap gap-2 items-center animate-fade-in">
            <span className="text-sm text-ink-500">Active filters:</span>
            {searchQuery && (
              <FilterPill label={`"${searchQuery}"`} onRemove={() => setSearchQuery("")} />
            )}
            {selectedCategory && (
              <FilterPill label={selectedCategory} onRemove={() => setSelectedCategory("")} />
            )}
            {selectedIngredient && (
              <FilterPill label={`Contains: ${selectedIngredient}`} onRemove={() => setSelectedIngredient("")} />
            )}
            <button onClick={clearFilters} className="text-xs text-ember-500 hover:underline">
              Clear all
            </button>
          </div>
        )}

        {/* Results count */}
        {!loading && !error && (
          <div className="mb-5 flex items-center justify-between">
            <p className="text-sm text-ink-500 font-mono">
              {meals.length === 0
                ? "No recipes found"
                : `${meals.length} recipe${meals.length !== 1 ? "s" : ""} found`}
            </p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="text-center py-16 animate-fade-in">
            <div className="text-5xl mb-4">😞</div>
            <p className="font-display text-xl text-ink-700 mb-2">Something went wrong</p>
            <p className="text-ink-500 text-sm mb-4">{error}</p>
            <button
              onClick={clearFilters}
              className="px-5 py-2.5 bg-ember-500 text-white rounded-xl text-sm font-medium hover:bg-ember-600 transition-colors"
            >
              Try again
            </button>
          </div>
        )}

        {/* Grid */}
        {!error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {loading
              ? Array.from({ length: 12 }).map((_, i) => <SkeletonCard key={i} />)
              : meals.map((meal, i) => (
                  <div key={meal.idMeal} onClick={() => handleCardClick(meal.idMeal)}>
                    <RecipeCard meal={meal} index={i} />
                  </div>
                ))}
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && meals.length === 0 && (
          <div className="text-center py-24 animate-fade-in">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="font-display text-2xl font-semibold text-ink-800 mb-2">No recipes found</h3>
            <p className="text-ink-500 mb-6">
              Try adjusting your search or filters to find what you're looking for.
            </p>
            <button
              onClick={clearFilters}
              className="px-6 py-3 bg-ember-500 text-white rounded-xl font-medium hover:bg-ember-600 transition-colors"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>

      {/* Recipe Modal */}
      {selectedMeal && (
        <RecipeModal meal={selectedMeal} onClose={() => setSelectedMeal(null)} />
      )}
    </div>
  );
}

function FilterPill({ label, onRemove }) {
  return (
    <span className="flex items-center gap-1 px-3 py-1 bg-ember-100 text-ember-700 rounded-full text-xs font-medium">
      {label}
      <button onClick={onRemove} className="hover:text-ember-900 ml-0.5" aria-label="Remove filter">✕</button>
    </span>
  );
}
