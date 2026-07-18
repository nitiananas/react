import React from "react";
import { Minus, Plus, Trash2, Star } from "lucide-react";

const CartCard = ({ product }) => {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-5 flex flex-col md:flex-row gap-6 items-center">
      {/* Product Image */}
      <div className="w-36 h-36 bg-gray-100 rounded-lg flex items-center justify-center p-4">
        <img
          src={product.image}
          alt={product.title}
          className="h-full object-contain"
        />
      </div>

      {/* Product Details */}
      <div className="flex-1 w-full">
        <span className="inline-block bg-indigo-100 text-indigo-600 text-xs px-3 py-1 rounded-full capitalize mb-2">
          {product.category}
        </span>

        <h2 className="text-lg font-semibold text-gray-800 line-clamp-2">
          {product.title}
        </h2>

        <div className="flex items-center gap-1 mt-2">
          <Star
            size={16}
            className="fill-yellow-400 text-yellow-400"
          />
          <span className="text-sm font-medium">
            {product.rating.rate}
          </span>
          <span className="text-sm text-gray-500">
            ({product.rating.count} reviews)
          </span>
        </div>

        <p className="text-2xl font-bold text-green-600 mt-3">
          ${product.price}
        </p>
      </div>

      {/* Quantity & Actions */}
      <div className="flex flex-col items-center gap-4">
        {/* Quantity Controls */}
        <div className="flex items-center border rounded-lg overflow-hidden">
          <button className="px-3 py-2 hover:bg-gray-100 transition">
            <Minus size={18} />
          </button>

          <span className="px-5 font-semibold">{product.quantity}</span>

          <button className="px-3 py-2 hover:bg-gray-100 transition">
            <Plus size={18} />
          </button>
        </div>

      </div>
    </div>
  );
};

export default CartCard;