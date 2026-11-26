import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const { cartCount } = useContext(CartContext);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="bg-white text-gray-800 p-4 shadow-sm sticky top-0 z-50 border-b border-teal-100">
      <div className="container mx-auto max-w-6xl flex justify-between items-center">
        <Link
          to="/"
          className="text-2xl font-black text-teal-600 tracking-tight"
        >
          ChopBelleful
        </Link>

        <div className="flex items-center space-x-6 font-medium">
          <Link
            to="/"
            className="text-gray-600 hover:text-teal-600 transition-colors"
          >
            Menu
          </Link>

          {user ? (
            <>
              {/* Cart Link only shows when logged in */}
              <Link
                to="/cart"
                className="text-gray-600 hover:text-teal-600 transition-colors flex items-center gap-1 font-bold"
              >
                Cart
                {/* Show the count if there are items in the cart */}
                {cartCount > 0 && (
                  <span className="bg-teal-600 text-white text-xs px-2 py-0.5 rounded-full ml-1">
                    {cartCount}
                  </span>
                )}
              </Link>

              <span className="bg-teal-50 text-teal-700 px-4 py-2 rounded-full text-sm font-bold hidden md:block">
                Hi, {user.name.split(" ")[0]}
              </span>

              <button
                onClick={handleLogout}
                className="bg-teal-600 text-white px-5 py-2 rounded-full font-bold hover:bg-teal-700 transition shadow-md shadow-teal-200"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-gray-600 hover:text-teal-600 transition-colors"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-teal-600 text-white px-5 py-2 rounded-full font-bold hover:bg-teal-700 transition shadow-md shadow-teal-200"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
