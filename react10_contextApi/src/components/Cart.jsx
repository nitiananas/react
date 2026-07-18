import React, { useContext } from "react";
import { MyShop } from "../context/MyWebsite";

const Cart = () => {
  let {cartItems}=useContext(MyShop)
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price,
    0
  );

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-6">
      <h1 className="text-3xl font-bold text-center mb-8">
        Shopping Cart
      </h1>

      {cartItems.length === 0 ? (
        <div className="flex justify-center items-center h-[60vh]">
          <h2 className="text-2xl text-gray-500">
            🛒 Your cart is empty
          </h2>
        </div>
      ) : (
        <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-5">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow-md p-5 flex flex-col sm:flex-row gap-5"
              >
                {/* Image */}
                <div className="w-full sm:w-40 h-40 flex justify-center items-center bg-gray-100 rounded-lg p-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full object-contain"
                  />
                </div>

                {/* Product Details */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="text-lg font-semibold line-clamp-2">
                      {item.title}
                    </h2>

                    <p className="text-sm text-gray-500 mt-2 line-clamp-3">
                      {item.description}
                    </p>

                    <span className="inline-block mt-3 bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full text-xs capitalize">
                      {item.category}
                    </span>
                  </div>

                  <div className="flex justify-between items-center mt-4">
                    <div className="flex items-center gap-1">
                      ⭐
                      <span>{item.rating.rate}</span>
                      <span className="text-gray-400">
                        ({item.rating.count})
                      </span>
                    </div>

                    <span className="text-xl font-bold text-green-600">
                      ${item.price}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-xl shadow-md p-6 h-fit sticky top-5">
            <h2 className="text-2xl font-bold mb-6">
              Order Summary
            </h2>

            <div className="flex justify-between mb-4">
              <span>Total Items</span>
              <span>{cartItems.length}</span>
            </div>

            <div className="flex justify-between mb-6">
              <span>Total Price</span>
              <span className="font-bold text-green-600">
                ${totalPrice.toFixed(2)}
              </span>
            </div>

            <button className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition">
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
