const FoodCard = ({ food, addToCart, removeFromCart }) => {
return (
<div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col border border-teal-50 group">

{/* Image Section */}
<div className="h-48 w-full overflow-hidden relative bg-gray-100">
<img
src={food.image || 'https://via.placeholder.com/400x300?text=No+Image'}
alt={food.name}
className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
/>
<div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-teal-700 shadow-sm uppercase tracking-wider z-10">
{food.category}
</div>
</div>

{/* Details Section */}
<div className="p-5 flex flex-col flex-grow">
<h3 className="text-xl font-bold text-gray-800 mb-1">{food.name}</h3>
<p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-grow">{food.description}</p>

<div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
<span className="text-2xl font-black text-gray-800">
₦{Number(food.price).toLocaleString()}
</span>

{/* NEW BUTTONS SECTION */}
<div className="flex items-center gap-2">
{removeFromCart && (
<button
onClick={() => removeFromCart(food._id)}
className="bg-gray-100 hover:bg-gray-200 text-gray-600 w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl transition-colors duration-300 shadow-sm"
title="Remove one"
>
-
</button>
)}
<button
onClick={() => addToCart(food._id)}
className="bg-teal-50 hover:bg-teal-600 text-teal-600 hover:text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl transition-colors duration-300 shadow-sm"
title="Add one"
>
+
</button>
</div>
{/* END NEW BUTTONS SECTION */}

</div>
</div>
</div>
);
};

export default FoodCard;