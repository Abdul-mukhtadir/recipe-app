import axios from "axios";

const BASE = "https://www.themealdb.com/api/json/v1/1";

const api = axios.create({ baseURL: BASE });

export const searchMealsByName = async (query) => {
  const { data } = await api.get(`/search.php?s=${encodeURIComponent(query)}`);
  return data.meals || [];
};

export const getMealById = async (id) => {
  const { data } = await api.get(`/lookup.php?i=${id}`);
  return data.meals ? data.meals[0] : null;
};

export const getMealsByCategory = async (category) => {
  const { data } = await api.get(`/filter.php?c=${encodeURIComponent(category)}`);
  return data.meals || [];
};

export const getMealsByIngredient = async (ingredient) => {
  const { data } = await api.get(`/filter.php?i=${encodeURIComponent(ingredient)}`);
  return data.meals || [];
};

export const getAllCategories = async () => {
  const { data } = await api.get("/categories.php");
  return data.categories || [];
};

export const getMealsByArea = async (area) => {
  const { data } = await api.get(`/filter.php?a=${encodeURIComponent(area)}`);
  return data.meals || [];
};

export const getAllAreas = async () => {
  const { data } = await api.get("/list.php?a=list");
  return data.meals || [];
};

export const getRandomMeal = async () => {
  const { data } = await api.get("/random.php");
  return data.meals ? data.meals[0] : null;
};

// Extract ingredients from meal object
export const extractIngredients = (meal) => {
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ingredient && ingredient.trim()) {
      ingredients.push({ ingredient: ingredient.trim(), measure: measure?.trim() || "" });
    }
  }
  return ingredients;
};
