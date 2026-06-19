import React from "react";

const RecipeCard = ({ recipe, onClick, onToggleFavorite, isFavorite, onRate }) => {
  return (
    <div
      className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md cursor-pointer transition transform hover:scale-105"
      onClick={onClick}
    >
      <img
        src={recipe.image}
        alt={recipe.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3
          className="text-lg font-semibold text-gray-800 dark:text-white"
        >
          {recipe.title}
        </h3>

        <div className="flex items-center my-2">
          {[1, 2, 3, 4, 5].map((num) => (
            <span
              key={num}
              className={`text-xl ${
                num <= recipe.rating ? "text-yellow-500" : "text-gray-300"
              } cursor-pointer`}
              onClick={(e) => {
                e.stopPropagation();
                onRate(num);
              }}
            >
              ★
            </span>
          ))}
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(e);
          }}
          className="mt-2 text-sm px-3 py-1 rounded-full bg-yellow-400 hover:bg-yellow-500 transition text-black "
        >
          {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
        </button>
      </div>
    </div>
  );
};

export default RecipeCard;