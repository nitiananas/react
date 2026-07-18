import React from "react";
import { Routes, Route, NavLink } from "react-router";
import Home from "../pages/Home";
import Blank from "../pages/Blank";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Detail from "../pages/Detail";
const AppRoutes = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Blank />} />
        <Route path="/home" element={<Home />} >
            <Route path="details" element={<Detail/>} />
        </Route>
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
};

export default AppRoutes;
