
import React, { useState, useEffect } from "react";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Favorites from "./Pages/Favorites";
import recipesData from "./Data/recipesData";

function App() {
  
  const [recipes, setRecipes] = useState([]);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const storedFavorites = JSON.parse(localStorage.getItem("favorites")) || [];

    
    const updated = recipesData.map((recipe) => {
      const fav = storedFavorites.find((f) => f.id === recipe.id);
      return fav ? { ...recipe, rating: fav.rating || 0 } : recipe;
    });

    setRecipes(updated);
    setFavorites(storedFavorites);
  }, []);

  
  const toggleFavorite = (recipe) => {
    const isFav = favorites.some((fav) => fav.id === recipe.id);
    let updatedFavorites;

    if (isFav) {
      updatedFavorites = favorites.filter((fav) => fav.id !== recipe.id);
    } else {
      updatedFavorites = [...favorites, recipe];
    }

    setFavorites(updatedFavorites);
    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
  };

  
  const handleRate = (id, rating) => {
    const updatedRecipes = recipes.map((r) =>
      r.id === id ? { ...r, rating } : r
    );
    setRecipes(updatedRecipes);

    const updatedFavs = favorites.map((f) =>
      f.id === id ? { ...f, rating } : f
    );
    setFavorites(updatedFavs);
    localStorage.setItem("favorites", JSON.stringify(updatedFavs));
  };

  return (
    <div
      className="bg-cover bg-center min-h-screen flex flex-col"
      style={{
        backgroundImage: `url('https://media.istockphoto.com/id/1313187927/vector/cooking-food-and-vegetables-background.jpg?s=612x612&w=0&k=20&c=qC9BPv5TLtYEh-_myYacOZSugAEUx4S_uq5s6H33-ss=')`,
      }}
    >
      <Header />
      <main className="flex-grow">
        <Routes>
          {         /* Home route with recipes and favorites */}
          <Route
            path="/"
            element={
              <Home
                recipes={recipes}
                favorites={favorites}
                toggleFavorite={toggleFavorite}
                handleRate={handleRate}
              />
            }
          />
          <Route
            path="/favorites"
            element={
              <Favorites
                favorites={favorites}
                toggleFavorite={toggleFavorite}
                handleRate={handleRate}
              />
            }
          />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
