import { useState, useEffect, useCallback, useRef } from "react";
import {
  searchMealsByName,
  getMealsByCategory,
  getMealsByIngredient,
} from "../utils/api";

export function useRecipes() {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedIngredient, setSelectedIngredient] = useState("");
  const debounceRef = useRef(null);

  const fetchMeals = useCallback(async (query, category, ingredient) => {
    setLoading(true);
    setError(null);
    try {
      let results = [];

      if (ingredient) {
        const byIngredient = await getMealsByIngredient(ingredient);
        if (category) {
          const byCategory = await getMealsByCategory(category);
          const catIds = new Set(byCategory.map((m) => m.idMeal));
          results = byIngredient.filter((m) => catIds.has(m.idMeal));
        } else {
          results = byIngredient;
        }
        if (query && results.length > 0) {
          results = results.filter((m) =>
            m.strMeal.toLowerCase().includes(query.toLowerCase())
          );
        }
      } else if (category) {
        results = await getMealsByCategory(category);
        if (query) {
          results = results.filter((m) =>
            m.strMeal.toLowerCase().includes(query.toLowerCase())
          );
        }
      } else if (query) {
        results = await searchMealsByName(query);
      } else {
        results = await searchMealsByName("");
      }

      setMeals(results);
    } catch (err) {
      setError("Failed to fetch recipes. Please try again.");
      setMeals([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      fetchMeals(searchQuery, selectedCategory, selectedIngredient);
    }, 400);
    return () => clearTimeout(debounceRef.current);
  }, [searchQuery, selectedCategory, selectedIngredient, fetchMeals]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("");
    setSelectedIngredient("");
  };

  return {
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
    refetch: () => fetchMeals(searchQuery, selectedCategory, selectedIngredient),
  };
}