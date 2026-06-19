import React, { useState, useEffect, useContext } from "react";
import RecipeCard from "../Components/RecipeCard";
import RecipeModal from "../Components/RecipeModal";
import SearchBar from "../Components/SearchBar";
import CategoryFilter from "../Components/CategoryFilter";
import recipesData from "../Data/recipesData";
import { FavoritesContext } from "../Context/FavoritesContext";

const Home = () => {
  const categories = ["All", "Spicy", "Sweets", "Breakfast", "Lunch", "Dessert"];
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [recipes, setRecipes] = useState([]);

  const { favorites, toggleFavorite, updateRating } = useContext(FavoritesContext);

 useEffect(() => {
  const storedRatings = JSON.parse(localStorage.getItem("recipeRatings")) || {};

  const updated = recipesData.map((recipe) => {
    const fav = favorites.find((f) => f.id === recipe.id);
    const rating = storedRatings[recipe.id] || fav?.rating || 0;

    return { ...recipe, rating };
  });

  setRecipes(updated);
}, [favorites]);


 const handleRate = (id, rating) => {
  // 1. Update rating in recipes state (to reflect instantly)
  setRecipes((prev) =>
    prev.map((r) => (r.id === id ? { ...r, rating } : r))
  );

  // 2. Save rating to localStorage (persist even after reload)
  const storedRatings = JSON.parse(localStorage.getItem("recipeRatings")) || {};
  storedRatings[id] = rating;
  localStorage.setItem("recipeRatings", JSON.stringify(storedRatings));

  // 3. If recipe is in favorites, also update its rating there
  updateRating(id, rating);
};



  const filteredRecipes = recipes.filter((recipe) => {
    const matchSearch = recipe.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCategory = selectedCategory === "All" || recipe.category === selectedCategory;
    return matchSearch && matchCategory;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredRecipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            isFavorite={favorites.some((f) => f.id === recipe.id)}
            onClick={() => {
              setSelectedRecipe(recipe);
              setIsModalOpen(true);
            }}
            onToggleFavorite={(e) => {
              e.stopPropagation();
              toggleFavorite(recipe);
            }}
            onRate={(rating) => handleRate(recipe.id, rating)}
          />
        ))}
      </div>

      {isModalOpen && selectedRecipe && (
        <RecipeModal recipe={selectedRecipe} onClose={() => setIsModalOpen(false)} />
      )}
    </div>
  );
};

export default Home;
