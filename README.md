# 🍽️ Savor — Recipe Explorer

A dynamic recipe application built with React and TailwindCSS, powered by [TheMealDB API](https://www.themealdb.com/api.php).

## Features

- 🔍 **Search** recipes by name or keyword (debounced)
- 🏷️ **Filter** by category, cuisine area, and ingredient
- 🃏 **Recipe cards** with images, category badges, and favorites
- 📄 **Full recipe details** — ingredients, step-by-step instructions, YouTube embed
- ❤️ **Favorites** — persisted in localStorage
- 🎲 **Random recipe** discovery
- 📱 Fully responsive (mobile-first)

## Tech Stack

- React 18 + React Router v6
- TailwindCSS v3
- Axios for API calls
- TheMealDB public API

## Getting Started

```bash
npm install
npm start
```

App runs at `http://localhost:3000`

## Folder Structure

```
src/
├── components/
│   ├── Navbar.jsx         # Top navigation bar
│   ├── RecipeCard.jsx     # Recipe grid card
│   ├── RecipeModal.jsx    # Full recipe modal
│   ├── SearchBar.jsx      # Search input
│   ├── FilterBar.jsx      # Category/Area/Ingredient filters
│   └── SkeletonCard.jsx   # Loading skeleton
├── context/
│   └── FavoritesContext.jsx  # Global favorites state
├── hooks/
│   └── useRecipes.js      # Search + filter logic hook
├── pages/
│   ├── Home.jsx           # Main browse page
│   ├── RecipeDetail.jsx   # Full recipe page
│   ├── Favorites.jsx      # Saved recipes page
│   └── NotFound.jsx       # 404 page
├── utils/
│   └── api.js             # All TheMealDB API calls
├── App.jsx
├── index.js
└── index.css
```

## API Reference

All calls use `https://www.themealdb.com/api/json/v1/1/`

| Endpoint | Purpose |
|----------|---------|
| `/search.php?s=` | Search by name |
| `/lookup.php?i=` | Get full meal by ID |
| `/filter.php?c=` | Filter by category |
| `/filter.php?a=` | Filter by area |
| `/filter.php?i=` | Filter by ingredient |
| `/categories.php` | List all categories |
| `/random.php` | Random meal |
