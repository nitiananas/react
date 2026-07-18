import React, { useContext } from "react";
import { ShoppingCart, User, Store } from "lucide-react";
import { MyStore } from "../Context/MyContext";

const Navbar = () => {
    const {setIsCartOpen}=useContext(MyStore);
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer">
          <Store className="text-indigo-600" size={30} />
          <h1 className="text-2xl font-bold text-gray-800">
            Shop<span className="text-indigo-600">Hub</span>
          </h1>
        </div>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-10 text-gray-700 font-medium">
          <p onClick={()=>setIsCartOpen(true)} className="cursor-pointer hover:text-indigo-600 transition">
            Home
          </p>

          <div onClick={()=>setIsCartOpen(false)}  className="relative cursor-pointer hover:text-indigo-600 transition">
            <ShoppingCart size={24} />

          </div>
        </div>

        {/* Login Button */}
        <button className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 transition">
          <User size={18} />
          Login
        </button>
      </div>
    </nav>
  );
};

export default Navbar;