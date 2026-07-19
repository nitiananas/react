import React from "react";
import { NavLink } from "react-router";
import { ShoppingBag } from "lucide-react";

const Navbar = () => {
  const navStyle = ({ isActive }) =>
    `transition-all duration-300 px-4 py-2 rounded-lg ${
      isActive
        ? "bg-white text-black shadow-lg"
        : "text-gray-300 hover:text-white hover:bg-zinc-800"
    }`;

  return (
    <nav className="sticky top-4 z-50 mx-4">
      <div className="flex items-center justify-between rounded-2xl border border-zinc-800 bg-zinc-900/80 px-8 py-4 backdrop-blur-xl shadow-2xl">

        {/* Logo */}
        <NavLink
          to="/"
          className="flex items-center gap-3 text-2xl font-bold text-white"
        >
          <div className="rounded-xl bg-white p-2 text-black">
            <ShoppingBag size={22} />
          </div>

          <span>
            Shop<span className="text-gray-400">Sphere</span>
          </span>
        </NavLink>

        {/* Navigation */}
        <div className="flex items-center gap-4">
          <NavLink to="/home" className={navStyle}>
            Home
          </NavLink>

          <NavLink to="/about" className={navStyle}>
            About
          </NavLink>

          <NavLink to="/products" className={navStyle}>
            Products
          </NavLink>
        </div>

        {/* Login Button */}
        <button className="rounded-xl border border-white bg-white px-6 py-2 font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-transparent hover:text-white">
          Login
        </button>
      </div>
    </nav>
  );
};

export default Navbar;