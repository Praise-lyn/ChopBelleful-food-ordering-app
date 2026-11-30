import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

const AdminDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // State for the "Add Food" form
  const [foodName, setFoodName] = useState("");
  const [foods, setFoods] = useState([]);
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Food");
  const [image, setImage] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [editFoodId, setEditFoodId] = useState(null);
  const [editPrice, setEditPrice] = useState("");

  const { token, user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!token || !user?.isAdmin) {
      navigate("/");
      return;
    }

    const fetchOrders = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/orders", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setOrders(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching orders", error);
        setLoading(false);
      }
    };

    // MOVED FETCH FOODS INSIDE THE USEEFFECT
    const fetchFoods = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/food");
        setFoods(response.data);
      } catch (error) {
        console.error("Error fetching foods:", error);
      }
    };

    fetchOrders();
    fetchFoods();
  }, [token, user, navigate]);

  const updateStatus = async (orderId, newStatus) => {
    try {
      await axios.put(
        `http://localhost:5000/api/orders/${orderId}/status`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      setOrders(
        orders.map((order) =>
          order._id === orderId ? { ...order, status: newStatus } : order,
        ),
      );
    } catch (error) {
      alert("Failed to update status");
    }
  };

  const handleAddFood = async (e) => {
    e.preventDefault();
    setUploading(true);

    const formData = new FormData();
    formData.append("name", foodName);
    formData.append("description", description);
    formData.append("price", price);
    formData.append("category", category);
    formData.append("image", image);

    try {
      await axios.post("http://localhost:5000/api/food", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });
      alert("Food added successfully! ");

      // Clear form
      setFoodName("");
      setDescription("");
      setPrice("");
      setImage(null);
      setUploading(false);

      // Refresh the food list so the new item shows up in Manage Menu instantly
      const response = await axios.get("http://localhost:5000/api/food");
      setFoods(response.data);
    } catch (error) {
      console.error(error);
      alert("Failed to add food");
      setUploading(false);
    }
  };

  // MOVED THIS OUTSIDE OF handleAddFood
  const handleUpdatePrice = async (foodId) => {
    try {
      await axios.put(
        `http://localhost:5000/api/food/${foodId}`,
        { price: editPrice },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      alert("Price updated successfully!");

      // Update the UI instantly
      setFoods(
        foods.map((f) => (f._id === foodId ? { ...f, price: editPrice } : f)),
      );

      setEditFoodId(null);
      setEditPrice("");
    } catch (error) {
      console.error(error);
      alert("Failed to update price");
    }
  };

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
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  if (loading)
    return (
      <div className="text-center mt-20 text-2xl font-bold text-teal-600">
        Loading Dashboard...
      </div>
    );

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-black text-teal-900">
            Admin Dashboard{" "}
          </h1>
          <span className="bg-teal-100 text-teal-800 font-bold px-4 py-2 rounded-full">
            Total Orders: {orders.length}
          </span>
        </div>

        {/* ADD FOOD FORM */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-teal-100 mb-10">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Add New Menu Item{" "}
          </h2>

          <form
            onSubmit={handleAddFood}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-1">
                Food Name
              </label>
              <input
                type="text"
                placeholder="e.g. Jollof Rice"
                value={foodName}
                onChange={(e) => setFoodName(e.target.value)}
                required
                className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-teal-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-1">
                Description
              </label>
              <input
                type="text"
                placeholder="e.g. Smoky party jollof"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-teal-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-1">
                Price (₦)
              </label>
              <input
                type="number"
                placeholder="e.g. 5500"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
                className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-teal-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full p-3 border rounded-xl bg-white focus:ring-2 focus:ring-teal-500 outline-none"
              >
                <option value="Food">Food</option>
                <option value="Swallow">Swallow</option>
                <option value="Snacks">Snacks</option>
                <option value="Drinks">Drinks</option>
                <option value="Desserts">Desserts</option>
                <option value="Combos">Combos</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-600 mb-1">
                Food Image
              </label>
              <input
                type="file"
                onChange={(e) => setImage(e.target.files[0])}
                required
                className="w-full p-3 border rounded-xl bg-gray-50 focus:ring-2 focus:ring-teal-500 outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={uploading}
              className="md:col-span-2 bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 rounded-xl transition shadow-lg shadow-teal-200 mt-2"
            >
              {uploading ? "Uploading..." : "Add Food Item"}
            </button>
          </form>
        </div>

        {/* MANAGE MENU SECTION */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-teal-100 mb-10">
          <h2 className="text-2xl font-bold text-teal-900 mb-6">
            Manage Menu Items{" "}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {foods.map((food) => (
              <div
                key={food._id}
                className="border border-gray-100 rounded-xl p-4 flex flex-col bg-gray-50"
              >
                <img
                  src={food.image}
                  alt={food.name}
                  className="w-full h-32 object-cover rounded-lg mb-3"
                />
                <h3 className="font-bold text-gray-800">{food.name}</h3>

                {editFoodId === food._id ? (
                  <div className="mt-2 flex items-center gap-2">
                    <input
                      type="number"
                      value={editPrice}
                      onChange={(e) => setEditPrice(e.target.value)}
                      className="w-24 px-2 py-1 border rounded focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                    <button
                      onClick={() => handleUpdatePrice(food._id)}
                      className="bg-teal-600 text-white px-3 py-1 rounded text-sm font-bold"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditFoodId(null)}
                      className="bg-gray-300 text-gray-700 px-3 py-1 rounded text-sm font-bold"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <div className="mt-2 flex justify-between items-center">
                    <p className="text-teal-600 font-bold">
                      ₦{food.price.toLocaleString()}
                    </p>
                    <button
                      onClick={() => {
                        setEditFoodId(food._id);
                        setEditPrice(food.price);
                      }}
                      className="text-sm text-blue-600 hover:underline font-semibold"
                    >
                      Edit Price
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ORDERS LIST */}
        <h2 className="text-2xl font-bold text-teal-900 mb-6">Manage Orders</h2>
        {orders.length === 0 ? (
          <div className="text-center py-10 bg-white rounded-2xl shadow-sm border border-gray-100">
            <p className="text-xl text-gray-500">No orders yet.</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {orders.map((order) => (
              <div
                key={order._id}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col md:flex-row justify-between gap-6"
              >
                <div className="flex-grow">
                  <div className="flex items-center gap-4 mb-4">
                    <h3 className="text-lg font-bold text-gray-800">
                      Order #{order._id.slice(-6).toUpperCase()}
                    </h3>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(order.status)}`}
                    >
                      {order.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mb-2">
                    <strong className="text-gray-700">Customer:</strong>{" "}
                    {order.user?.name} ({order.user?.email})
                  </p>
                  <p className="text-sm text-gray-500 mb-4">
                    <strong className="text-gray-700">Address:</strong>{" "}
                    {order.deliveryAddress}
                  </p>
                  <div className="bg-gray-50 rounded-xl p-4">
                    <p className="font-bold text-sm text-gray-700 mb-2">
                      Items:
                    </p>
                    <ul className="space-y-1">
                      {order.items.map((item, index) => (
                        <li
                          key={index}
                          className="text-sm text-gray-600 flex justify-between"
                        >
                          <span>
                            {item.quantity}x {item.food?.name || "Deleted Item"}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="flex flex-col justify-between items-end border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-6 min-w-[200px]">
                  <div className="text-right">
                    <p className="text-sm text-gray-500 mb-1">Total Amount</p>
                    <p className="text-2xl font-black text-teal-900">
                      ₦{order.totalAmount.toLocaleString()}
                    </p>
                  </div>
                  <div className="mt-6 w-full">
                    <label className="block text-xs font-bold text-gray-500 mb-1">
                      Update Status:
                    </label>
                    <select
                      value={order.status}
                      onChange={(e) => updateStatus(order._id, e.target.value)}
                      className="w-full bg-white border border-gray-300 text-gray-700 font-medium py-2 px-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Preparing">Preparing</option>
                      <option value="Out for Delivery">Out for Delivery</option>
                      <option value="Delivered">Delivered</option>
                    </select>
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

export default AdminDashboard;
