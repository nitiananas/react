import { Star, ShoppingCart, Heart } from "lucide-react";
import { useNavigate } from "react-router";

const ProductsCard = ({ product }) => {
  const navigate=useNavigate();
  return (
    <div className="group relative w-full max-w-sm overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900 shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:border-zinc-600">

      {/* Category */}
      <span className="absolute left-4 top-4 z-20 rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-black">
        {product.category}
      </span>

      {/* Wishlist */}
      <button className="absolute right-4 top-4 z-20 rounded-full bg-zinc-800/80 p-2 text-gray-300 transition hover:bg-red-500 hover:text-white">
        <Heart size={18} />
      </button>

      {/* Product Image */}
      <div onClick={()=>navigate(`/details/${product.id}`)}  className="flex h-72 items-center justify-center overflow-hidden bg-gradient-to-b from-zinc-800 to-black p-6">
        <img
          src={product.image}
          alt={product.title}
          className="h-full object-contain transition duration-500 group-hover:scale-110 group-hover:rotate-2"
        />
      </div>

      {/* Content */}
      <div className="space-y-4 p-6">
        <h2 className="line-clamp-2 text-xl font-bold text-white">
          {product.title}
        </h2>

        <p className="line-clamp-3 text-sm leading-6 text-gray-400">
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={16}
                  className={
                    star <= Math.round(product.rating.rate)
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-zinc-600"
                  }
                />
              ))}
            </div>

            <span className="text-sm text-gray-300">
              {product.rating.rate}
            </span>
          </div>

          <span className="text-xs text-gray-500">
            ({product.rating.count} reviews)
          </span>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500">Price</p>
            <h3 className="text-3xl font-bold text-white">
              ${product.price}
            </h3>
          </div>

          <button className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-gray-300 active:scale-95">
            <ShoppingCart size={18} />
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductsCard;
