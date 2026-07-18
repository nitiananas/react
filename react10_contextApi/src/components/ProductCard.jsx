import React, { useContext } from "react";
import { MyShop } from "../context/MyWebsite";

const ProductCard = ({ product }) => {
    let {setCartItems}=useContext(MyShop);
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group border">
      {/* Image */}
      <div className="h-60 bg-gray-100 flex items-center justify-center p-5">
        <img
          src={product.image}
          alt={product.title}
          className="h-full object-contain group-hover:scale-110 transition-transform duration-300"
        />
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Category */}
        <span className="text-xs bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full capitalize">
          {product.category}
        </span>

        {/* Title */}
        <h2 className="mt-3 font-semibold text-lg text-gray-800 line-clamp-2">
          {product.title}
        </h2>

        {/* Description */}
        <p className="text-gray-500 text-sm mt-2 line-clamp-3">
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-2">
            <span className="text-yellow-500 text-lg">⭐</span>
            <span className="font-medium">{product.rating.rate}</span>
            <span className="text-gray-400 text-sm">
              ({product.rating.count})
            </span>
          </div>

          {/* Price */}
          <span className="text-2xl font-bold text-green-600">
            ${product.price}
          </span>
        </div>

        {/* Button */}
        <button onClick={()=>setCartItems((prev)=>[...prev,product])} className="w-full mt-5 bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 transition duration-300 font-medium">
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;