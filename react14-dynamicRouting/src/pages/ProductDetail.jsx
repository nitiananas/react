import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import axios from 'axios';
const ProductDetail = () => {
    const [singleProduct,setSingleProduct]=useState([]);

    let { id }=useParams();
    let singleProductData=async ()=>{
        try {
            let res=await axios.get(`https://fakestoreapi.com/products/${id}`);
            setSingleProduct(res.data);
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(()=>{
        singleProductData();
    },[]);
  return (
  <div className="min-h-[90%] bg-white flex items-center justify-center px-6 py-12">
    <div className="grid max-w-6xl grid-cols-1 gap-10 overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/70 p-8 shadow-2xl backdrop-blur-xl lg:grid-cols-2">

      {/* Image Section */}
      <div className="flex items-center justify-center rounded-3xl bg-gradient-to-br from-zinc-800 to-black p-10">
        <img
          src={singleProduct.image}
          alt={singleProduct.title}
          className="h-[420px] object-contain transition duration-500 hover:scale-110"
        />
      </div>

      {/* Product Info */}
      <div className="flex flex-col justify-center space-y-6">

        {/* Category */}
        <span className="w-fit rounded-full bg-white px-4 py-2 text-sm font-semibold uppercase tracking-wider text-black">
          {singleProduct.category}
        </span>

        {/* Title */}
        <h1 className="text-4xl font-bold leading-tight text-white">
          {singleProduct.title}
        </h1>

        {/* Rating */}
        <div className="flex items-center gap-3">
          <div className="flex">
            {[1, 2, 3, 4, 5].map((star) => (
              <svg
                key={star}
                xmlns="http://www.w3.org/2000/svg"
                className={`h-5 w-5 ${
                  star <= Math.round(singleProduct.rating?.rate)
                    ? "fill-yellow-400 text-yellow-400"
                    : "fill-zinc-700 text-zinc-700"
                }`}
                viewBox="0 0 20 20"
              >
                <path d="M9.049.927l2.138 6.583h6.923l-5.6 4.068 2.138 6.582L9.05 14.092 3.45 18.16l2.138-6.582L-.01 7.51h6.922L9.05.927z" />
              </svg>
            ))}
          </div>

          <span className="text-lg font-medium text-gray-300">
            {singleProduct.rating?.rate}
          </span>

          <span className="text-gray-500">
            ({singleProduct.rating?.count} Reviews)
          </span>
        </div>

        {/* Price */}
        <div>
          <p className="text-sm uppercase tracking-widest text-gray-500">
            Price
          </p>

          <h2 className="text-5xl font-extrabold text-white">
            ${singleProduct.price}
          </h2>
        </div>

        {/* Description */}
        <div>
          <h3 className="mb-2 text-xl font-semibold text-white">
            Description
          </h3>

          <p className="leading-8 text-gray-400">
            {singleProduct.description}
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4 pt-4">

          <button className="rounded-xl bg-white px-8 py-3 font-semibold text-black transition duration-300 hover:scale-105 hover:bg-gray-300">
            Add to Cart
          </button>

          <button className="rounded-xl border border-zinc-600 px-8 py-3 font-semibold text-white transition duration-300 hover:border-white hover:bg-zinc-800">
            Buy Now
          </button>

        </div>

      </div>
    </div>
  </div>
);

}

export default ProductDetail
