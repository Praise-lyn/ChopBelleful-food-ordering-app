import { useState, useEffect, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false); // <-- New state
  const [isProcessing, setIsProcessing] = useState(false); // <-- New state

  const { token, user } = useContext(AuthContext);
  const { fetchCartCount } = useContext(CartContext);
  const navigate = useNavigate();

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchCart = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/cart", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCart(response.data);
      setLoading(false);
      fetchCartCount();
    } catch (error) {
      console.error("Error fetching cart", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, [token]);

  const handleUpdateQuantity = async (foodId, action) => {
    try {
      const response = await axios.put(
        "http://localhost:5000/api/cart/update",
        { foodId, action },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      setCart(response.data);
      fetchCartCount();
    } catch (error) {
      showToast("Failed to update quantity", "error");
    }
  };

  const handleRemove = async (foodId) => {
    try {
      await axios.delete(`http://localhost:5000/api/cart/${foodId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchCart();
      fetchCartCount();
      showToast("Item removed from cart");
    } catch (error) {
      showToast("Failed to remove item", "error");
    }
  };

  const calculateTotal = () => {
    if (!cart || !cart.items || cart.items.length === 0) return 0;
    return cart.items.reduce((total, item) => {
      if (item.food && item.food.price) {
        return total + item.food.price * item.quantity;
      }
      return total;
    }, 0);
  };

  // This is triggered when they click "Pay" inside the modal
  const processMockPayment = async () => {
    setIsProcessing(true); 
    setTimeout(async () => {
      try {
        const orderItems = cart.items.map((item) => ({
          food: item.food._id,
          quantity: item.quantity,
        }));

        const orderData = {
          user: user._id,
          items: orderItems,
          totalAmount: calculateTotal(),
          deliveryAddress: user.address || "123 Default Address",
        };

        await axios.post("http://localhost:5000/api/orders", orderData, {
          headers: { Authorization: `Bearer ${token}` },
        });

       
        await axios.delete("http://localhost:5000/api/cart/clear", {
          headers: { Authorization: `Bearer ${token}` },
        });

        fetchCartCount();
        navigate("/thankyou");
      } catch (error) {
        console.error(error);
        showToast("Payment failed. Please try again.", "error");
        setIsProcessing(false);
      }
    }, 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex justify-center items-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-teal-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 relative">
      {/* TOAST */}
      {toast && (
        <div
          className={`fixed top-24 right-8 px-6 py-4 rounded-xl shadow-2xl text-white font-bold z-50 transform transition-all duration-300 ${toast.type === "error" ? "bg-red-500" : "bg-teal-600"}`}
        >
          {toast.message}
        </div>
      )}

      {/* MOCK PAYMENT MODAL */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 px-4">
          <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full animate-fade-in">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-black text-gray-800">
                Secure Checkout
              </h2>
              <button
                onClick={() => setShowPaymentModal(false)}
                disabled={isProcessing}
                className="text-gray-400 hover:text-red-500 text-2xl font-bold"
              >
                &times;
              </button>
            </div>

            <div className="bg-teal-50 p-4 rounded-xl mb-6 text-center border border-teal-100">
              <p className="text-teal-600 font-semibold mb-1">Amount to Pay</p>
              <p className="text-4xl font-black text-teal-900">
                ₦{calculateTotal().toLocaleString()}
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                processMockPayment();
              }}
            >
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-1">
                    Card Number
                  </label>
                  <input
                    type="text"
                    placeholder="0000 0000 0000 0000"
                    required
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="block text-sm font-semibold text-gray-600 mb-1">
                      Expiry
                    </label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      required
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-sm font-semibold text-gray-600 mb-1">
                      CVV
                    </label>
                    <input
                      type="text"
                      placeholder="123"
                      required
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full mt-8 bg-teal-600 hover:bg-teal-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-teal-200 transition flex justify-center items-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
                    Processing Payment...
                  </>
                ) : (
                  `Pay ₦${calculateTotal().toLocaleString()}`
                )}
              </button>
              <p className="text-center text-xs text-gray-400 mt-4 flex items-center justify-center gap-1">
                🔒 Secured by MockPay Gateway
              </p>
            </form>
          </div>
        </div>
      )}

      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="bg-white p-3 rounded-full shadow-sm hover:bg-gray-100 transition border border-gray-200"
            >
              <svg
                className="w-6 h-6 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                ></path>
              </svg>
            </Link>
            <h1 className="text-3xl font-black text-teal-900">Your Cart 🛒</h1>
          </div>
        </div>

        {!cart || !cart.items || cart.items.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-16 flex flex-col items-center justify-center text-center">
            <span className="text-6xl mb-4">🍽️</span>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Your cart is empty
            </h2>
            <p className="text-gray-500 mb-6">
              Looks like you haven't added anything yet.
            </p>
            <Link
              to="/"
              className="bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition"
            >
              Browse Menu
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-lg overflow-hidden border border-teal-100">
            <div className="divide-y divide-gray-100">
              {cart.items.map((item) => {
                if (!item.food) return null;

                return (
                  <div
                    key={item._id}
                    className="flex flex-col sm:flex-row items-center justify-between p-6 hover:bg-gray-50 transition gap-4"
                  >
                    <div className="flex items-center gap-4 w-full sm:w-auto">
                      <img
                        src={
                          item.food.image || "https://via.placeholder.com/150"
                        }
                        alt={item.food.name}
                        className="w-20 h-20 object-cover rounded-xl shadow-sm"
                      />
                      <div>
                        <h3 className="text-lg font-bold text-gray-800">
                          {item.food.name}
                        </h3>
                        <p className="text-teal-600 font-semibold">
                          ₦
                          {item.food.price
                            ? item.food.price.toLocaleString()
                            : "0"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
                      <div className="flex items-center bg-gray-100 rounded-lg p-1">
                        <button
                          onClick={() =>
                            handleUpdateQuantity(item.food._id, "decrement")
                          }
                          className="w-8 h-8 flex items-center justify-center bg-white rounded shadow-sm hover:bg-gray-50 font-bold text-gray-600 transition"
                        >
                          -
                        </button>
                        <span className="w-10 text-center font-bold text-gray-800">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            handleUpdateQuantity(item.food._id, "increment")
                          }
                          className="w-8 h-8 flex items-center justify-center bg-white rounded shadow-sm hover:bg-gray-50 font-bold text-gray-600 transition"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => handleRemove(item.food._id)}
                        className="text-red-400 hover:text-red-600 p-2 rounded-lg transition font-medium text-sm"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CHECKOUT SECTION */}
            <div className="bg-gray-50 p-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
              <div>
                <p className="text-gray-500 font-medium mb-1">Total Amount:</p>
                <p className="text-4xl font-black text-teal-900">
                  ₦{calculateTotal().toLocaleString()}
                </p>
              </div>
              <button
                onClick={() => setShowPaymentModal(true)}
                className="w-full md:w-auto bg-teal-600 hover:bg-teal-700 text-white font-bold py-4 px-12 rounded-xl shadow-lg shadow-teal-200 transition transform hover:scale-105"
              >
                Proceed to Payment
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
