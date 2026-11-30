import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { CartContext } from "../context/CartContext";
import FoodCard from "../components/FoodCard";

const Home = () => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();
  const { fetchCartCount } = useContext(CartContext);
  const [searchQuery, setSearchQuery] = useState(" ");

  const categories = [
    "All",
    "Food",
    "Swallow",
    "Snacks",
    "Drinks",
    "Desserts",
    "Combos",
  ];

  useEffect(() => {
    if (!token) return;

    const fetchFoods = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/food");
        setFoods(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching foods:", error);
        setLoading(false);
      }
    };
    fetchFoods();
  }, [token]);

  const handleAddToCart = async (foodId) => {
    try {
      await axios.post(
        "http://localhost:5000/api/cart",
        { foodId, quantity: 1 },
        { headers: { Authorization: `Bearer ${token}` } },
      );

      fetchCartCount(); // Update the cart count in the context
    } catch (error) {
      console.error("Error adding to cart:", error);
      alert("Failed to add to cart.");
    }
  };

  const handleRemoveFromCart = async (foodId) => {
    try {
      await axios.put(
        `http://localhost:5000/api/cart/update`,
        {
          foodId,
          action: "decrement",
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      fetchCartCount(); // Update the cart count in the context
    } catch (error) {
      console.error("Error removing from cart:", error);
      alert("Failed to remove from cart.");
    }
  };

  const filteredFoods = foods.filter((food) => {
    // 1. Force everything to lowercase and remove extra spaces
    const foodCategory = food.category.toLowerCase().trim();
    const activeCategory = selectedCategory.toLowerCase().trim();
    const foodName = food.name.toLowerCase().trim();
    const currentSearch = searchQuery.toLowerCase().trim();

    // 2. Check if it matches the category
    const matchesCategory =
      activeCategory === "all" || foodCategory.includes(activeCategory);

    // 3. Check if it matches the search
    const matchesSearch = foodName.includes(currentSearch);

    return matchesCategory && matchesSearch;
  });

  if (!token) {
    return (
      <div className="min-h-screen bg-[url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center">
        <div className="min-h-screen bg-black/60 flex flex-col items-center justify-center text-center px-4 backdrop-blur-sm">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 drop-shadow-lg">
            Delicious food, <br /> delivered to your door.
          </h1>
          <p className="text-lg md:text-2xl text-gray-200 mb-10 max-w-2xl">
            Log in to ChopBelleful to explore our mouth-watering menu and
            satisfy your cravings today.
          </p>
          <div className="flex gap-4">
            <Link
              to="/login"
              className="bg-teal-600 hover:bg-teal-700 text-white font-bold py-4 px-10 rounded-full text-lg shadow-lg transition transform hover:scale-105"
            >
              Log In
            </Link>
            <Link
              to="/register"
              className="bg-white hover:bg-gray-100 text-teal-700 font-bold py-4 px-10 rounded-full text-lg shadow-lg transition transform hover:scale-105"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[url('https://images.unsplash.com/photo-1493770348161-369560ae357d?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center bg-fixed relative">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm z-0"></div>

      <div className="relative z-10 pb-20 pt-10 px-4 md:px-8">
        {/* Header Section (Frosted Glass with Teal Tint) */}
        <div className="max-w-6xl mx-auto bg-teal-900/50 backdrop-blur-md border border-teal-500/30 rounded-3xl shadow-2xl pt-12 pb-8 px-6 text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight drop-shadow-md">
            What are you craving today?
          </h1>
          <p className="text-teal-100 mt-3 mb-8 font-medium text-lg">
            Browse our menu and order your favorites.
          </p>

          <div className="max-w-xl mx-auto relative">
            <input
              type="text"
              placeholder="Search for Jollof Rice, Burgers, Drinks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-6 py-4 rounded-full border-none shadow-xl focus:outline-none focus:ring-4 focus:ring-teal-500/50 text-gray-700 bg-white"
            />
            <button className="absolute right-2 top-2 bg-teal-600 hover:bg-teal-700 text-white rounded-full p-2 px-6 font-bold transition shadow-lg">
              Search
            </button>
          </div>
        </div>

        {/* Categories Bar */}
        <div className="max-w-6xl mx-auto flex gap-3 overflow-x-auto pb-6 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-bold whitespace-nowrap transition-all duration-300 shadow-lg backdrop-blur-md
${
  selectedCategory === category
    ? "bg-teal-500 text-white scale-105 border border-teal-400"
    : "bg-white/80 text-gray-700 hover:bg-white border border-white/50"
}`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Results Header */}
        <div className="max-w-6xl mx-auto flex items-center justify-between mb-8 mt-2 px-2">
          <h2 className="text-2xl font-bold text-white drop-shadow-md">
            {selectedCategory === "All"
              ? "Explore All Meals"
              : `${selectedCategory}`}
          </h2>
          <span className="text-teal-900 font-bold bg-teal-200/90 px-4 py-1 rounded-full text-sm shadow-sm">
            {filteredFoods.length} items found
          </span>
        </div>

        {/* Food Grid */}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-teal-500"></div>
          </div>
        ) : filteredFoods.length === 0 ? (
          <div className="max-w-6xl mx-auto text-center text-white py-20 bg-teal-900/50 backdrop-blur-md rounded-3xl border border-teal-500/30 flex flex-col items-center justify-center">
            <span className="text-5xl mb-4"></span>
            <p className="text-xl font-bold">No items found here.</p>
            <p className="text-gray-300 mt-2">
              Try selecting a different category or check back later.
            </p>
          </div>
        ) : (
          <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {filteredFoods.map((food) => (
              <FoodCard
                key={food._id}
                food={food}
                addToCart={handleAddToCart}
                removeFromCart={handleRemoveFromCart}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
