import React, { useState, useEffect } from "react";

const StarRating = ({ recipeId }) => {
  const [rating, setRating] = useState(0);

  useEffect(() => {
   
    const savedRating = localStorage.getItem(`rating-${recipeId}`);
    if (savedRating) setRating(Number(savedRating));
  }, [recipeId]);

  const handleClick = (value) => {
    setRating(value);
    localStorage.setItem(`rating-${recipeId}`, value);
  };

  return (
    <div className="flex space-x-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          onClick={() => handleClick(star)}
          xmlns="http://www.w3.org/2000/svg"
          fill={star <= rating ? "gold" : "gray"}
          viewBox="0 0 24 24"
          stroke="none"
          className="w-6 h-6 cursor-pointer"
        >
          <path d="M12 17.27L18.18 21 16.54 13.97 22 9.24 14.81 8.63 12 2 9.19 8.63 2 9.24 7.46 13.97 5.82 21z" />
        </svg>
      ))}
    </div>
  );
};

export default StarRating;
