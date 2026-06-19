

const recipesData = [
  {
    id: 1,
    name: "Spicy Chicken Curry",
    category: "Spicy",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTc4zpZR3Qv6r6V_46zHsQM-AXC--nPEVOURA&s",
    ingredients: [
      "1 lb chicken",
      "2 tbsp chili powder",
      "1 onion, chopped",
      "2 garlic cloves",
      "1 cup tomato puree",
      "Salt to taste",
      "2 tbsp oil",
    ],
    instructions:
      "Heat oil in a pan, sauté onions and garlic until golden. Add chicken and chili powder, cook for 5 mins. Pour tomato puree, simmer for 20 mins. Add salt and serve hot.",
  rating: 0,
    },
  {
    id: 2,
    name: "Sweet Mango Pudding",
    category: "Sweets",
    image: "https://boyeatsworld.in/wp-content/uploads/2021/06/IMG-1798.jpg",
    ingredients: [
      "2 ripe mangoes",
      "1 cup milk",
      "1/2 cup sugar",
      "2 tbsp gelatin",
      "1 tsp vanilla extract",
    ],
    instructions:
      "Puree mangoes. Heat milk with sugar, dissolve gelatin in warm water. Mix all, pour into molds, chill for 3 hours. Serve chilled.",
      rating: 0,
  },
  {
    id: 3,
    name: "Classic Pancakes",
    category: "Breakfast",
    image: "https://villacocina.com/wp-content/uploads/2023/01/Classic-pancakes-WEBSITE-480x270.jpg",
    ingredients: [
      "1 cup flour",
      "1 tbsp sugar",
      "1 egg",
      "1 cup milk",
      "2 tbsp butter, melted",
      "1 tsp baking powder",
      "Pinch of salt",
    ],
    instructions:
      "Mix dry ingredients. Whisk egg and milk, combine. Cook on a hot griddle until golden on both sides. Serve with syrup.",
      rating: 0,
  },
  {
    id: 4,
    name: "Grilled Cheese Sandwich",
    category: "Lunch",
    image: "https://www.simplyrecipes.com/thmb/s5S9hJRHY-5zyQehcVCnnkzL73M=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/__opt__aboutcom__coeus__resources__content_migration__simply_recipes__uploads__2019__05__EYF-Italian-Grilled-Cheese-LEAD-4-7052fb3d52574c4dad77dc2f28d72256.jpg",
    ingredients: [
      "2 slices bread",
      "2 slices cheddar cheese",
      "1 tbsp butter",
    ],
    instructions:
      "Butter bread slices. Place cheese between slices. Grill in pan until bread is golden and cheese melted. Serve warm.",
  rating:0,
    },
  {
    id: 5,
    name: "Caesar Salad",
    category: "Healthy",
    image: "https://steamandbake.com/wp-content/uploads/2022/02/Chicken-Caesar-hero-web-1080x675-1.jpg",
    ingredients: [
      "1 head romaine lettuce",
      "1/4 cup Caesar dressing",
      "1/4 cup croutons",
      "2 tbsp grated Parmesan cheese",
    ],
    instructions:
      "Toss lettuce with dressing. Top with croutons and Parmesan. Serve immediately.",
      rating: 0,
  },
  {
    id: 6,
    name: "Chocolate Brownies",
    category: "Dessert",
    image: "https://icecreambakery.in/wp-content/uploads/2024/12/Brownie-Recipe-with-Cocoa-Powder.jpg",
    ingredients: [
      "1/2 cup butter",
      "1 cup sugar",
      "2 eggs",
      "1/3 cup cocoa powder",
      "1/2 cup flour",
      "1/4 tsp salt",
      "1/4 tsp baking powder",
    ],
    instructions:
      "Melt butter, mix with sugar and eggs. Add cocoa, flour, salt, and baking powder. Bake at 350°F for 25 minutes. Cool and serve.",
      rating: 0,
  },
  {
    id: 7,
    name: "Vegetable Stir Fry",
    category: "Healthy",
    image: "https://recipe30.com/wp-content/uploads/2021/08/Asian-stirfried-vegetables.jpg",
    ingredients: [
      "1 cup broccoli florets",
      "1 cup bell peppers",
      "1 cup carrots",
      "2 tbsp soy sauce",
      "1 tbsp olive oil",
      "2 garlic cloves",
    ],
    instructions:
      "Heat oil in wok. Add garlic, then vegetables. Stir fry for 5-7 mins. Add soy sauce, cook 2 more mins. Serve hot.",
      rating: 0,
  },
  {
    id: 8,
    name: "Spicy Beef Tacos",
    category: "Spicy",
    image: "https://www.unileverfoodsolutions.com.sg/dam/global-ufs/mcos/SEA/calcmenu/recipes/SG-recipes/red-meats-&-red-meat-dishes/%E9%A6%99%E8%BE%A3%E7%95%AA%E8%8C%84%E9%85%B1%E6%B1%81%E7%89%9B%E8%82%89%E7%8E%89%E7%B1%B3%E9%A5%BC/main-header.jpg",
    ingredients: [
      "1 lb ground beef",
      "2 tbsp taco seasoning",
      "8 taco shells",
      "1 cup shredded lettuce",
      "1/2 cup diced tomatoes",
      "1/2 cup shredded cheese",
    ],
    instructions:
      "Cook beef with seasoning. Fill taco shells with beef, lettuce, tomatoes, and cheese. Serve immediately.",
      rating: 0,
  },
  {
    id: 9,
    name: "Fruit Salad",
    category: "Sweets",
    image: "https://www.cookitrealgood.com/wp-content/uploads/2024/08/DSC04332-720x405.png",
    ingredients: [
      "1 cup strawberries",
      "1 cup blueberries",
      "1 cup pineapple chunks",
      "1 banana, sliced",
      "1 tbsp honey",
      "Juice of 1 lime",
    ],
    instructions:
      "Combine all fruits in a bowl. Drizzle honey and lime juice. Toss gently and serve chilled.",
      rating: 0,
  },
  {
    id: 10,
    name: "Omelette",
    category: "Breakfast",
    image: "https://www.healthyfood.com/wp-content/uploads/2018/02/Basic-omelette.jpg",
    ingredients: [
      "3 eggs",
      "1/4 cup chopped onions",
      "1/4 cup chopped tomatoes",
      "Salt and pepper to taste",
      "1 tbsp butter",
    ],
    instructions:
      "Beat eggs with salt and pepper. Melt butter in pan, add onions and tomatoes, cook 2 mins. Pour eggs and cook until set. Fold and serve.",
      rating: 0,
  },
  {
    id: 11,
    name: "Chicken Caesar Wrap",
    category: "Lunch",
    image: "https://popmenucloud.com/cdn-cgi/image/width%3D1200%2Cheight%3D1200%2Cfit%3Dscale-down%2Cformat%3Dauto%2Cquality%3D60/dlgnouqv/295b1c52-0482-467c-8618-55431ee51f7f.jpg",
    ingredients: [
      "1 tortilla wrap",
      "1/2 cup grilled chicken",
      "1/4 cup Caesar dressing",
      "Lettuce leaves",
      "Parmesan cheese",
    ],
    instructions:
      "Spread dressing on wrap. Add chicken, lettuce, and cheese. Roll tightly and slice. Serve fresh.",
      rating: 0,
  },
  {
    id: 12,
    name: "Vanilla Cupcakes",
    category: "Dessert",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTelcshxqytt6pkmTGhGW7WLiQHuQ3X1YkRrA&s",
    ingredients: [
      "1 1/2 cups flour",
      "1 cup sugar",
      "1/2 cup butter",
      "2 eggs",
      "1/2 cup milk",
      "2 tsp vanilla extract",
      "1 1/2 tsp baking powder",
    ],
    instructions:
      "Mix dry and wet ingredients separately, combine. Bake at 350°F for 20-25 mins. Cool and frost as desired.",
      rating: 0,
  },
];

export default recipesData;
