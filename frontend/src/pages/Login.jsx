import { useState, useContext, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";



const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading,setLoading] = useState(false);
  const [toast,setToast] = useState(null); // Toast state
  

  const navigate = useNavigate();
  const { login,user } = useContext(AuthContext);
  
  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await axios.post(
        "http://localhost:5000/api/users/login",
        { email, password },
      );
      login(response.data, response.data.token);

      // Show toast instead of alert
      setToast({ message: "Logged in successfully!", type: "success" });
      setTimeout(() => {
        navigate("/");
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-white relative">
      {/* TOAST NOTIFICATION */}
      {toast && (
        <div
          className={`fixed top-24 right-8 px-6 py-4 rounded-xl shadow-2xl text-white font-bold z-50 transform transition-all duration-300 ${toast.type === "error" ? "bg-red-500" : "bg-teal-600"}`}
        >
          {toast.message}
        </div>
      )}

      <div className="hidden lg:flex lg:w-1/2 bg-[url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center">
        <div className="w-full h-full bg-teal-900/60 flex flex-col justify-center p-12 text-white">
          <h1 className="text-5xl font-black mb-4 leading-tight drop-shadow-md">
            Welcome Back.
          </h1>
          <p className="text-lg drop-shadow-sm">
            Your favorite meals are just a click away.
          </p>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gray-50">
        <div className="max-w-md w-full bg-white p-10 rounded-2xl shadow-xl">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold text-gray-800">Log In</h2>
            <p className="text-gray-500 mt-2">Hungry? Sign in to order.</p>
          </div>

          {error && (
            <div className="bg-red-50 text-red-500 p-3 rounded-lg mb-6 text-sm font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-1">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white transition"
                placeholder="john@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white transition"
                placeholder="••••••••"
              />
            </div>

            <div className="flex justify-end mt-2">
              <Link
                to="/forgotpassword"
                className="text-sm text-teal-600 hover:underline font-medium"
              >
                Forgot Password?
              </Link>
            </div>

            <button
              disabled={loading}
              type="submit"
              className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 rounded-xl transition duration-200 shadow-lg shadow-teal-200 mt-2"
            >
              {loading ? "Logging in..." : "Log In"}
            </button>
          </form>

          <p className="text-center text-gray-500 mt-8 text-sm">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-teal-600 font-bold hover:underline"
            >
              Sign up here
            </Link>
          </p>

          <div className="mt-10 pt-6 border-t border-gray-100 text-center">
            <p className="text-xs text-gray-400 mb-2">
              Are you a restaurant owner?
            </p>
            <Link
              to="/admin/login"
              className="text-xs font-bold text-gray-500 hover:text-teal-600 transition"
            >
              Go to Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
