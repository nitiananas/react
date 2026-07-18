import { Star } from "lucide-react";
import { useContext } from "react";
import { Minus, Plus} from "lucide-react";
import { MyStore } from "../Context/MyContext";

const ProductsCard = ({ product, isInCart }) => {
  const { setCartItems , incrementQuantity,decrementQuantity} = useContext(MyStore);
  const addToCart = () => {
    setCartItems((prev) => [...prev, {...product,quantity:1}]);
    alert("Product Added to cart");
  };
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
      {/* Product Image */}
      <div className="h-64 bg-gray-100 flex items-center justify-center p-6 overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="h-full object-contain group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Product Details */}
      <div className="p-5 space-y-3">
        {/* Category */}
        <span className="inline-block text-xs font-medium bg-blue-100 text-blue-600 px-3 py-1 rounded-full capitalize">
          {product.category}
        </span>

        {/* Title */}
        <h2 className="text-lg font-semibold text-gray-800 line-clamp-2">
          {product.title}
        </h2>

        {/* Description */}
        <p className="text-gray-500 text-sm line-clamp-3">
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Star size={18} className="fill-yellow-400 text-yellow-400" />
            <span className="font-medium">{product.rating.rate}</span>
            <span className="text-gray-500 text-sm">
              ({product.rating.count} reviews)
            </span>
          </div>

          {/* Price */}
          <p className="text-2xl font-bold text-green-600">${product.price}</p>
        </div>

        {/* Button */}
        {isInCart ? (
          <div className="flex items-center bg-gray-300 justify-center border rounded-lg overflow-hidden">
          <button onClick={()=>decrementQuantity(product.id)} className="px-3 py-2 hover:bg-gray-100 transition">
            <Minus size={18} />
          </button>

          <span className="px-5 font-semibold">{isInCart.quantity}</span>

          <button onClick={()=>incrementQuantity(product.id)} className="px-3 py-2 hover:bg-gray-100 transition">
            <Plus size={18} />
          </button>
        </div>
        ) : (
          <button
            onClick={addToCart}
            className="w-full bg-black text-white py-3 rounded-xl hover:bg-gray-800 transition duration-300"
          >
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductsCard;
