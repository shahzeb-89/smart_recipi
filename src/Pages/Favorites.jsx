import React, { useContext, useState } from "react";
import { FavoritesContext } from "../Context/FavoritesContext";
import RecipeCard from "../Components/RecipeCard";
import RecipeModal from "../Components/RecipeModal";

const Favorites = () => {
  const { favorites, toggleFavorite, updateRating } = useContext(FavoritesContext);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-black">Your Favorite Recipes</h1>

      {favorites.length === 0 ? (
        <p className="text-black">No favorites yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {favorites.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              isFavorite={true}
              onClick={() => {
                setSelectedRecipe(recipe);
                setIsModalOpen(true);
              }}
              onToggleFavorite={(e) => {
                e.stopPropagation();
                toggleFavorite(recipe);
              }}
              onRate={(rating) => updateRating(recipe.id, rating)}
            />
          ))}
        </div>
      )}

      {isModalOpen && selectedRecipe && (
        <RecipeModal recipe={selectedRecipe} onClose={() => setIsModalOpen(false)} />
      )}
    </div>
  );
};

export default Favorites;
