import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext"; // Added this!

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { token } = useContext(AuthContext);
  const { fetchCartCount } = useContext(CartContext); // Added this!
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    const fetchMyOrders = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/orders/myorders",
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );
        // Reverse the array so the newest orders show up first
        setOrders(response.data.reverse());
        setLoading(false);

        // Refresh the cart badge count (in case an admin delivered it and cleared the cart)
        fetchCartCount();
      } catch (error) {
        console.error("Error fetching orders", error);
        setLoading(false);
      }
    };
    fetchMyOrders();
  }, [token, navigate, fetchCartCount]);

  const getStatusColor = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Preparing":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "Out for Delivery":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "Delivered":
        return "bg-green-100 text-green-800 border-green-200";
      case "Successful":
        return "bg-emerald-100 text-emerald-800 border-emerald-200"; // Added this!
      case "Cancelled":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  if (loading)
    return (
      <div className="text-center mt-20 text-2xl font-bold text-teal-600">
        Loading Orders...
      </div>
    );

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-black text-teal-900 mb-8">My Orders </h1>

        {orders.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
            <span className="text-6xl mb-4 block"></span>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              You haven't placed any orders yet
            </h2>
            <p className="text-gray-500 mb-6">
              Hungry? Go ahead and order something delicious.
            </p>
            <button
              onClick={() => navigate("/")}
              className="bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition"
            >
              Browse Menu
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order._id}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
              >
                {/* Order Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-100 pb-4 mb-4 gap-4">
                  <div>
                    <p className="text-sm text-gray-500 font-medium">
                      Order ID
                    </p>
                    <h3 className="text-lg font-bold text-gray-800">
                      #{order._id.slice(-6).toUpperCase()}
                    </h3>
                    <p className="text-xs text-gray-400 mt-1">
                      Placed on {new Date(order.createdAt).toLocaleDateString()}{" "}
                      at {new Date(order.createdAt).toLocaleTimeString()}
                    </p>
                  </div>
                  <div className="text-left md:text-right">
                    <p className="text-sm text-gray-500 font-medium mb-1">
                      Status
                    </p>
                    <span
                      className={`px-4 py-1.5 rounded-full text-sm font-bold border ${getStatusColor(order.status)}`}
                    >
                      {order.status}
                    </span>
                  </div>
                </div>

                {/* Order Items */}
                <div className="space-y-3 mb-4">
                  {order.items.map((item, index) => {
                    if (!item.food) return null;

                    return (
                      <div
                        key={index}
                        className="flex justify-between items-center"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={
                              item.food.image ||
                              "https://via.placeholder.com/150"
                            }
                            alt={item.food.name}
                            className="w-12 h-12 rounded-lg object-cover"
                          />
                          <div>
                            <p className="font-semibold text-gray-800">
                              {item.food.name}
                            </p>
                            <p className="text-sm text-gray-500">
                              Qty: {item.quantity}
                            </p>
                          </div>
                        </div>
                        <p className="font-semibold text-gray-700">
                          ₦{(item.food.price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Order Footer */}
                <div className="border-t border-gray-100 pt-4 flex justify-between items-center">
                  <div>
                    <p className="text-sm text-gray-500">Delivery Address:</p>
                    <p className="text-sm font-medium text-gray-700">
                      {order.deliveryAddress}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">Total</p>
                    <p className="text-xl font-black text-teal-900">
                      ₦{order.totalAmount.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyOrders;
