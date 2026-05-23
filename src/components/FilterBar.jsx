import React, { useState, useEffect } from "react";
import { getAllCategories, getAllAreas } from "../utils/api";

export default function FilterBar({
  selectedCategory,
  onCategoryChange,
  selectedIngredient,
  onIngredientChange,
  onClear,
  hasActiveFilters,
}) {
  const [categories, setCategories] = useState([]);
  const [areas, setAreas] = useState([]);
  const [activeTab, setActiveTab] = useState("category");
  const [ingredientInput, setIngredientInput] = useState(selectedIngredient);

  useEffect(() => {
    getAllCategories().then(setCategories).catch(() => {});
    getAllAreas().then(setAreas).catch(() => {});
  }, []);

  useEffect(() => {
    setIngredientInput(selectedIngredient);
  }, [selectedIngredient]);

  const handleIngredientSubmit = (e) => {
    e.preventDefault();
    onIngredientChange(ingredientInput.trim());
  };

  const COMMON_INGREDIENTS = [
    "Chicken", "Beef", "Salmon", "Pasta", "Rice",
    "Tomato", "Garlic", "Cheese", "Eggs", "Potato",
  ];

  return (
    <div className="bg-white rounded-2xl border border-cream-200 shadow-sm overflow-hidden">
      {/* Tab switcher */}
      <div className="flex border-b border-cream-200">
        {["category", "area", "ingredient"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-3 text-sm font-medium capitalize transition-colors ${
              activeTab === tab
                ? "border-b-2 border-ember-500 text-ember-500 bg-cream-50"
                : "text-ink-500 hover:text-ink-800 hover:bg-cream-50"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="p-4">
        {/* Category tab */}
        {activeTab === "category" && (
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => onCategoryChange("")}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                !selectedCategory
                  ? "bg-ink-900 text-white"
                  : "bg-cream-100 text-ink-700 hover:bg-cream-200"
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat.idCategory}
                onClick={() => onCategoryChange(
                  selectedCategory === cat.strCategory ? "" : cat.strCategory
                )}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === cat.strCategory
                    ? "bg-ember-500 text-white"
                    : "bg-cream-100 text-ink-700 hover:bg-cream-200"
                }`}
              >
                {cat.strCategory}
              </button>
            ))}
          </div>
        )}

        {/* Area tab */}
        {activeTab === "area" && (
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => onCategoryChange("")}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                !selectedCategory
                  ? "bg-ink-900 text-white"
                  : "bg-cream-100 text-ink-700 hover:bg-cream-200"
              }`}
            >
              All
            </button>
            {areas.map((a) => (
              <button
                key={a.strArea}
                onClick={() => onCategoryChange(
                  selectedCategory === a.strArea ? "" : a.strArea
                )}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === a.strArea
                    ? "bg-ember-500 text-white"
                    : "bg-cream-100 text-ink-700 hover:bg-cream-200"
                }`}
              >
                {a.strArea}
              </button>
            ))}
          </div>
        )}

        {/* Ingredient tab */}
        {activeTab === "ingredient" && (
          <div className="space-y-3">
            <form onSubmit={handleIngredientSubmit} className="flex gap-2">
              <input
                type="text"
                value={ingredientInput}
                onChange={(e) => setIngredientInput(e.target.value)}
                placeholder="e.g. chicken, garlic..."
                className="flex-1 px-3 py-2 bg-cream-50 border border-cream-200 rounded-xl text-sm focus:outline-none focus:border-ember-400 text-ink-900 placeholder:text-ink-400"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-ember-500 text-white rounded-xl text-sm font-medium hover:bg-ember-600 transition-colors"
              >
                Filter
              </button>
            </form>
            <div className="flex flex-wrap gap-2">
              {COMMON_INGREDIENTS.map((ing) => (
                <button
                  key={ing}
                  onClick={() => { onIngredientChange(ing); setIngredientInput(ing); }}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                    selectedIngredient?.toLowerCase() === ing.toLowerCase()
                      ? "bg-ember-500 text-white"
                      : "bg-cream-100 text-ink-700 hover:bg-cream-200"
                  }`}
                >
                  {ing}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Clear filters */}
        {hasActiveFilters && (
          <button
            onClick={onClear}
            className="mt-3 w-full py-2 rounded-xl border border-dashed border-ink-300 text-ink-500 text-sm hover:border-ember-400 hover:text-ember-500 transition-all"
          >
            ✕ Clear all filters
          </button>
        )}
      </div>
    </div>
  );
}
