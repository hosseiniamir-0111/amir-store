import React from "react";

export default function ProductModal({ product, onClose }) {
  if (!product) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg max-w-md w-full p-6 relative shadow-lg text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-gray-500 hover:text-gray-800 text-2xl font-bold"
        >
          ×
        </button>

        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover rounded mb-4"
        />

        <h2 className="text-xl font-bold mb-2">{product.name}</h2>
        <p className="text-indigo-600 font-semibold mb-4">{product.price}</p>
        <p className="text-gray-700 mb-6">{product.description}</p>

        {/* دکمه خرید */}
        <button
          onClick={() => alert("اضافه به سبد خرید!")}
          className="mt-4 px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
        >
          افزودن به سبد خرید 🛒
        </button>
      </div>
    </div>
  );
}