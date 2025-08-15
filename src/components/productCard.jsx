import React from "react";

function ProductCard({ title, description, price, image }) {
  return (
    <div className="border p-4 rounded shadow hover:shadow-lg transition flex flex-col">
      <img
        src={image}
        alt={title}
        className="w-full h-48 object-cover rounded mb-4"
      />
      <h2 className="text-xl font-bold mb-2">{title}</h2>
      <p className="text-gray-600 mb-2">{description}</p>
      <p className="text-green-700 font-semibold mb-4">${price}</p>
      <button className="mt-auto bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition">
        افزودن به سبد خرید
      </button>
    </div>
  );
}

export default ProductCard;