import { Link } from "react-router-dom";

const ThankYou = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl overflow-hidden text-center p-10 border border-teal-100">
        {/* Animated Checkmark */}
        <div className="mx-auto w-24 h-24 bg-teal-100 rounded-full flex items-center justify-center mb-6 shadow-inner">
          <svg
            className="w-12 h-12 text-teal-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="3"
              d="M5 13l4 4L19 7"
            ></path>
          </svg>
        </div>

        <h1 className="text-3xl font-black text-gray-800 mb-2">
          Order Confirmed!
        </h1>
        <p className="text-gray-500 mb-8">
          Thank you for choosing ChopBelleful. Your delicious meal is being
          prepared and will be on its way soon!
        </p>

        <div className="space-y-3">
          <Link
            to="/myorders"
            className="block w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-teal-200 transition transform hover:scale-105"
          >
            Track My Order
          </Link>
          <Link
            to="/"
            className="block w-full bg-white hover:bg-gray-50 text-teal-700 font-bold py-3 rounded-xl border-2 border-teal-100 transition"
          >
            Back to Menu
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ThankYou;
