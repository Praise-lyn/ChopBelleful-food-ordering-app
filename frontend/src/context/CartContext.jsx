import { createContext, useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "./AuthContext";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartCount, setCartCount] = useState(0);
  const { token } = useContext(AuthContext);

  const fetchCartCount = async () => {
    if (!token) {
      setCartCount(0); // If no token, cart is 0
      return;
    }
    try {
      const response = await axios.get("http://localhost:5000/api/cart", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.data && response.data.items) {
        const count = response.data.items.reduce(
          (total, item) => total + item.quantity,
          0,
        );
        setCartCount(count);
      } else {
        setCartCount(0);
      }
    } catch (error) {
      console.log("Error fetching cart count", error);
    }
  };

  // Run this every time the token changes (login/logout)
  useEffect(() => {
    fetchCartCount();
  }, [token]);

  return (
    <CartContext.Provider value={{ cartCount, fetchCartCount }}>
      {children}
    </CartContext.Provider>
  );
};
