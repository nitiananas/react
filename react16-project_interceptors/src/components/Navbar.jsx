import React, { useContext } from "react";
import { NavLink, useNavigate } from "react-router";
import {
  House,
  Users,
  ShoppingBag,
  Store,
} from "lucide-react";
import { Auth } from "../context/AuthContext";
import { toast } from "react-toastify";

const Navbar = () => {
  const Navigate=useNavigate();

  const {setLoggedInUser}=useContext(Auth);
  const navLinkStyle = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
      isActive
        ? "bg-indigo-600 text-white shadow-md"
        : "text-gray-600 hover:bg-gray-100 hover:text-indigo-600"
    }`;

  return (
    <aside className="w-64  bg-white border-r border-gray-200 shadow-sm flex flex-col">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-6 border-b">
        <div className="w-11 h-11 rounded-xl bg-indigo-600 flex items-center justify-center">
          <Store className="text-white" size={24} />
        </div>

        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            E-Commerce
          </h1>
          <p className="text-xs text-gray-500">
            Dashboard
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-3">
        <NavLink to="/main" end className={navLinkStyle}>
          <House size={20} />
          <span>Home</span>
        </NavLink>

        <NavLink to="/main/users" className={navLinkStyle}>
          <Users size={20} />
          <span>Users</span>
        </NavLink>

        <NavLink to="/main/products" className={navLinkStyle}>
          <ShoppingBag size={20} />
          <span>Products</span>
        </NavLink>
      </nav>



      <button onClick={()=>{
        localStorage.removeItem("loggedinUser");
        toast.warn("User Logged out")
        setLoggedInUser(null)
        return <Navigate to='/'/>
      }} className="py-3 w-[80%] mx-auto mb-2 justify-center bg-red-600 text-white rounded cursor-pointer">Logout</button>
    </aside>
  );
};

export default Navbar;